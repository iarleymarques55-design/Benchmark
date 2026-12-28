# Plano da API do backend: Benchmark de testes que se consertam sozinhos

> Repositório sugerido: `benchmark-self-healing-tests`
> Status: **plano**. Nada aqui foi implementado ou testado ainda.
> **Regra principal: reaproveitar a base do Ditto ao máximo (seção 2) e usar todas as skills em toda tarefa (seção 3).**
> A interface entre a API e o motor de reparo (seção 9) é uma suposição. Confirme quando extrair o motor do Ditto.

---

## 1. Resumo em duas frases

A API cria e roda benchmarks que comparam o **Playwright comum** com o **motor de reparo** em páginas cujo layout muda de forma controlada. Ela guarda cada resultado no banco e só entrega números que foram de fato medidos. O projeto **não começa do zero**: ele é montado em cima do código do Ditto.

---

## 2. Regra principal: reaproveitar o Ditto ao máximo

O Ditto (cerca de 35 mil linhas, backend FastAPI + PostgreSQL, 34 arquivos de teste) é a **base** deste projeto. O laudo de 26/11/2026 diz que 619 de 621 testes passam, mas você ainda não rodou o código, então trate isso como promessa, não como fato.

**A regra, para você e para qualquer agente de IA:**

1. Antes de criar qualquer arquivo novo, procure no Ditto se já existe algo parecido.
2. Se existir, **copie e adapte o mínimo possível**. Leve junto os testes daquele módulo.
3. Só escreva do zero quando (a) não existe no Ditto ou (b) o código do Ditto bloqueia o benchmark.
4. Todo código novo precisa de um motivo escrito em uma linha: "não existe no Ditto" ou "o do Ditto não serve porque ...".

**Exemplo do dia a dia:** é como reformar uma casa que já tem fundação e encanamento. Você troca o que está estragado, não derruba tudo para construir de novo.

### 2.1 O que reaproveitar

| Peça do Ditto | Uso no benchmark | Como reaproveitar | Atenção |
|---|---|---|---|
| `backend/app/services/engine/` (matcher, locator, snapshot, postcondition, safety, executor) | Motor de reparo com as 4 camadas | Copiar a pasta inteira. Trocar só o que depender do painel ou do banco antigo | `executor.py` tem o problema A1 (lentidão em sites com conexão aberta). Corrigir ao extrair |
| `tests/fixtures/portal.py` | Portal falso e base do gerador de variações | Usar como base do serviço `portal`. Acrescentar o atributo `data-truth` nos alvos | Manter a lógica que muda o layout |
| `services/sanitizer.py` | Limpar a página antes de mandar para a IA | Copiar | |
| `llm_client.py` | Chamada ao provedor de IA (camada 3) | Copiar. Escolher o provedor por variável de ambiente | O limite do Groq (M2) deve ser tratado como erro normal, sem travar o benchmark |
| `ai_explorer.py` (897 linhas, acoplado ao painel) | Camada 3 (IA) | Extrair só a parte que escolhe o elemento. Deixar o resto de fora | Problema A2 (pedido de IA preso na fila): definir tempo máximo |
| `worker_pool.py` e `batch.py` | Worker e execução em lote | **Tentar usar primeiro.** Só criar uma fila nova no PostgreSQL se não servirem | |
| Backend FastAPI + PostgreSQL (estrutura, configuração, modelos) | Esqueleto da API | Partir da estrutura que existe. Adicionar as tabelas novas com Alembic | Conferir antes se o Ditto já tem Docker, Alembic e as mesmas bibliotecas |
| Testes pytest (34 arquivos) | Testes do motor | Levar os testes de cada módulo copiado, junto com o módulo | Teste que falha depois da cópia costuma indicar uma dependência esquecida |
| Painel React 19 + Vite + Tailwind (JavaScript) | Painel do benchmark | Reaproveitar componentes e estrutura. Aplicar a identidade visual nova | Arquivos novos em TypeScript. Converter os antigos só quando precisar mexer neles |
| `extension/recorder.js` e `runner.js` | Fora da primeira versão | Não copiar agora. Continuam guardados no repositório do Ditto | Pode virar ideia futura |

### 2.2 O que NÃO levar para o repositório novo

- A pasta `.git` (o histórico contém a senha do banco).
- `.vscode/settings.json` (problema C1: senha do banco local enviada ao GitHub).
- Qualquer arquivo `.env`.
- O `.github/workflows/ci.yml` sem antes conferir a linha 38, que tem uma senha.
- Telas e rotas do Ditto que não servem ao benchmark.

Se a senha do Ditto ainda estiver em uso em algum lugar, troque.

### 2.3 Passo 0: inventário antes de construir

Antes do passo 1 da ordem de construção (seção 12):

1. Crie o repositório novo e copie **só** as pastas da tabela acima, sem histórico.
2. Rode os testes dos módulos copiados com `pytest` e anote quantos passam e quantos falham. Esse é o primeiro número real do projeto.
3. Liste tudo que o motor pede de fora (banco, configurações, outros serviços).
4. Crie o arquivo `REUSO-DITTO.md` com três listas: **veio do Ditto sem mudar**, **veio do Ditto e foi adaptado** e **escrito do zero (com o motivo)**.

O `REUSO-DITTO.md` também ajuda na parte de portfólio: mostra para o recrutador o que foi herdado e o que é novo, sem esconder nada.

---

## 3. Regra de trabalho: usar todas as skills

Em **toda tarefa**, o agente (GitHub Copilot ou Antigravity) deve:

1. **Listar as pastas de skills**: `.agents/skills/` (Antigravity) e `.github/skills/` (Copilot). Mantenha as mesmas skills nas duas.
2. **Ler o `SKILL.md` de cada skill** e aplicar todas as que combinam com a tarefa.
3. **Dizer na resposta** quais skills usou e quais ignorou, com o motivo.
4. Se nenhuma skill cobre a tarefa, dizer isso, em vez de fingir que usou uma.

| Skill | Quando usar |
|---|---|
| `typescript-dev` | Arquivos novos do painel (`web/`) |
| `docker-helper` | `Dockerfile` e `docker-compose.yml` |
| `postgresql-database-architect` (se estiver instalada) | Antes de criar ou mudar tabelas e migrations |
| Skills de front-end (se estiverem instaladas) | Painel e landing page, sempre seguindo a identidade visual da imagem de referência |

> `typescript-dev` e `docker-helper` só tiveram o formato validado. Ainda não foram testadas dentro do Copilot.

**Se houver conflito:** a skill ensina **como** escrever. O Ditto define **o que** escrever. Se uma skill sugerir criar do zero algo que já existe no Ditto, reaproveite e adapte, usando a skill só para o estilo e as boas práticas.

### Instrução fixa para o agente

Cole no arquivo de instruções do seu agente (por exemplo, `.github/copilot-instructions.md` no Copilot; confirme onde o Antigravity lê as instruções do projeto):

```text
Este projeto é construído em cima do código do Ditto. Regras em toda tarefa:
1. Antes de criar qualquer arquivo, procure no Ditto algo equivalente.
   Se existir, copie e adapte o mínimo. Leve os testes junto.
2. Só escreva do zero se não existir no Ditto ou se bloquear o benchmark.
   Anote o motivo em REUSO-DITTO.md.
3. Nunca copie .git, .vscode/settings.json, arquivos .env nem senhas.
4. Liste as skills em .agents/skills/ e .github/skills/, leia cada SKILL.md
   e aplique todas as que combinam com a tarefa. Diga quais usou e quais ignorou.
5. Skill diz como escrever; o Ditto diz o que escrever.
6. Nunca invente nem estime números do benchmark.
```

---

## 4. Tecnologias

> **Antes de adotar qualquer item desta lista, confira o que o Ditto já usa** (arquivo de dependências). Se o Ditto já tem uma tecnologia que faz o mesmo trabalho, mantenha a do Ditto. O que está abaixo é o alvo para o que for novo.

### Backend

| Peça | Tecnologia | Por que |
|---|---|---|
| Linguagem | Python 3.12 ou superior | O motor do Ditto já é Python |
| API | **FastAPI** + **Uvicorn** | Gera a documentação (`/docs`) sozinho e valida os dados de entrada |
| Validação e configuração | **Pydantic v2** + `pydantic-settings` | Lê as variáveis de ambiente e recusa configuração errada logo no início |
| Banco de dados | **PostgreSQL** | Já usado no Ditto, bom para consultas de resumo |
| Acesso ao banco | **SQLAlchemy 2.x** + **psycopg 3** | Padrão do ecossistema Python |
| Migrations | **Alembic** | Histórico de mudanças do banco versionado no Git |
| Execução dos testes | **Playwright para Python** | É o "Playwright comum" que será comparado |
| Fila de tarefas | Primeiro `worker_pool.py` e `batch.py` do Ditto. Se não servirem, **PostgreSQL** (`SELECT ... FOR UPDATE SKIP LOCKED`) | Reaproveita o que existe e evita Redis só para uma fila pequena |
| Testes | **pytest** + **httpx** | Já usados no Ditto (pytest) |
| Qualidade de código | **Ruff** | Formata e aponta erros comuns |

### Painel (consome a API)

| Peça | Tecnologia |
|---|---|
| Interface | **React** + **Vite** |
| Linguagem | **TypeScript** |
| Estilo | **Tailwind CSS** |
| Tipos da API | `openapi-typescript`, gerado a partir do `/openapi.json` |

### Infraestrutura

| Peça | Tecnologia |
|---|---|
| Containers | **Docker** + **Docker Compose** (`docker compose up --build`) |
| Imagem do worker | Imagem oficial do Playwright para Python (já vem com os navegadores) |
| IA (camada 3, opcional) | Provedor escolhido por variável de ambiente, **desligada por padrão** |

> **Versões:** use a versão estável de cada ferramenta no dia em que criar o projeto e deixe o número travado (`uv.lock`, `requirements.txt` com versões ou `package-lock.json`). Não copie versões de tutoriais antigos.

### Serviços no `docker-compose.yml`

| Serviço | O que faz |
|---|---|
| `db` | PostgreSQL |
| `api` | FastAPI |
| `worker` | Roda os benchmarks (Playwright + motor) |
| `portal` | Portal falso que muda de layout |
| `web` | Painel em React |

---

## 5. Regras que guiam o desenho

1. **O benchmark é a unidade central.** Rodar um teste solto é só um benchmark com um caso.
2. **Número só vem de resultado gravado.** Nenhum endpoint calcula, estima ou arredonda "para melhor". Sem resultados, a resposta diz que não há dados.
3. **Todo resultado é reproduzível.** Guardamos a semente (seed), a versão do motor e a do Playwright.
4. **Segredos só em variáveis de ambiente.** O repositório tem um `.env.example` com valores falsos. A senha do Ditto que foi parar no GitHub não pode se repetir.
5. **A API nunca devolve chaves.** Nem nas configurações, nem nos logs, nem nas mensagens de erro.

---

## 6. Como saber se passou "no elemento errado"

Este é o ponto mais importante do projeto.

O portal falso marca cada elemento-alvo com um atributo escondido, por exemplo `data-truth="botao-enviar"`. O motor **não** usa esse atributo para procurar. Depois de cada passo, o verificador compara o elemento em que o teste agiu com o que deveria ser.

| Desfecho | Significado |
|---|---|
| `passou_certo` | Agiu no elemento certo |
| `falhou` | Não achou nada ou deu erro |
| `passou_errado` | O teste ficou verde, mas agiu em outro elemento. **É o pior caso e deve ser publicado.** |

**Exemplo do dia a dia:** é como pegar uma chave que abre a porta do vizinho. A porta abriu (o teste "passou"), mas era a porta errada. Sem o atributo escondido, esse caso fica invisível.

---

## 7. Tabelas (PostgreSQL)

| Tabela | Campos principais |
|---|---|
| `test_cases` | id, nome, descrição, cenário (qual página do portal), passos (JSON) |
| `benchmarks` | id, nome, status, seed, variações_por_caso, versão_motor, versão_playwright, config (JSON), iniciado_em, terminado_em |
| `benchmark_results` | id, benchmark_id, test_case_id, tipo_variação, seed_variação, **modo**, **desfecho**, camada_usada, duração_ms, elemento_esperado, elemento_real, erro |
| `repair_attempts` | id, result_id, camada (1 a 4), seletor_candidato, pontuação, deu_certo, duração_ms |
| `repair_reviews` | id, attempt_id, status, nota, revisado_em |

Valores fixos:

| Campo | Valores possíveis |
|---|---|
| `benchmarks.status` | `na_fila`, `rodando`, `concluido`, `falhou`, `cancelado` |
| `benchmark_results.modo` | `baseline` (Playwright comum), `reparo` (com o motor) |
| `benchmark_results.desfecho` | `passou_certo`, `falhou`, `passou_errado` |
| `benchmark_results.camada_usada` | 1 a 4, ou vazio se nenhuma resolveu |
| `repair_reviews.status` | `pendente`, `aprovado`, `rejeitado` |

Cada caso e cada variação roda **duas vezes**, uma em `baseline` e outra em `reparo`. É isso que torna a comparação justa.

---

## 8. Endpoints

Prefixo: `/api/v1`. Total: 19 endpoints.

### Painel

| Método e rota | Para quê |
|---|---|
| `GET /health` | Saber se a API e o banco estão de pé |
| `GET /dashboard/summary` | Contagens do último benchmark concluído e total de reparos pendentes |

### Casos de teste

| Método e rota | Para quê |
|---|---|
| `GET /test-cases` | Listar casos |
| `POST /test-cases` | Criar caso |
| `GET /test-cases/{id}` | Ver um caso |

### Benchmark

| Método e rota | Para quê |
|---|---|
| `POST /benchmarks` | Criar e enfileirar (recebe casos, tipos de variação, quantidade e seed) |
| `GET /benchmarks` | Listar, com status |
| `GET /benchmarks/{id}` | Detalhe e progresso (ex.: 40 de 120 resultados) |
| `POST /benchmarks/{id}/cancel` | Cancelar a execução |
| `GET /benchmarks/{id}/results` | Resultados linha a linha, com filtros por modo, desfecho e camada |
| `GET /benchmarks/{id}/summary` | Contagem dos 3 desfechos por modo e a camada que resolveu |
| `GET /benchmarks/{id}/export?format=csv\|json` | Dados brutos, para qualquer pessoa conferir |
| `GET /variations` | Catálogo dos tipos de mudança de layout disponíveis |

### Reparos sugeridos

| Método e rota | Para quê |
|---|---|
| `GET /repairs?status=pendente` | Fila de sugestões da camada 4 (pessoa) |
| `GET /repairs/{id}` | Detalhe: seletor antigo, candidato, pontuação e trecho da página |
| `POST /repairs/{id}/approve` | Aprovar |
| `POST /repairs/{id}/reject` | Rejeitar, com nota |

### Configurações

| Método e rota | Para quê |
|---|---|
| `GET /settings` | Mostra se a IA está ligada. **Nunca devolve chaves** |
| `PATCH /settings` | Liga ou desliga a camada de IA |

### Padrões da API

- O `/summary` sempre devolve o **total ao lado das contagens**. Sem resultados, devolve `{"total": 0}` e o painel mostra "sem dados ainda", nunca um zero que pareça resultado.
- Listas grandes usam paginação (`limit` e `offset`).
- Erros seguem um formato único: `{"erro": "codigo_curto", "mensagem": "explicação em português"}`.
- Códigos HTTP: `201` ao criar, `404` quando não existe, `409` ao tentar aprovar algo já revisado, `422` para dados inválidos.

---

## 9. Como uma execução funciona

1. `POST /benchmarks` grava o benchmark como `na_fila` e responde na hora.
2. O **worker** pega o benchmark da fila. Para cada caso e variação, gera o layout a partir da seed.
3. Roda o Playwright puro (`baseline`) e depois o motor (`reparo`), e grava um `benchmark_result` para cada.
4. O **verificador** compara o elemento esperado com o real e define o desfecho.
5. Se o motor chegou à camada 4, cria o item em `repair_reviews` como `pendente`.
6. Ao terminar, o status vira `concluido`.
7. O painel consulta `GET /benchmarks/{id}` a cada poucos segundos. Atualização em tempo real fica para depois.

**Interface esperada do motor (suposição):** recebe a página, o seletor salvo e o passo, e devolve `{camada, seletor, elemento_alvo, tentativas[]}`.

---

## 10. Variáveis de ambiente (`.env.example`)

Todos os valores abaixo são **falsos**. Nunca coloque valores reais neste arquivo.

```env
DATABASE_URL=postgresql+psycopg://usuario:troque-esta-senha@db:5432/benchmark
PORTAL_URL=http://portal:8001
API_CORS_ORIGINS=http://localhost:5173
AI_ENABLED=false
AI_PROVIDER=
AI_API_KEY=
WORKER_CONCURRENCY=2
```

O `.env` verdadeiro fica no `.gitignore`.

---

## 11. Estrutura de pastas

```
backend/
  app/
    main.py
    config.py            # lê as variáveis de ambiente
    db.py
    models/              # tabelas (SQLAlchemy)
    schemas/             # formatos de entrada e saída (Pydantic)
    routers/             # dashboard, test_cases, benchmarks, repairs, settings
    services/
      engine/            # motor do Ditto (copiado e adaptado)
      sanitizer.py       # do Ditto
      llm_client.py      # do Ditto (camada de IA)
      variations/        # gerador de mudanças de layout (usa seed)
      verifier.py        # decide os 3 desfechos
      runner.py          # orquestra uma execução
    worker.py            # base: worker_pool.py e batch.py do Ditto
  alembic/
  tests/
  .env.example
  Dockerfile
portal/                  # portal falso (base: tests/fixtures/portal.py do Ditto)
web/                     # painel React do Ditto, adaptado
REUSO-DITTO.md           # o que veio do Ditto, o que mudou e o que é novo
docker-compose.yml
```

---

## 12. Ordem de construção

**Passo 0 (antes de tudo):** inventário e extração do Ditto, como descrito na seção 2.3.

1. **Esqueleto:** partir do backend FastAPI do Ditto. Conexão com o banco, Alembic, `/health` e Docker Compose subindo tudo.
2. **Tabelas e migrations**, mais os endpoints de `test-cases`.
3. **Verificador**, com testes que provam os 3 desfechos. Se ele errar, o benchmark inteiro perde o valor.
4. **Gerador de variações** com seed, partindo do `portal.py` do Ditto, mais um teste que prova que a mesma seed gera o mesmo layout.
5. **Runner e worker** com o motor extraído (usando `worker_pool.py` e `batch.py` antes de criar algo novo), rodando **um único caso** de ponta a ponta.
6. **Endpoints de benchmark** (`summary`, `results`, `export`).
7. **Reparos sugeridos** (aprovar e rejeitar) e, por último, `settings` e a camada de IA.

Do passo 1 ao 5 você já tem o suficiente para gerar o **primeiro número real**.

---

## 13. Testes mínimos

| O que testar | Como |
|---|---|
| Verificador | Casos montados à mão para cada um dos 3 desfechos |
| Reprodutibilidade | Mesma seed gera o mesmo layout e o mesmo resultado |
| API | `pytest` + `httpx` contra um banco de teste |
| Resumo sem dados | `/summary` devolve `total: 0`, nunca um número inventado |
| Segredos | `/settings` e logs nunca contêm a chave de IA |

---

## 14. Riscos conhecidos

| Risco | O que fazer |
|---|---|
| Não rodei o código do Ditto; o motor pode depender de coisas que não vi | Passo 5 da ordem de construção mostra isso cedo, com um único caso |
| Problemas do laudo (A1 lentidão em sites com conexão aberta, A2 pedido de IA preso na fila) afetam o `executor.py` e o `ai_explorer.py` | Definir tempo máximo por passo e por chamada de IA desde o começo |
| Limite de uso do provedor de IA (M2, Groq) | Camada 3 é opcional; o benchmark principal roda sem ela |
| Senha vazada no histórico do Git do Ditto | Usar repositório novo, sem o histórico antigo (seção 2.2) |
| Reaproveitar demais e carregar problemas do Ditto (A1, A2, M2) | Corrigir cada um ao extrair o módulo e anotar no `REUSO-DITTO.md` |
| O agente ignorar o Ditto e reescrever tudo | Instrução fixa da seção 3 e revisão do `REUSO-DITTO.md` a cada etapa |
| Resultados ruins | Publicar mesmo assim. O projeto só tem credibilidade se mostrar os erros também |

---

## 15. Próximos passos

1. Copiar as skills para `.agents/skills/` e colar a instrução fixa da seção 3 no arquivo de instruções do agente.
2. Fazer o passo 0: repositório novo, cópia dos módulos do Ditto, `pytest` neles e o `REUSO-DITTO.md`.
3. Extrair o motor para `services/engine/` e anotar tudo que ele pede de fora.
4. Escrever o verificador e seus testes antes de qualquer benchmark.