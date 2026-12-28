# Inventário — Fase 0A

Data: 20/12/2026  
Escopo: inspeção documental e estática. Nenhum código de aplicação foi alterado; nenhum teste, benchmark ou instalação foi executado.

## Referências solicitadas e disponíveis

| Referência | Resultado |
|---|---|
| `AGENTS.md` | Não encontrado na raiz nem em subpastas do workspace. |
| `docs/PLANO-BACKEND.md` | Não encontrado; a pasta `docs/` também não existia antes desta entrega. |
| Plano disponível | `backend/markdown/plano-api-backend-benchmark.md`. Foi usado como referência secundária. Ele tem seções 1–15, mas a seção 3 trata de skills, a seção 4 de tecnologias e a seção 14 de riscos. Não contém a tabela “Estado do repositório” nem uma seção chamada “Fase 0A”. |
| Fases enviadas na solicitação | A lista de 0A a 7B foi usada como escopo desta etapa. |

Por isso, a comparação abaixo é com a estrutura e as declarações do plano disponível (principalmente seções 2, 11 e 12), e não com uma tabela local ausente.

## Mapa de `backend/` (até três níveis)

```text
backend/
├── app/
│   ├── core/                 config.py, __init__.py
│   ├── models/               enums.py, __init__.py
│   ├── services/
│   │   ├── engine/           14 módulos indicados como Ditto + benchmark_adapter.py
│   │   ├── variations/       layout.py
│   │   ├── llm_client.py
│   │   ├── sanitizer.py
│   │   └── verifier.py
│   ├── main.py
│   └── __init__.py
├── tests/
│   ├── fixtures/             portal.py
│   ├── conftest.py
│   └── test_*.py             adapter, timeout, LLM, variações e verificador
├── markdown/                 plano-api-backend-benchmark.md, COMO-INICIAR.md
├── pdf/                      prompts e plano PDF
├── img/                      imagem de referência
├── .env.example
├── requirements.txt
├── requirements-dev.txt
└── pyproject.toml
```

O diretório `app/services/engine/` tem também `__init__.py` e os módulos `benchmark_adapter.py`, `browser.py`, `capture.py`, `egress_proxy.py`, `executor.py`, `extension_relay.py`, `llm_explorer.py`, `llm_repair.py`, `locator.py`, `matcher.py`, `postcondition.py`, `safety.py`, `screen_data.py`, `snapshot.py` e `text_input.py`. A lista detalhada é necessária para o inventário de imports abaixo.

## Divergências em relação ao plano disponível

| Plano ou expectativa | Estado encontrado | Divergência |
|---|---|---|
| Plano disponível, linha 4: “Nada aqui foi implementado ou testado ainda.” | Há `app/main.py`, motor, adaptador, verificador, variações, cliente LLM, sanitizer, fixtures e testes no checkout. | O texto de status do plano está desatualizado. A presença de arquivos não confirma que o sistema completo funcione. |
| Seção 11: `app/config.py` e `app/db.py` | Existe `app/core/config.py`; não existe módulo de conexão de banco. | Configuração está em outro caminho; não há integração de banco do benchmark. |
| Seção 11: `schemas/`, `routers/`, `runner.py`, `worker.py` e `alembic/` | Não encontrados. | Faltam schemas, rotas do benchmark, orquestração, worker e migrations. |
| Seção 11: diretório raiz `portal/` e frontend `web/` | Há fixture `backend/tests/fixtures/portal.py` e frontend `frontend/` na raiz. | O fixture não é um serviço portal independente; o frontend chama-se `frontend/`, não `web/`. |
| Seção 4: PostgreSQL, Alembic e psycopg | `requirements.txt` declara SQLAlchemy, mas não declara Alembic nem psycopg. | Driver e ferramenta de migration não estão nas dependências do backend. |
| Seção 4: Python 3.12 ou superior | Ambiente virtual atual reporta Python 3.15.2; Ruff está configurado com `target-version = "py312"`. | Runtime observado é 3.15.2; alvo de lint é 3.12. |
| Seção 4: Playwright para Python | `requirements.txt` fixa `playwright==1.64.1`; `pip show` no venv também reportou 1.64.1. | Dependência presente. Nenhum navegador foi inspecionado ou iniciado nesta fase. |
| Seção 4: Compose com `db`, `api`, `worker`, `portal` e `web` | A configuração Docker atual define somente `api`; não há os outros serviços integrados. | Compose parcial. Não foi iniciado nesta fase. |
| Passo 0/seção 2.3: criar `REUSO-DITTO.md` | Não encontrado antes desta Fase 0A. | Criado nesta entrega como inventário provisório, com origem não verificada quando a fonte Ditto não está disponível. |
| Seção 2.1: `worker_pool.py` e `batch.py` do Ditto para avaliar | Não encontrados no workspace nem copiados em `backend/`. | Não foi possível inspecionar ou comparar esses módulos. |
| Seção 3: tabela de skills e instrução fixa do agente | Há skills em `.agents/skills/` e `.github/skills/`, mas não há `AGENTS.md`. | A instrução fixa pedida no plano não está em `AGENTS.md`. |

### Divergência no sentido inverso

O checkout contém `main.py`, `benchmark_adapter.py`, `verifier.py`, `variations/layout.py`, testes e dependências de desenvolvimento que não constam como componentes existentes na estrutura futura da seção 11 (embora alguns apareçam como etapas futuras nas seções 12–13). O plano chama `services/llm_explorer.py` de `ai_explorer.py` em outra seção; o nome encontrado é `llm_explorer.py`.

## Fonte original do Ditto

Não foi encontrada no workspace. A raiz inspecionada não contém diretório `ditto-código_fonte/` nem outro diretório com nome Ditto; o `.gitignore` menciona `ditto-código_fonte/` como referência local ignorada, mas a pasta não está presente. Nenhum arquivo foi baixado.

Consequências:

- Não dá para confirmar bytes, versão, diferenças completas ou dependências originais dos módulos considerados herdados.
- A origem indicada pelo plano é uma declaração do projeto, não uma comparação direta com o repositório Ditto.
- Módulos copiados dependem do ecossistema Playwright síncrono, de `app.core.config`, de `app.models.enums`, e de serviços locais como `llm_client`, `sanitizer` e o próprio `engine`.
- `extension_relay.py` importa `app.core.rate_limit`, que não existe no checkout. Esse módulo tem uma dependência interna pendente.
- `worker_pool.py`, `batch.py` e o explorador antigo descrito no plano não estão disponíveis para extração ou comparação.

## Inventário estático dos módulos

“Imports externos” lista imports fora do pacote `app`, separando biblioteca padrão e terceiros. “Configuração” lista somente os campos `settings` usados diretamente pelo módulo. Nenhum dos módulos examinados faz leitura direta de `os.environ`/`os.getenv`; a configuração chega por `app.core.config.settings`.

| Módulo | Imports externos | Imports internos relevantes | Configuração e models |
|---|---|---|---|
| `engine/__init__.py` | Nenhum | Nenhum | Nenhum |
| `engine/benchmark_adapter.py` | `collections.abc`, `dataclasses`, `typing`; `playwright.sync_api` | `app.models.enums`; `engine.matcher`, `engine.executor` | Sem `settings`; usa `CaptureKind` e `StepAction`. |
| `engine/browser.py` | `collections.abc`, `urllib.parse`, `weakref`; `playwright.sync_api` | `app.core.config`, `egress_proxy`, `safety` | `BROWSER_CHANNEL`, `BROWSER_HEADLESS`, `STEP_TIMEOUT_MS`; sem models. |
| `engine/capture.py` | `typing`; `playwright.sync_api` | Nenhum | Sem `settings`/models. |
| `engine/egress_proxy.py` | `collections.abc`, `http.server`, `ipaddress`, `logging`, `select`, `socket`, `sys`, `threading`, `time`, `urllib.parse` | `app.core.config` | `ALLOW_PRIVATE_NETWORKS`; sem models. |
| `engine/executor.py` | `collections.abc`, `contextlib`, `dataclasses`, `functools`, `re`, `time`, `typing`, `urllib.parse`; `playwright.sync_api` | `app.core.config`, `app.models.enums`, módulos `engine`, `llm_client`, `sanitizer` | `CANDIDATE_FLOOR`, `ELEMENT_WAIT_MS`, `LLM_REPAIR_BUDGET_SECONDS`, `POSTCONDITION_TIMEOUT_MS`, `SIMILARITY_MARGIN`, `SIMILARITY_THRESHOLD`; usa `CaptureKind`, `HelpKind`, `StepAction`. |
| `engine/extension_relay.py` | `asyncio`, `base64`, `binascii`, `collections.abc`, `concurrent.futures`, `dataclasses`, `json`, `logging`, `pathlib`, `re`, `secrets`, `shutil`, `threading`, `typing`, `uuid`; `websockets.asyncio.server`, `websockets.exceptions` | `app.core.rate_limit`, `engine.browser` | Sem `settings`/models; `app.core.rate_limit` não encontrado. |
| `engine/llm_explorer.py` | `logging`, `re`, `typing`; `pydantic` | `app.core.config`, `app.services.llm_client` | `LLM_EXPLORER_MAX_OUTPUT_TOKENS`; sem models. |
| `engine/llm_repair.py` | `collections.abc`, `dataclasses`, `typing`; `pydantic` | `engine.snapshot`, `llm_client`, `sanitizer` | Sem `settings` direto; recebe cliente e consome configuração por serviços chamados. |
| `engine/locator.py` | `collections.abc`, `json`, `typing`; `playwright.sync_api` | `engine.matcher` | Sem `settings`/models. |
| `engine/matcher.py` | `dataclasses`, `difflib`, `typing` | `app.models.enums`, `engine.snapshot` | Sem `settings`; usa `StepAction`. |
| `engine/postcondition.py` | `collections.abc`, `dataclasses`, `re`, `time`, `typing`, `weakref`; `playwright.sync_api` | `app.core.config`, `app.models.enums` | `POSTCONDITION_TIMEOUT_MS`; usa `StepAction`. |
| `engine/safety.py` | `re` | Nenhum | Sem `settings`/models. |
| `engine/screen_data.py` | `dataclasses`, `typing`; `playwright.sync_api` | `engine`, `postcondition`, `snapshot` | Sem `settings`/models. |
| `engine/snapshot.py` | `dataclasses`, `typing`; `playwright.sync_api` | Nenhum | Sem `settings`/models. |
| `engine/text_input.py` | `playwright.sync_api` | Nenhum | Sem `settings`/models. |
| `services/verifier.py` | `dataclasses`, `typing` | Nenhum | Sem `settings`/models. |
| `services/sanitizer.py` | `collections.abc`, `json`, `re`, `typing` | `app.core.config`, `engine.snapshot` | `LLM_MAX_PAYLOAD_CHARS`; sem models. |
| `services/llm_client.py` | `json`, `logging`, `re`, `time`, `typing`; `httpx` | `app.core.config` | `AI_ENABLED`, `AI_PROVIDER`, `AI_BASE_URL`, `AI_API_KEY`/`LLM_API_KEY`, `AI_MODEL`/`LLM_MODEL`, `LLM_MAX_OUTPUT_TOKENS`, `LLM_REASONING_EFFORT`, `LLM_REPAIR_BUDGET_SECONDS`, `LLM_TIMEOUT_SECONDS`; sem models. |

Os nomes de ambiente acima seguem os campos em maiúsculas de `Settings`; o código define aliases explícitos para a chave e o nome do modelo (`AI_*` e `LLM_*`). Campos sem alias usam o nome padrão de `pydantic-settings`. `config.py` também exige `DATABASE_URL`, `JWT_SECRET` e `FERNET_KEYS` ao construir `Settings`; os arquivos deste inventário não mostram nem repetem valores.

## Respostas aos itens [confirmar]

### 4a. Motor síncrono ou assíncrono?

**Síncrono.** O adapter importa `Page`, `Locator` e `Download` de `playwright.sync_api` (`backend/app/services/engine/benchmark_adapter.py:7`); o executor importa `Page`, `Locator` e `Request` do mesmo módulo (`backend/app/services/engine/executor.py:12`). O runner e seu `run` são funções/métodos síncronos (`executor.py:186`, `benchmark_adapter.py:68`). Exceção localizada: o relay de extensão usa WebSockets async (`extension_relay.py`); isso não torna o `StepRunner` assíncrono.

### 4b. Contrato do adaptador e observabilidade

Assinatura: `run_benchmark_step(page: Page, saved_selector: Mapping[str, Any], step: Mapping[str, Any]) -> BenchmarkStepResult` (`backend/app/services/engine/benchmark_adapter.py:89-93`). Recebe uma página Playwright, seletor salvo e descrição de um passo; cria `StepPlan` e executa `BenchmarkStepRunner` (`benchmark_adapter.py:95-112`). Devolve `layer`, `selector`, `element_target`, `attempts`, `status` e `message` (`benchmark_adapter.py:14-21,113-120`).

O locator da ação que passou é capturado por `_perform`: depois de `super()._perform(...)`, guarda o próprio argumento `element` quando `passed` (`benchmark_adapter.py:62-66`). Se o passo retorna `ok` sem essa captura, usa `page.locator(":focus")` como fallback (`benchmark_adapter.py:74-75`). Cada wrapper registra as camadas 1, 2, 3 e 4 (`benchmark_adapter.py:42-60`); cada registro guarda camada, status e, quando disponível, seletor (`benchmark_adapter.py:32-39`). A lista retornada é uma cópia de `runner.attempts` (`benchmark_adapter.py:117`). Ela **não** registra hoje duração ou pontuação por tentativa.

### 4c. Onde está a camada 3 (IA)?

A camada 3 do **reparo de execução** fica no `engine`: `StepRunner._layer_three` está em `backend/app/services/engine/executor.py:489-520` e chama `LlmRepairer`, importado em `executor.py:20` e instanciado em `executor.py:196`. A lógica do reparador está em `engine/llm_repair.py:40`.

Existe também `LlmExplorer` em `engine/llm_explorer.py:141`, que recebe configuração própria em `llm_explorer.py:144`; a busca no pacote não encontrou chamada/referência a essa classe fora do próprio arquivo. O código presente distingue reparo de execução e exploração. Sem a fonte original do Ditto, não é possível confirmar o acoplamento histórico ao fluxo de painel “Criar com IA”.

### 4d. Alembic, psycopg, Python e Playwright

- Alembic: **não declarado** em `backend/requirements.txt` nem `requirements-dev.txt`.
- psycopg: **não declarado** nesses arquivos. A string de exemplo no `.env.example` não instala driver.
- Python em uso no venv: **3.15.2** (`backend/.venv/Scripts/python.exe --version`). Ruff está configurado para alvo `py312` (`backend/pyproject.toml:3`).
- Playwright declarado e instalado no venv: **1.64.1** (`backend/requirements.txt:7`; saída de `pip show playwright`).

## 5. Campos lidos pelo snapshot e pelo matcher

O snapshot seleciona controles/elementos acionáveis (`snapshot.py:13-15`) e cria uma impressão com: `role`, `tag`, `text`, `label`, `placeholder`, `name`, `test_id`, `input_type`, `css`, `neighbors`, `in_menu` e `group`, além de `index` (`snapshot.py:107-129,144-174`). Para montar esses valores, lê `innerText`, `value` de inputs submit/button, `role`, `aria-label`, `aria-labelledby`, `placeholder`, `aria-placeholder`, `data-placeholder`, `name` e `data-testid`; também lê `tagName`, `type`, `id`, posição/visibilidade e contexto de grupo/vizinhos (`snapshot.py:20-105,117-128`). Um marcador interno `data-ditto-id` é removido e recriado para localizar elementos da captura (`snapshot.py:7,107-109,214-218`).

O matcher compara `text`, `label`, `placeholder`, `role`, `neighbors`, `name` e `test_id` (`matcher.py:32-38,55-77`). A ação ainda usa `role` para compatibilidade (`matcher.py:80-90`). Embora `tag`, `input_type` e `css` façam parte da impressão exportada, `score()` não os usa na pontuação (`matcher.py:55-77`).

`data-truth` não aparece no código de `backend/app/services/engine/` nem é enumerado como atributo. Portanto, um marcador colocado apenas como atributo DOM não entra na captura. Limite importante: texto visível/ARIA derivado do elemento continua sendo capturado; não embutir a verdade nesses campos. O fixture presente deve ser mantido como única fonte da verdade para o verificador, fora da busca do motor.

## Comandos e evidência coletados

Comandos de inventário executados (sem instalar, testar ou iniciar serviços):

```text
git status --short
Get-ChildItem -LiteralPath . -Filter AGENTS.md -Recurse -File
Test-Path docs\PLANO-BACKEND.md
rg --files backend
rg -n '^(from |import )|settings\.|app\.models|app\.core\.config' backend/app/services/engine backend/app/services/verifier.py backend/app/services/sanitizer.py backend/app/services/llm_client.py backend/app/core/config.py
Python AST (one-off via stdin): agrupa imports stdlib/terceiros/app, referências settings e leitura direta de ambiente para cada módulo listado.
backend\.venv\Scripts\python.exe --version
backend\.venv\Scripts\python.exe -m pip show playwright
```

Resultado relevante da busca por instruções/plano: `AGENTS.md=False`; `docs\PLANO-BACKEND.md=False`. Resultado relevante da busca Ditto: nenhum diretório ou arquivo-fonte original encontrado na raiz do workspace; apenas os módulos copiados em `backend/app` e o caminho citado no `.gitignore`.
