import json
import logging
import re
import time
from typing import Any

import httpx

from app.core.config import settings

logger = logging.getLogger(__name__)

HTTP_TOO_MANY_REQUESTS = 429
_DEFAULT_RETRY_SECONDS = 2.0
# O worker fica parado durante a espera: um limite maior que isto vira pedido de ajuda
_MAX_RETRY_SECONDS = 20.0
# O limite por minuto do plano gratuito costuma voltar em segundos: vale tentar mais de uma vez,
# mas sem prender o worker por mais que isto somando todas as esperas
_MAX_ATTEMPTS = 3
_MAX_TOTAL_WAIT_SECONDS = 30.0
_DURATION_PART = re.compile(r"(\d+(?:\.\d+)?)(ms|h|m|s)")
_UNIT_SECONDS = {"h": 3600.0, "m": 60.0, "s": 1.0, "ms": 0.001}


class LlmUnavailableError(Exception):
    """A IA nÃ£o respondeu ou respondeu fora do formato. Quem chama segue sem ela."""


def _error_kind(response: httpx.Response) -> str:
    """O tipo e o cÃ³digo do erro que a IA devolveu ("invalid_request_error / model_not_found").
    A mensagem fica de fora: ela pode repetir parte do conteÃºdo da pÃ¡gina que foi enviado."""
    try:
        error = response.json().get("error", {})
    except (ValueError, AttributeError):
        return "sem detalhes"
    if not isinstance(error, dict):
        return "sem detalhes"
    kind = " / ".join(str(error[key]) for key in ("type", "code") if error.get(key))
    return kind[:120] or "sem detalhes"


def _duration_seconds(text: str) -> float | None:
    """ "7.66s", "1m2.5s", "120ms": o formato do Groq para quando o limite volta."""
    parts = _DURATION_PART.findall(text.strip())
    if not parts or "".join(number + unit for number, unit in parts) != text.strip():
        return None
    return sum(float(number) * _UNIT_SECONDS[unit] for number, unit in parts)


def _retry_wait(response: httpx.Response) -> float:
    """Quanto o prÃ³prio serviÃ§o manda esperar: "retry-after" ou, no Groq, quando o limite de
    tokens (ou de pedidos) volta."""
    wait: float | None = None
    try:
        wait = float(response.headers["retry-after"])
    except (KeyError, ValueError):
        resets = [
            _duration_seconds(response.headers.get(name, ""))
            for name in ("x-ratelimit-reset-tokens", "x-ratelimit-reset-requests")
        ]
        known = [reset for reset in resets if reset is not None]
        wait = max(known) if known else None
    if wait is None:
        wait = _DEFAULT_RETRY_SECONDS
    return min(max(wait, 0), _MAX_RETRY_SECONDS)


def reasoning_effort() -> str | None:
    """Quanto o modelo pensa antes de responder. Os modelos que pensam (openai/gpt-oss) gastam
    tokens do plano nisso: "low" basta para escolher um botÃ£o. Outros modelos recusam o campo."""
    if settings.llm_reasoning_effort:
        return settings.llm_reasoning_effort
    return "low" if "gpt-oss" in (settings.llm_model or "") else None


class LlmClient:
    """Cliente de uma API compatÃ­vel com OpenAI. Quem monta o conteÃºdo Ã© sempre o sanitizador."""

    def __init__(self, max_output_tokens: int | None = None) -> None:
        self.max_output_tokens = max_output_tokens or settings.llm_max_output_tokens

    def _post(self, system: str, user: str, *, timeout: float | None = None) -> httpx.Response:
        body: dict[str, Any] = {
            "model": settings.llm_model,
            "temperature": 0,
            "max_tokens": self.max_output_tokens,
            "response_format": {"type": "json_object"},
            "messages": [
                {"role": "system", "content": system},
                {"role": "user", "content": user},
            ],
        }
        effort = reasoning_effort()
        if effort:
            body["reasoning_effort"] = effort
        return httpx.post(
            f"{settings.llm_base_url.rstrip('/')}/chat/completions",
            headers={"Authorization": f"Bearer {settings.llm_api_key.get_secret_value()}"},
            json=body,
            timeout=timeout if timeout is not None else settings.llm_timeout_seconds,
        )

    def _post_within_rate_limit(self, system: str, user: str) -> httpx.Response:
        """Limite passageiro do plano (429): espera o que o serviÃ§o pedir e tenta de novo, antes
        de incomodar uma pessoa."""
        waited = 0.0
        deadline = time.monotonic() + settings.llm_repair_budget_seconds
        remaining = max(0.0, deadline - time.monotonic())
        response = self._post(
            system,
            user,
            timeout=min(settings.llm_timeout_seconds, remaining),
        )
        for _ in range(_MAX_ATTEMPTS - 1):
            if response.status_code != HTTP_TOO_MANY_REQUESTS:
                break
            remaining = max(0.0, deadline - time.monotonic())
            wait = min(
                _retry_wait(response),
                _MAX_TOTAL_WAIT_SECONDS - waited,
                remaining,
            )
            if wait <= 0:
                break
            logger.info("A IA pediu para esperar %.1fs (limite do plano). Tentando de novo.", wait)
            time.sleep(wait)
            waited += wait
            remaining = max(0.0, deadline - time.monotonic())
            if remaining <= 0:
                break
            response = self._post(
                system,
                user,
                timeout=min(settings.llm_timeout_seconds, remaining),
            )
        return response

    def chat_json(self, system: str, user: str) -> dict[str, Any]:
        if not settings.llm_enabled:
            # Aviso no log: sem isto, o painel dizia "a IA nÃ£o respondeu" e o log ficava vazio
            logger.warning("IA nÃ£o configurada neste serviÃ§o: preencha AI_API_KEY e AI_MODEL.")
            raise LlmUnavailableError("IA nÃ£o configurada.")

        try:
            response = self._post_within_rate_limit(system, user)
            response.raise_for_status()
            content = response.json()["choices"][0]["message"]["content"]
            parsed = json.loads(content)
        except httpx.HTTPStatusError as error:
            # 401: chave errada. 404 ou "model_not_found": AI_MODEL errado. 413 ou
            # "context_length_exceeded": pÃ¡gina grande demais. 429: limite do plano
            logger.warning(
                "A IA recusou o pedido: HTTP %s (%s)",
                error.response.status_code,
                _error_kind(error.response),
            )
            raise LlmUnavailableError("A IA nÃ£o respondeu.") from error
        except (httpx.HTTPError, KeyError, IndexError, ValueError, TypeError) as error:
            # SÃ³ o tipo do erro: a mensagem pode trazer cabeÃ§alhos ou parte do conteÃºdo enviado
            logger.warning("Falha ao consultar a IA: %s", type(error).__name__)
            raise LlmUnavailableError("A IA nÃ£o respondeu.") from error

        if not isinstance(parsed, dict):
            raise LlmUnavailableError("A IA respondeu fora do formato.")
        return parsed
