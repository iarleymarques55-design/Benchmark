# Benchmark

> Testes automatizados de interface que se consertam sozinhos quando o site muda, com um benchmark reproduzível que mede os acertos **e** os erros.

**Status:** em desenvolvimento

---

## Sumário

1. [O problema](#o-problema)
2. [Como funciona](#como-funciona)
3. [Arquitetura](#arquitetura)
4. [Stack](#stack)
5. [Estrutura de pastas](#estrutura-de-pastas)
6. [Como rodar com Docker](#como-rodar-com-docker)
7. [Como rodar sem Docker](#como-rodar-sem-docker)
8. [Variáveis de ambiente](#variáveis-de-ambiente)
9. [Benchmark](#benchmark)
10. [API](#api)
11. [Testes](#testes)
12. [Segurança](#segurança)
13. [Roadmap](#roadmap)
14. [Créditos e licença](#créditos-e-licença)

---

## O problema

Testes de interface guardam o "endereço" de cada elemento da página, por exemplo `#btn-pdf`. Quando o time muda o nome ou a posição do botão, o teste falha mesmo com o site funcionando. Alguém perde horas descobrindo que não era um defeito de verdade.

O Benchmark guarda também **o que o elemento é** (texto, papel, rótulo, vizinhos). Se o endereço falha, ele procura o elemento pela descrição, confere se o resultado esperado aconteceu e gera um relatório com a correção sugerida.

## Como funciona

Quando um seletor falha, o motor tenta em camadas, da mais barata para a mais cara:

| Camada | O que faz | Custo |
|---|---|---|
| 1. Seletor salvo | Tenta o endereço gravado | Nenhum |
| 2. Similaridade | Dá uma nota a cada elemento comparando texto, papel, rótulo e vizinhos | Nenhum |
| 3. IA (opcional) | Escolhe entre os elementos candidatos já filtrados | Chamada ao LLM |
| 4. Pessoa | Pede revisão quando nenhuma camada tem confiança | Tempo humano |

Depois de cada reparo, uma **pós-condição** confirma o resultado: clicar não basta, o efeito esperado precisa acontecer. Nada é alterado no seu código sozinho: o sistema só **sugere** o patch.

## Arquitetura

```mermaid
flowchart LR
    T[Testes Playwright] --> E[Motor de reparo]
    E --> API[FastAPI]
    API --> DB[(PostgreSQL)]
    UI[Painel React] --> API
    B[Benchmark] --> API
```

- **Motor de reparo:** biblioteca Python que roda junto dos testes.
- **API:** recebe execuções, reparos e resultados do benchmark.
- **Painel:** mostra execuções, reparos sugeridos e o gráfico do benchmark.

## Stack

| Camada | Tecnologia | Uso |
|---|---|---|
| Frontend | React (Vite) | Painel |
| | TypeScript | Tipagem do painel |
| | Tailwind CSS | Estilos |
| | JavaScript | Scripts e arquivos de configuração |
| Backend | Python 3.12+ | Linguagem principal |
| | FastAPI | API REST |
| | Uvicorn | Servidor ASGI |
| | SQLAlchemy, Alembic, psycopg | Acesso ao banco e migrações |
| Banco de dados | PostgreSQL 16 | Execuções, reparos, benchmark |
| Infraestrutura | Docker e Docker Compose | Ambiente reproduzível |
| Automação e testes | Playwright, pytest | Motor, benchmark e testes |

## Estrutura de pastas

> Estrutura proposta. Ajuste conforme o projeto evoluir.

```
benchmark-self-healing-tests/
├── backend/
│   ├── app/
│   │   ├── main.py          # entrada da API
│   │   ├── api/             # rotas
│   │   ├── core/            # configuração e segurança
│   │   ├── db/              # sessão e modelos
│   │   ├── engine/          # motor de reparo
│   │   └── services/
│   ├── alembic/             # migrações
│   ├── tests/
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── Dockerfile
├── benchmark/
│   ├── site/                # site de teste com variações de layout
│   ├── mutations.py         # lista de mudanças aplicadas
│   └── run.py               # executa e conta os resultados
├── docker-compose.yml
├── .env.example
└── README.md
```

## Como rodar com Docker

**Pré-requisito:** Docker com Docker Compose instalado.

```bash
git clone https://github.com/<seu-usuario>/benchmark-self-healing-tests.git
cd benchmark-self-healing-tests
cp .env.example .env        # edite os valores, principalmente as senhas
docker compose up --build
```

| Serviço | Endereço |
|---|---|
| Painel | http://localhost:5173 |
| API | http://localhost:8000 |
| Documentação da API | http://localhost:8000/docs |
| PostgreSQL | localhost:5432 |

Comandos úteis:

```bash
docker compose up --build -d       # sobe em segundo plano
docker compose logs -f backend     # acompanha os logs de um serviço
docker compose ps                  # mostra o estado dos serviços
docker compose down                # para tudo e mantém os dados
docker compose down -v             # CUIDADO: para tudo e APAGA o banco
```

## Como rodar sem Docker

Precisa de Python 3.12+, Node 22+ e um PostgreSQL rodando. Aponte `DATABASE_URL` para o seu banco local.

**Backend**

```bash
cd backend
python -m venv .venv
source .venv/bin/activate         # Windows: .venv\Scripts\activate
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

## Variáveis de ambiente

Copie `.env.example` para `.env`. **Nunca** envie o `.env` para o repositório.

| Variável | Descrição | Exemplo |
|---|---|---|
| `POSTGRES_USER` | Usuário do banco | `ditto` |
| `POSTGRES_PASSWORD` | Senha do banco (use uma forte) | |
| `POSTGRES_DB` | Nome do banco | `ditto_heal` |
| `DATABASE_URL` | Conexão do backend. Dentro do Docker o host é `db` | `postgresql+psycopg://ditto:SENHA@db:5432/ditto_heal` |
| `SECRET_KEY` | Chave de assinatura da API | gere uma aleatória |
| `LLM_API_KEY` | Chave do provedor de IA (camada 3, opcional) | |
| `VITE_API_URL` | Endereço da API visto pelo navegador | `http://localhost:8000` |

## Benchmark

Mede quantas vezes um teste comum e o motor de reparo completam a mesma tarefa quando o site muda.

**Metodologia**

1. Um site de teste ganha variações de layout, com mudanças comuns em sites reais: trocar o `id` de um elemento, mudar o texto de um botão, mover o elemento, envolvê-lo em outro container, remover um rótulo, adicionar um elemento parecido.
2. A lista de mudanças é definida **antes** de rodar e fica publicada em `benchmark/mutations.py`.
3. O mesmo teste roda com Playwright comum e com o motor de reparo. Cada variação roda mais de uma vez, porque a camada de IA varia.
4. Cada execução cai em um de três resultados:
   - **Passou no elemento certo**
   - **Falhou** (falha honesta)
   - **Passou no elemento errado** (o pior caso: esconde um defeito)

**Como rodar** *(comando previsto)*

```bash
python -m benchmark.run --variations 100 --runs 3
```

**Resultados**

> Preencher somente depois de rodar. Não publique números estimados.

| | Passou (certo) | Falhou | Passou (errado) |
|---|---|---|---|
| Playwright comum | `[a preencher]` | `[a preencher]` | `[a preencher]` |
| Com o motor de reparo | `[a preencher]` | `[a preencher]` | `[a preencher]` |

Limitação conhecida: o site de teste é do próprio autor. Por isso a lista de mudanças e o código são públicos, para qualquer pessoa reproduzir.

## API

> Endpoints previstos. A documentação interativa fica em `/docs`.

| Método | Rota | Descrição |
|---|---|---|
| GET | `/health` | Verifica se a API está de pé |
| POST | `/runs` | Registra uma execução de testes |
| GET | `/runs/{id}` | Detalhes de uma execução |
| GET | `/heals` | Lista os reparos sugeridos |
| GET | `/benchmarks/latest` | Resultado do último benchmark |

## Testes

```bash
# backend
docker compose exec backend pytest

# frontend
cd frontend
npx tsc --noEmit        # tipos
npm run lint            # estilo e erros comuns
npm run build           # build de produção
```

## Segurança

- O `.env` e qualquer arquivo com senha ficam **fora do Git**. Isso inclui arquivos de editor, como `.vscode/settings.json`.
- Antes de publicar o repositório, rode uma varredura de segredos no histórico inteiro (por exemplo com `gitleaks`).
- O PostgreSQL deve escutar só em `127.0.0.1` no seu computador, nunca em toda a rede.
- Tudo que sai para o LLM passa por uma limpeza que remove senhas, tokens e dados pessoais.
- Rode o benchmark e as demos **apenas em sites seus**.

## Roadmap

- [ ] Extrair o motor de reparo do projeto anterior
- [ ] Guardar as impressões digitais em PostgreSQL
- [ ] API com rotas de execuções e reparos
- [ ] Painel com lista de reparos e patch sugerido
- [ ] Site de teste com variações de layout
- [ ] Benchmark com resultado em três categorias
- [ ] Gráfico do benchmark no painel
- [ ] GIF de demonstração no topo deste README
- [ ] Publicar resultados e a metodologia

## Créditos e licença

O motor de reparo é adaptado de um projeto anterior do autor, o **Ditto**.

**Autor:** `[seu nome]` · `[LinkedIn]` · `[GitHub]`

**Licença:** `[definir, por exemplo MIT]`
