# Inventário de reutilização do Ditto — Fase 0A

Este registro reconcilia o que está presente no checkout com as origens declaradas no plano. **A fonte original do Ditto não está no workspace**, então a proveniência abaixo não foi comparada byte a byte. “Indicado no plano” não significa verificado contra o repositório original.

| Módulo/arquivo | Origem declarada ou observável | Adaptações observáveis | Status desta Fase 0A |
|---|---|---|---|
| `backend/app/services/engine/browser.py` | Motor do Ditto, conforme plano disponível §2.1 | Usa configuração local e `egress_proxy`/`safety` | Presente; origem original não verificada |
| `backend/app/services/engine/capture.py` | Motor do Ditto, conforme plano disponível §2.1 | Nenhuma adaptação confirmável sem fonte | Presente; origem original não verificada |
| `backend/app/services/engine/egress_proxy.py` | Motor do Ditto, conforme plano disponível §2.1 | Consulta `settings.allow_private_networks` | Presente; origem original não verificada |
| `backend/app/services/engine/executor.py` | Motor do Ditto, conforme plano disponível §2.1 | Consulta settings e acopla `LlmRepairer`, sanitizer e enums do app | Presente; origem original não verificada |
| `backend/app/services/engine/extension_relay.py` | Motor do Ditto, conforme plano disponível §2.1 | Depende de `app.core.rate_limit`, ausente neste checkout | Presente; integração pendente; origem original não verificada |
| `backend/app/services/engine/llm_explorer.py` | Módulo relacionado a IA, citado como explorador no plano | Nome encontrado é `llm_explorer.py`; não foi encontrada chamada externa à classe | Presente; uso e origem histórica não verificados |
| `backend/app/services/engine/llm_repair.py` | Motor de reparo Ditto, conforme plano disponível §2.1 | Usa cliente LLM e sanitizer locais | Presente; origem original não verificada |
| `backend/app/services/engine/locator.py` | Motor do Ditto, conforme plano disponível §2.1 | Conecta busca ao matcher | Presente; origem original não verificada |
| `backend/app/services/engine/matcher.py` | Motor do Ditto, conforme plano disponível §2.1 | Usa `PageElement` e `StepAction` do app | Presente; origem original não verificada |
| `backend/app/services/engine/postcondition.py` | Motor do Ditto, conforme plano disponível §2.1 | Consulta timeout e enum do app | Presente; origem original não verificada |
| `backend/app/services/engine/safety.py` | Motor do Ditto, conforme plano disponível §2.1 | Sem adaptação confirmável sem fonte | Presente; origem original não verificada |
| `backend/app/services/engine/screen_data.py` | Motor do Ditto, conforme plano disponível §2.1 | Usa snapshot e postcondition locais | Presente; origem original não verificada |
| `backend/app/services/engine/snapshot.py` | Motor do Ditto, conforme plano disponível §2.1 | Define marcador técnico `data-ditto-id`; não lê `data-truth` | Presente; origem original não verificada |
| `backend/app/services/engine/text_input.py` | Motor do Ditto, conforme plano disponível §2.1 | Sem adaptação confirmável sem fonte | Presente; origem original não verificada |
| `backend/app/services/engine/benchmark_adapter.py` | Adaptador específico do benchmark; não listado como módulo original do motor | Subclasse `StepRunner`; coleta tentativas, camada e locator atuado | Presente; código específico; comparação com Ditto indisponível |
| `backend/app/core/config.py` | Configuração da aplicação Ditto, conforme estrutura e regras existentes | Settings incluem configuração de IA e parâmetros do motor | Presente; origem original não verificada |
| `backend/app/models/enums.py` | Tipos/enums utilizados pelo motor Ditto | Compartilha `StepAction`, `CaptureKind` e `HelpKind` com módulos do app | Presente; origem original não verificada |
| `backend/app/services/llm_client.py` | Cliente LLM do Ditto, conforme plano disponível §2.1 | Integra `httpx` e settings do app | Presente; origem original não verificada |
| `backend/app/services/sanitizer.py` | Sanitizer do Ditto, conforme plano disponível §2.1 | Limite de payload vem de `settings.llm_max_payload_chars` | Presente; origem original não verificada |
| `backend/tests/fixtures/portal.py` | Plano disponível diz que deriva do fixture do Ditto | Fixture/seed do benchmark deve ser comparada com original | Presente; origem original não verificada |
| `backend/app/services/verifier.py` | Regra específica dos três desfechos do benchmark | Implementa classificação do benchmark | Presente; origem original não verificável; plano diz que deve ser implementado para o benchmark |
| `backend/app/services/variations/layout.py` | Serviço específico das variações por seed | Determinismo de layout | Presente; origem original não verificável; plano prevê variações específicas |
| `worker_pool.py` e `batch.py` | O plano manda avaliar no Ditto | Arquivos originais não estão no workspace nem em `backend/` | Não copiados/inspecionados; decisão não pode ser confirmada |

## Limite de proveniência

O diretório de referência `ditto-código_fonte/` é citado no `.gitignore`, mas não existe no workspace inspecionado. Não foram baixados arquivos. Para confirmar origem, alterações e testes trazidos junto, é necessário disponibilizar o checkout original em uma próxima etapa. Nesta Fase 0A, nenhum arquivo de aplicação foi alterado.
