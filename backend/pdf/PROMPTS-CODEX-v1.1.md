# Prompts do Codex, por partes (plano v1.1)

Cada prompt trabalha em **uma parte** do `docs/PLANO-BACKEND.md`. Use um prompt por tarefa do Codex, na ordem, e só avance quando os critérios de aceite da parte anterior passarem **por comando**.

## Índice

| Parte | Fase do plano | Entrega principal | Depende de |
|---|---|---|---|
| 1 | 0A | Inventário do repositório e do Ditto (só documentos) | n/d |
| 2 | 0B | *Spike*: 1 caso, 3 layouts, 2 modos, sem banco e sem API | 1 |
| 3 | 1 | Esqueleto: settings, `/health`, `/ready`, erros, Alembic, Compose parcial, CI | 2 |
| 4 | 2 | Todas as tabelas, migration e CRUD de casos | 3 |
| 5 | 3A | Portal determinístico e catálogo de variações | 4 |
| 6 | 3B | Verdade fora do DOM e trava de origem | 5 |
| 7 | 4A | Unidades, fila com lease e cancelamento (sem navegador) | 6 |
| 8 | 4B | Runner com Chromium, dois modos e persistência | 7 |
| 9 | 5 | API de benchmark: criar, listar, resultados, resumo, exportar | 8 |
| 10 | 6 | Revisões (aprovar e rejeitar) e IA opcional | 9 |
| 11 | 7A | Compose completo e marco ponta a ponta | 10 |
| 12 | 7B | Painel consumindo a API real | 11 |

## Antes de começar

1. Coloque `AGENTS.md` na raiz do repositório e o plano em `docs/PLANO-BACKEND.md` (arquivo `PLANO-BACKEND-v1.1.md`).
2. **Um prompt por tarefa do Codex.** Não junte partes.
3. Depois de cada parte: rode você mesmo os comandos dos critérios, leia o diff procurando segredos e arquivos fora do escopo, e só então faça o commit.
4. Os prompts pedem que o Codex mantenha `docs/PROGRESSO.md`. Esse arquivo é a memória entre sessões, já que cada tarefa do Codex começa do zero. Ele não está no plano e é só um registro de apoio.
5. Se o Codex disser que um critério **não passou** ou que o plano diverge do código, **não peça para "dar um jeito"**. Traga o relato para decidirmos se o plano ou o código muda.
6. Se o ambiente do Codex não tiver Chromium ou rede, ele deve declarar que os testes `browser` não rodaram. Isso não conta como "passou".

---

## Parte 1: Fase 0A, inventário (só documentos)

```
Leia `AGENTS.md` e `docs/PLANO-BACKEND.md` (seções 1, 3, 4 e 14, e a Fase 0). Trabalhe SOMENTE na Fase 0A: inventário. Não escreva código de aplicação.

FAÇA
1. Mapeie `backend/` (até 3 níveis) e compare com a tabela "Estado do repositório" (seção 3). Liste divergências: o que o plano diz que existe e não existe, e o contrário.
2. Procure a fonte original do Ditto no workspace. Se não existir, registre isso e liste o que dela dependem os módulos copiados. Não invente nem baixe nada.
3. Para cada módulo de `app/services/engine/` e para o adaptador, verificador, sanitizer e cliente LLM, liste: imports de fora do pacote, variáveis de ambiente usadas e acessos a `settings` ou models do Ditto.
4. Responda os itens [confirmar], com arquivo e linha como evidência (ou "não encontrado"):
   a) O motor é síncrono ou assíncrono (Playwright sync ou async)?
   b) Contrato do adaptador: assinatura, o que recebe e o que devolve. Como obter o locator realmente usado e as camadas tentadas?
   c) Onde mora a camada 3 (IA): em `engine/` ou dentro do explorador acoplado ("Criar com IA")?
   d) O arquivo de requisitos declara Alembic e psycopg? Quais versões de Python e Playwright estão em uso?
5. Liste quais atributos de elementos o `snapshot` e o `matcher` leem. Isso será usado para garantir que marcadores da verdade fiquem invisíveis ao motor.
6. Crie ou reconcilie `REUSO-DITTO.md` (módulo, origem, adaptações, status) e crie `docs/INVENTARIO-FASE0.md` com as respostas e as divergências. Crie `docs/PROGRESSO.md` com o registro desta parte.

NÃO FAÇA
Alterar código da aplicação, instalar dependências, rodar benchmarks, criar scripts ou testes.

CRITÉRIOS DE ACEITE
- Cada item [confirmar] respondido com evidência. Nada respondido por suposição.
- Documentos sem segredos (valores de .env, chaves, senhas).
- `git status` mostra apenas arquivos de documentação adicionados ou alterados.

ENTREGA
Cole o resultado real dos comandos que rodou. Responda com: arquivos criados, respostas resumidas dos itens 4a a 4d, divergências do plano e dúvidas. Depois PARE. Não comece a próxima parte.
```

## Parte 2: Fase 0B, *spike*

```
Leia `AGENTS.md`, `docs/PLANO-BACKEND.md` (seções 6, 7 e a Fase 0), `docs/INVENTARIO-FASE0.md` e `docs/PROGRESSO.md`. Trabalhe SOMENTE na Fase 0B: spike. Sem banco, sem API, sem Compose.

FAÇA
1. Crie `backend/scripts/spike_um_caso.py` (e, se não houver portal reaproveitável, um portal mínimo e DESCARTÁVEL em `backend/scripts/spike/`, de preferência um servidor HTTP simples em localhost).
2. Um caso: clicar no botão "Exportar" e verificar a pós-condição. Layouts: `controle`, `id_trocado` e `alvo_removido`. Modos: `baseline` (seletor gravado, sem reparo) e `reparo` (motor + adaptador).
3. Passo de aprendizado no layout `controle`: grave seletores e impressão digital antes de testar os outros layouts. O `baseline` usa o seletor gravado.
4. Verdade fora do DOM (seção 7): o servidor gera uma chave opaca por elemento; um script no HTML guarda a chave em um WeakMap e remove o atributo; um listener de clique envia o evento ao servidor com um `run_token`; o script verifica o evento no servidor, nunca no motor.
5. Classifique conforme a seção 6 (`state`, `outcome`, camada 4 = `falhou`). IA desligada.
6. O script aceita `--seed`, navega apenas em localhost do spike e imprime uma tabela: variação × modo → state, outcome, layer, duração.
7. Atualize `REUSO-DITTO.md`, a lista de dependências e `docs/PROGRESSO.md`.

NÃO FAÇA
Banco, FastAPI routers, migrations, Compose, worker. Não ajuste a classificação nem o teste para casar com as hipóteses da seção 7: se o resultado divergir, registre em "Achados" no PROGRESSO.md. Se o contrato do adaptador não permitir chamar o motor, PARE e relate.

CRITÉRIOS DE ACEITE
(a) O script roda em Chromium real; cole a saída completa.
(b) Duas execuções com a mesma seed geram os mesmos layouts e desfechos (compare as tabelas sem a coluna duração).
(c) Existe um teste automatizado que prova que o DOM entregue ao motor não tem atributos de marcação.
(d) `REUSO-DITTO.md` e a lista de dependências atualizados, sem segredos.

ENTREGA
Cole o resultado real de cada comando. Responda com: arquivos criados, a tabela do spike, os achados (divergências das hipóteses) e dúvidas. Depois PARE.
```

## Parte 3: Fase 1, esqueleto executável

```
Leia `AGENTS.md`, `docs/PLANO-BACKEND.md` (seções 4, 5, 9 "Envelope de erro", 12, 13 e a Fase 1) e `docs/PROGRESSO.md`. Trabalhe SOMENTE na Fase 1.

FAÇA
1. Settings centralizados com Pydantic Settings, com todas as variáveis da tabela da seção 13 e seus padrões. Crie `.env.example` com valores FICTÍCIOS.
2. `app/core/database.py`: engine e sessão SQLAlchemy 2 síncrono com psycopg (v3). Adicione `alembic` e `psycopg[binary]` ao arquivo de requisitos e inicialize o Alembic, sem tabelas ainda.
3. `GET /health` (vivo, sem consultar o banco) e `GET /ready` (executa `SELECT 1`; 503 se o banco falhar).
4. Envelope de erro para tudo: `{"error": {"code", "message", "details"}}`, com `code` em inglês e `message` em português. Cubra HTTPException, validação (422) e erro inesperado (500, sem stacktrace e sem caminhos).
5. OpenAPI com metadata e prefixo `/api/v1` configurado para os routers futuros.
6. Dockerfile do backend e `docker-compose.yml` PARCIAL com apenas `db` (PostgreSQL 16, healthcheck, volume) e `api`. Portas publicadas só em `127.0.0.1`. Versões de imagem fixas.
7. `pyproject.toml`: configuração do `ruff` e marcadores do pytest (`unit`, `db`, `api`, `browser`, `security`).
8. Workflow de CI em `.github/workflows/ci.yml`: `ruff check`, `pytest -m "not browser"` com serviço PostgreSQL. Sem job de browser ainda.
9. Atualize a seção "Comandos" do `AGENTS.md` com o que de fato funciona e atualize `docs/PROGRESSO.md`.

NÃO FAÇA
Models, tabelas, rotas de negócio, worker, portal.

CRITÉRIOS DE ACEITE
- `docker compose up --build` sobe sem erro.
- `curl -i localhost:8000/health` retorna 200.
- Com `docker compose stop db`: `/ready` retorna 503 e `/health` continua 200.
- Uma rota inexistente (404) e uma requisição inválida (422) retornam o envelope.
- `ruff check .` limpo e `pytest -m "not browser"` passando.
- Nenhum segredo no diff.

ENTREGA
Cole o resultado real de cada comando. Responda com: arquivos criados ou alterados, resultados e dúvidas. Depois PARE.
```

## Parte 4: Fase 2, persistência e casos

```
Leia `AGENTS.md`, `docs/PLANO-BACKEND.md` (seções 2, 4, 8 e 9 "Casos" e a Fase 2) e `docs/PROGRESSO.md`. Trabalhe SOMENTE na Fase 2.

FAÇA
1. Models SQLAlchemy 2 de TODAS as tabelas da seção 8: `test_cases`, `benchmarks`, `benchmark_units`, `benchmark_results`, `repair_attempts`, `repair_reviews`. Use UUID, `timestamptz` em UTC, as FKs com as políticas da seção (CASCADE e RESTRICT), os CHECKs, as UNIQUEs e os índices descritos lá. O esquema completo entra agora para ficar estável.
2. Migration inicial do Alembic com `upgrade` e `downgrade`.
3. Schemas Pydantic: o passo do caso como união discriminada por `action` (`click`, `fill`, `select`, `check`, `press`), máximo 50 passos, strings até 500 caracteres; schemas de entrada e saída de `test_case`.
4. Repository e serviço de casos. Rotas `POST /api/v1/test-cases`, `GET /api/v1/test-cases` e `GET /api/v1/test-cases/{id}`.
5. Paginação: `limit` (padrão 50, teto 200), `offset`, `total` na resposta, ordenação estável. Nome duplicado → 409. Sem edição nem exclusão.
6. Atualize `docs/PROGRESSO.md`.

NÃO FAÇA
Rotas de benchmark ou resultados, worker, portal, runner.

CRITÉRIOS DE ACEITE
- `alembic upgrade head` e `alembic downgrade base` funcionam em banco de teste.
- Teste para cada constraint: `outcome` não nulo se e somente se `state = ok`; UNIQUE (unit, mode); UNIQUE do `attempt_id` em `repair_reviews`; `reviewed_at` nulo se e somente se `status = pendente`; unicidade da unidade.
- Paginação respeita o teto (`limit=1000` vira 200 ou retorna 422, conforme documentado).
- Passo inválido → 422 com envelope. Nome duplicado → 409.
- `pytest -m "unit or db or api"` passa, usando PostgreSQL de verdade.

ENTREGA
Cole o resultado real de cada comando. Responda com: arquivos, resultados e dúvidas. Depois PARE.
```

## Parte 5: Fase 3A, portal e catálogo

```
Leia `AGENTS.md`, `docs/PLANO-BACKEND.md` (seções 5, 7 "Catálogo", 9 "Variações" e a Fase 3), `docs/PROGRESSO.md` e o spike da Parte 2. Trabalhe SOMENTE na Fase 3A.

FAÇA
1. `app/portal/`: app FastAPI separado, processo próprio, endereço vindo de `PORTAL_URL`. Generalize o cenário do spike (reaproveite o que existir).
2. Geração do HTML a partir de `(catalog_version, tipo, variation_seed)`, DETERMINÍSTICA: sem `random` global, sem relógio e sem depender da ordem de execução. Use um gerador de números local com a seed.
3. Implemente os 9 tipos do catálogo da seção 7: `controle`, `id_trocado`, `texto_alterado`, `posicao_movida`, `container_envolvido`, `rotulo_removido`, `elemento_parecido`, `alvo_removido`, `combinada`.
4. Função pura e testada que deriva `variation_seed` por SHA-256 de `seed`, caso, tipo e índice (cabendo em bigint com sinal).
5. `catalog_version` como constante versionada. `GET /api/v1/variations` na API principal devolve o catálogo e a versão.
6. Atualize `docs/PROGRESSO.md`.

NÃO FAÇA
Marcador da verdade, eventos e verificador (são da Parte 6), worker, runner, banco.

CRITÉRIOS DE ACEITE
- Mesma `(catalog_version, tipo, seed)` gera HTML idêntico byte a byte em duas gerações.
- Seeds diferentes geram HTML diferente nos tipos que usam seed.
- A sub-seed não depende da ordem em que as unidades são calculadas (teste embaralhando a ordem).
- `GET /api/v1/variations` lista os 9 tipos e a `catalog_version`.
- O portal sobe isolado e `curl` retorna o HTML de cada tipo.
- `pytest -m "unit or api"` passa.

ENTREGA
Cole o resultado real de cada comando. Responda com: arquivos, resultados e dúvidas. Depois PARE.
```

## Parte 6: Fase 3B, verdade e trava de origem

```
Leia `AGENTS.md`, `docs/PLANO-BACKEND.md` (seções 6, 7 "Mecanismo adotado" e "Testes obrigatórios", princípios P3 e P5 e a Fase 3) e `docs/PROGRESSO.md`. Trabalhe SOMENTE na Fase 3B.

FAÇA
1. No portal: o servidor gera uma chave opaca por elemento e mantém o mapa chave → elemento lógico. Um script no HTML registra a chave de cada elemento num WeakMap interno e REMOVE o atributo do DOM. Um listener de clique no `document` envia `POST /__bm/event` com o `run_token`. Implemente também `GET /__bm/events?run_token=...`.
2. `run_token` aleatório por execução (`secrets.token_urlsafe`), entregue pelo runner via cookie. Nunca passado ao motor e nunca escrito em log.
3. Módulo verificador (adapte o existente, se houver) que compara o evento registrado com o `logical_target` do passo e produz `passou_certo` ou `passou_errado`.
4. Trava de origem no runner: bloqueie (por exemplo com `page.route`) qualquer requisição fora da origem de `PORTAL_URL`, registrando um erro sanitizado.
5. Atualize `docs/PROGRESSO.md`.

NÃO FAÇA
Worker, fila, banco, resultados persistidos, IA.

CRITÉRIOS DE ACEITE (todos com teste)
- O snapshot do motor não contém atributos de marcação nem os valores das chaves.
- Uma busca textual no pacote `engine/` não encontra o nome do atributo marcador.
- Uma tentativa de ler os eventos do portal pela API do motor falha.
- O runner recusa navegar para outra origem (por exemplo `https://example.com`) e registra erro sanitizado.
- O `run_token` nunca aparece em log (teste com `caplog`).
- Verificador cobre os três desfechos, incluindo o alvo ausente com outro elemento ativado → `passou_errado`.
- `pytest -m "unit or security"` passa. Se houver testes de browser, rode `pytest -m browser` e cole a saída.

ENTREGA
Cole o resultado real de cada comando. Responda com: arquivos, resultados e dúvidas. Depois PARE.
```

## Parte 7: Fase 4A, unidades, fila e lease (sem navegador)

```
Leia `AGENTS.md`, `docs/PLANO-BACKEND.md` (seções 4 "D2, D3 e D9", 8, 10 passos 1, 2, 7, 8 e 9 e a Fase 4) e `docs/PROGRESSO.md`. Trabalhe SOMENTE na Fase 4A. NÃO use navegador.

FAÇA
1. Serviço que cria um benchmark e todas as unidades (caso × variação × repetição, com `ordinal`) numa única transação. Valide os limites: `variations_per_case` 1 a 200, `repetitions` 1 a 10, no máximo 5.000 unidades.
2. Repository de fila com `SELECT ... FOR UPDATE SKIP LOCKED`: reservar a próxima unidade, gravar `worker_id` e `lease_expires_at`, renovar o lease e marcar `concluido`, `erro` ou `cancelado`.
3. Recuperação: unidade `rodando` com lease vencido volta a `pendente` com `attempts + 1`. Com 3 tentativas vira `erro`.
4. Cancelamento cooperativo: `cancel_requested` no benchmark; unidades `pendente` viram `cancelado`; o laço do worker para.
5. Status do benchmark: o primeiro a reservar marca `rodando`; ao fim vira `concluido`, ou `falhou` conforme a seção 8. Progresso SEMPRE derivado por `COUNT`, sem contador manual.
6. `app/worker.py`: laço com um runner INJETÁVEL (interface simples). Crie um `FakeRunner` só para testes.
7. Atualize `docs/PROGRESSO.md`.

NÃO FAÇA
Navegador, adaptador do motor, portal, rotas HTTP de benchmark.

CRITÉRIOS DE ACEITE (PostgreSQL real, sem mock de banco)
- Duas ou mais instâncias concorrentes nunca reservam a mesma unidade (teste com threads ou processos).
- Lease vencido é recuperado e `attempts` incrementa; na terceira vez a unidade vira `erro`.
- Cancelamento marca as pendentes como `cancelado` e o laço termina.
- O status final do benchmark segue a seção 8.
- Criar benchmark acima de 5.000 unidades é rejeitado.
- `pytest -m "unit or db"` passa.

ENTREGA
Cole o resultado real de cada comando. Responda com: arquivos, resultados e dúvidas. Depois PARE.
```

## Parte 8: Fase 4B, runner com navegador

```
Leia `AGENTS.md`, `docs/PLANO-BACKEND.md` (seções 6, 7, 10 e a Fase 4), `docs/INVENTARIO-FASE0.md` e `docs/PROGRESSO.md`. Trabalhe SOMENTE na Fase 4B.

FAÇA
1. Runner real, plugado no laço da Parte 7. Estilo síncrono ou assíncrono conforme o motor (veja o inventário).
2. Aprendizado: no layout `controle`, uma vez por benchmark e caso, com cache em memória. Não gera resultado.
3. Por unidade: um contexto de navegador NOVO por modo; ordem alternada pelo `ordinal` (par começa pelo `baseline`). O `baseline` usa `recorded_selector`; o `reparo` usa o motor e o adaptador.
4. Timeouts: `STEP_TIMEOUT_MS` na resolução do passo (estouro = `falhou`) e `UNIT_TIMEOUT_S` na unidade (estouro = `state = timeout`).
5. Classificação conforme a seção 6. Registre locator usado, camadas, tentativas e `ai_calls`. Erro de infraestrutura (navegador caiu, portal fora) = `state = erro_infra`, NUNCA `falhou`.
6. Numa transação por unidade, grave os 2 resultados, as tentativas e as revisões pendentes; marque a unidade `concluido`.
7. Ao iniciar, grave no benchmark as versões: motor, Playwright, navegador, portal e `git_commit`.
8. Cancelamento checado entre passos. `AI_ENABLED=false` significa nenhuma chamada externa.
9. Atualize `docs/PROGRESSO.md`.

NÃO FAÇA
Rotas de resultados, resumo ou exportação; IA real; painel. Não use "espera de rede ociosa" (networkidle) em lugar nenhum: ela distorce as durações.

CRITÉRIOS DE ACEITE
- Teste `browser`: uma unidade grava exatamente 2 resultados (`baseline` e `reparo`) com seed e versões do benchmark preenchidas.
- Teste para os três desfechos, incluindo `alvo_removido`.
- Um estouro de unidade vira `timeout`, não `falhou`. Um navegador derrubado de propósito vira `erro_infra`.
- `grep -rn "networkidle"` no código novo não encontra nada.
- A suíte `browser` está separada por marcador e é pequena.
- `pytest -m "not browser"` e `pytest -m browser` passam; cole a saída de ambos.

ENTREGA
Cole o resultado real de cada comando. Responda com: arquivos, resultados e dúvidas. Depois PARE.
```

## Parte 9: Fase 5, API de benchmark

```
Leia `AGENTS.md`, `docs/PLANO-BACKEND.md` (seções 6, 9 e a Fase 5) e `docs/PROGRESSO.md`. Trabalhe SOMENTE na Fase 5.

FAÇA
1. `POST /api/v1/benchmarks`: valida e cria benchmark e unidades, responde 202 com o id.
2. `GET /api/v1/benchmarks` (lista paginada) e `GET /api/v1/benchmarks/{id}` (com progresso derivado por COUNT).
3. `POST /api/v1/benchmarks/{id}/cancel`: idempotente; 409 se o benchmark já terminou.
4. `GET /api/v1/benchmarks/{id}/results`: paginado, com filtros `mode`, `outcome`, `layer`, `variation_type` e `state`.
5. `GET /api/v1/benchmarks/{id}/summary` conforme a seção 9: denominador = resultados com `state = ok`; `results.excluded` com a contagem de cada motivo; contagens por modo × desfecho e por camada; `pending_reviews`; taxas calculadas (nulas se não houver resultados válidos). Sem resultados válidos, devolva `has_sufficient_data: false` e `reason`.
6. `GET /api/v1/benchmarks/{id}/export?formato=json|csv`: em streaming; no CSV, neutralize células que começam com `=`, `+`, `-` ou `@`.
7. `GET /api/v1/dashboard/summary` e `GET /api/v1/settings` (somente leitura, sem segredo).
8. Documente status, parâmetros, exemplos e erros no OpenAPI. Atualize `docs/PROGRESSO.md`.

NÃO FAÇA
Aprovar ou rejeitar revisões, IA, painel. Nenhum dado de exemplo em respostas.

CRITÉRIOS DE ACEITE
- Os totais do resumo batem com a contagem direta no banco (teste com dados inseridos pelo teste).
- Zero resultados → `has_sufficient_data: false` com `reason`, nunca números inventados.
- Filtros e paginação testados; 404, 409 e 422 usam o envelope.
- O CSV neutraliza `=1+1` (teste).
- `pytest -m "unit or db or api"` passa.

ENTREGA
Cole o resultado real de cada comando. Responda com: arquivos, resultados e dúvidas. Depois PARE.
```

## Parte 10: Fase 6, revisões e IA

```
Leia `AGENTS.md`, `docs/PLANO-BACKEND.md` (seções 6, 8 "repair_reviews", 9 "Revisões", 10 "Rate limit da IA", princípio P6 e a Fase 6), `docs/INVENTARIO-FASE0.md` e `docs/PROGRESSO.md`. Trabalhe SOMENTE na Fase 6.

FAÇA
1. `GET /api/v1/repairs` (filtro por `status`, paginado), `GET /api/v1/repairs/{id}`, `POST /api/v1/repairs/{id}/approve` e `.../reject` (campo `note` opcional).
2. A decisão usa `UPDATE ... WHERE status = 'pendente' RETURNING`. Zero linhas afetadas → 409. Aprovar NÃO altera código nenhum; só registra a decisão.
3. Camada 3 (IA) opcional: só roda com `AI_ENABLED=true` no ambiente E `ai_enabled` no benchmark. Respeite `AI_MAX_CALLS_PER_BENCHMARK`. Tudo que sai para o LLM passa pelo sanitizer.
4. Se o provedor devolver 429: trate a camada 3 como indisponível naquele passo, incremente `ai_errors`, siga para a camada 4 e NÃO reexecute o passo. Sinalize no resumo (`ai_rate_limited` ou contagem).
5. Se a seleção por IA estiver dentro do explorador acoplado (veja o inventário), extraia SÓ a seleção de elemento, sem levar o painel nem o estado de sessão do Ditto.
6. `GET /api/v1/settings` mostra `ai_available`, nunca a chave. Atualize `docs/PROGRESSO.md`.

NÃO FAÇA
Painel, Compose completo, aplicação automática de patches.

CRITÉRIOS DE ACEITE (PostgreSQL real)
- Duas decisões simultâneas na mesma revisão: uma é aplicada e a outra recebe 409.
- Uma chave de API FICTÍCIA colocada no ambiente nunca aparece em respostas, em logs (`caplog`) nem em arquivos gerados (teste).
- Com `AI_ENABLED=false`, nenhuma chamada de rede externa acontece (teste que falha se houver tentativa).
- O limite de chamadas é respeitado e um 429 simulado segue para a camada 4 sem reexecução.
- `pytest -m "unit or db or api or security"` passa.

ENTREGA
Cole o resultado real de cada comando. Responda com: arquivos, resultados e dúvidas. Depois PARE.
```

## Parte 11: Fase 7A, Compose completo e marco ponta a ponta

```
Leia `AGENTS.md`, `docs/PLANO-BACKEND.md` (seções 13 e 15 e a Fase 7) e `docs/PROGRESSO.md`. Trabalhe SOMENTE na Fase 7A. NÃO altere o frontend.

FAÇA
1. `docker-compose.yml` completo: `db`, `api`, `worker` (imagem com Playwright e Chromium em versão FIXA), `portal` e `web` (Vite). Healthchecks, volume do banco, portas publicadas só em `127.0.0.1`, imagens com versão fixa, nunca `latest`.
2. Migrações aplicadas automaticamente na subida (no comando da `api` ou em um serviço de migração).
3. Um script `backend/scripts/marco_ponta_a_ponta.py` (ou `.sh`) que executa os 6 passos da seção 15 com `curl` ou HTTPX e polling, e FALHA com mensagem clara se qualquer passo divergir: 202; progresso até `concluido`; 2 linhas em `results` (`baseline` e `reparo`) com camada, tentativas e versões; `summary` igual às linhas do banco; CSV com cabeçalho + 2 linhas. Parâmetros: 1 caso, variação `id_trocado`, seed 42, 1 repetição.
4. Documente os comandos em `backend/README.md` e atualize `.env.example`, `AGENTS.md` (Comandos) e `docs/PROGRESSO.md`.

NÃO FAÇA
Alterar o painel, mudar regras de negócio ou o contrato da API.

CRITÉRIOS DE ACEITE
- `docker compose down -v && docker compose up --build` sobe tudo do zero.
- O script do marco passa de ponta a ponta; cole a saída completa.
- Nenhum segredo no diff; nenhuma porta publicada fora de `127.0.0.1`.
- Se o ambiente do Codex não permitir Docker ou Chromium, diga exatamente o que não pôde rodar. Não dê como aprovado.

ENTREGA
Cole o resultado real de cada comando. Responda com: arquivos, resultados e dúvidas. Depois PARE.
```

## Parte 12: Fase 7B, painel consumindo a API

```
Leia `AGENTS.md`, `docs/PLANO-BACKEND.md` (seção 9 e a Fase 7) e `docs/PROGRESSO.md`. Se existir `.github/copilot-instructions.md`, siga também as convenções de frontend de lá. Trabalhe SOMENTE na Fase 7B, em `frontend/`. Não redesenhe a identidade visual: use os tokens e o tema que já existirem (o visual é tratado à parte).

FAÇA
1. Cliente de API tipado em `frontend/src/api/`: tipos espelhando os schemas da API, tratamento do envelope de erro (`error.code` e `error.message`) e `VITE_API_URL`.
2. Telas:
   - Lista de benchmarks: criar (formulário com os campos do `POST`), ver progresso por polling e cancelar.
   - Detalhe do benchmark: resumo por modo × desfecho e por camada, `excluded` visível, e estado "sem dados suficientes" quando `has_sufficient_data` for false.
   - Resultados filtráveis e paginados.
   - Revisões: listar, aprovar e rejeitar.
3. Estados de carregando, erro e vazio em todas as telas.
4. Atualize `docs/PROGRESSO.md`.

NÃO FAÇA
NENHUM dado de exemplo, número fixo ou resultado inventado no código. Sem `any`. Sem dependências novas sem perguntar. Sem alterar o backend.

CRITÉRIOS DE ACEITE
- `npx tsc --noEmit`, `npm run lint` e `npm run build` passam; cole a saída.
- Com o banco vazio, o painel mostra um estado vazio explícito, sem números.
- Depois de rodar o marco da Fase 7A, o painel mostra exatamente as linhas gravadas (compare com `GET .../results`).
- `grep -rn "any" frontend/src` não encontra tipos `any` novos, e não há números de resultado fixos no código.

ENTREGA
Cole o resultado real de cada comando. Responda com: arquivos, resultados e dúvidas. Depois PARE.
```

---

## Prompts de apoio

### Revisão de uma parte (use depois de cada parte)

```
Revise o trabalho da Fase [X] (branch ou commit: [indique]). Não altere código.
Compare o diff com os critérios de aceite da Fase [X] em `docs/PLANO-BACKEND.md` e com as regras de `AGENTS.md`. Responda com:
1) Critérios atendidos, cada um com a evidência (arquivo, teste ou comando).
2) Critérios não atendidos ou sem teste.
3) Riscos de segurança: segredos, origem fora de PORTAL_URL, marcadores visíveis ao motor, chaves em log.
4) Trechos fora do escopo da fase.
5) Divergências entre o código e o plano, e se o plano ou o código deve mudar.
```

### Retomada (quando uma tarefa for interrompida)

```
Retome a Fase [X]. Leia `AGENTS.md`, `docs/PLANO-BACKEND.md`, `docs/PROGRESSO.md` e rode `git status` e `git log --oneline -10`. Diga o que já foi feito, o que falta para cumprir os critérios da Fase [X] e o que está quebrado. Só depois continue, apenas na Fase [X], e PARE ao terminar.
```
