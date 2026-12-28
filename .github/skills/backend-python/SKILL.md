---
name: backend-python
description: Use ao criar, alterar ou revisar código de backend em Python (APIs, endpoints, models, regras de negócio, acesso a banco PostgreSQL). Segue arquitetura em camadas (controller/service/repository) com FastAPI e documentação Swagger completa.
---

# Backend Python — padrão do projeto

Siga estas regras sempre que escrever ou modificar código de backend. Se o projeto já tiver um padrão diferente em algo específico, siga o padrão existente e avise.

## Stack

- **Linguagem:** Python 3 (use type hints em tudo).
- **Framework:** FastAPI. Se o projeto já usar outro framework, mantenha-o e aplique as mesmas camadas.
- **Banco:** PostgreSQL.
- **ORM:** SQLAlchemy 2.x (estilo `select()` / `Mapped[]`), com migrações via **Alembic**.
- **Validação/serialização:** Pydantic v2.
- **Configuração:** `pydantic-settings`, lendo variáveis de ambiente / `.env`. Nunca deixe senha, URL de banco ou chave no código.

Não fixe versões antigas por hábito: use as versões estáveis atuais, ou as que já estão no `requirements.txt` / `pyproject.toml` do projeto.

## Arquitetura em camadas

Cada camada só conversa com a camada imediatamente abaixo.

```
Controller (router)  →  Service  →  Repository  →  Banco
     ↑ schemas (Pydantic)            ↑ models (SQLAlchemy)
```

### Estrutura de pastas

```
app/
├── main.py              # cria o FastAPI, registra routers, metadados do Swagger
├── core/
│   ├── config.py        # Settings (pydantic-settings)
│   ├── database.py      # engine, SessionLocal, get_db
│   └── exceptions.py    # exceções de domínio + handlers
├── models/              # SQLAlchemy (tabelas)
├── schemas/             # Pydantic (entrada/saída da API)
├── repositories/        # acesso a dados
├── services/            # regras de negócio
└── controllers/         # routers do FastAPI (endpoints)
alembic/
tests/
```

Um arquivo por recurso em cada pasta (ex.: `models/user.py`, `schemas/user.py`, `repositories/user_repository.py`, `services/user_service.py`, `controllers/user_controller.py`).

### Responsabilidades

**Controller (`controllers/`)**
- Só recebe a requisição, chama o service e devolve a resposta.
- Zero regra de negócio, zero query SQL.
- Recebe dependências por `Depends()` (sessão, service, usuário autenticado).
- Converte exceções de domínio em HTTP somente via handlers globais — não espalhe `HTTPException` com lógica.

**Service (`services/`)**
- Toda regra de negócio fica aqui: validações de domínio, verificações de permissão, orquestração entre repositórios.
- Não importa nada do FastAPI (`Request`, `HTTPException`, etc.). Lança exceções de domínio (`NotFoundError`, `ConflictError`, `BusinessRuleError`).
- Controla a transação (commit/rollback) quando a operação envolve mais de um repositório.

**Repository (`repositories/`)**
- Único lugar com queries ao banco.
- Métodos pequenos e com nome claro: `get_by_id`, `get_by_email`, `list`, `create`, `update`, `delete`.
- Retorna models, não schemas. Não decide regra de negócio.

**Models (`models/`)** — tabelas SQLAlchemy. Toda tabela tem `id`, `created_at` e `updated_at`.

**Schemas (`schemas/`)** — separe por uso: `UserCreate`, `UserUpdate`, `UserResponse`. Nunca exponha o model direto na resposta, e nunca devolva campos sensíveis (senha, hash, tokens).

## Documentação da API (Swagger) — obrigatório

Todo endpoint precisa sair documentado no `/docs`. Antes de terminar qualquer tarefa, confira:

1. **App:** `FastAPI(title=..., description=..., version=...)` preenchidos em `main.py`.
2. **Tags:** cada router tem `tags=["Nome do recurso"]` e o app declara `openapi_tags` com descrição de cada tag.
3. **Endpoint:** todo decorator tem `summary`, `description` (ou docstring), `response_model` e `status_code` corretos (201 para criação, 204 para delete sem corpo).
4. **Erros:** declare as respostas de erro possíveis em `responses=` (ex.: 400, 401, 404, 409, 422) com um schema de erro padrão.
5. **Schemas:** todo campo tem `Field(description=...)` e o schema tem exemplo (`model_config = {"json_schema_extra": {"examples": [...]}}`).
6. **Parâmetros:** `Path`, `Query` e `Body` com `description`.

Exemplo de endpoint no padrão:

```python
@router.post(
    "/",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Criar usuário",
    description="Cadastra um novo usuário. O e-mail deve ser único.",
    responses={409: {"model": ErrorResponse, "description": "E-mail já cadastrado"}},
)
def create_user(
    payload: UserCreate,
    service: UserService = Depends(get_user_service),
) -> UserResponse:
    return service.create(payload)
```

## Erros

- Formato único de erro em toda a API: `{"detail": "mensagem", "code": "CODIGO_DO_ERRO"}` (schema `ErrorResponse`).
- Exceções de domínio em `core/exceptions.py`, mapeadas para HTTP com `app.add_exception_handler`:
  - `NotFoundError` → 404
  - `ConflictError` → 409
  - `BusinessRuleError` → 400
  - `PermissionDeniedError` → 403
- Nunca devolva stack trace ou mensagem do banco para o cliente; registre no log.

## Banco de dados

- Toda mudança de schema gera migração Alembic (`alembic revision --autogenerate -m "descricao"`). Revise a migração gerada antes de aplicar.
- Use índices em colunas de busca/filtro e `unique=True` onde a regra exigir.
- Listagens sempre paginadas (`limit`/`offset` ou cursor), com limite máximo.
- Evite N+1: use `selectinload`/`joinedload` quando for carregar relações.

## Estilo de código

- Nomes em inglês no código (variáveis, funções, classes, tabelas); textos do Swagger e mensagens de erro podem ser em português.
- Funções pequenas, uma responsabilidade cada.
- Formatação e lint com `ruff`.
- Logs com o módulo `logging`, nunca `print`.

## Bateria de segurança — obrigatória após QUALQUER alteração no backend

Sempre que você alterar qualquer arquivo do backend (código, dependências, migrações, configuração), execute este ciclo **antes de dar a tarefa por concluída**. Não pule etapas e não pergunte se deve rodar: rode.

### 1. Ferramentas automáticas

Instale as que faltarem como dependências de desenvolvimento e rode todas:

```bash
pip install bandit pip-audit ruff pytest
bandit -r app -ll                 # vulnerabilidades no código (SQL injection, eval, senhas fixas...)
pip-audit                         # dependências com CVE conhecida
ruff check app --select S         # regras de segurança (flake8-bandit)
pytest                            # todos os testes, incluindo os de segurança
```

Se o projeto tiver `semgrep` disponível, rode também `semgrep --config auto app`.

### 2. Testes de segurança em `tests/security/`

Mantenha e amplie uma suíte de testes de segurança. Para cada endpoint novo ou alterado, garanta que existam testes para:

- **Autenticação:** rota protegida sem token → 401; token inválido ou expirado → 401.
- **Autorização / acesso a recurso de outro usuário (BOLA/IDOR):** usuário A tentando ler, editar ou apagar recurso do usuário B → 403 ou 404.
- **Permissão por papel:** usuário comum chamando rota de admin → 403.
- **Injeção:** enviar payloads como `' OR 1=1 --`, `'; DROP TABLE users; --` em parâmetros, query e body → nada de erro 500, nada de dado vazado.
- **Mass assignment:** enviar campos que o usuário não deve controlar (`is_admin`, `role`, `id`, `owner_id`) → ignorados ou recusados.
- **Validação de entrada:** campos faltando, tipos errados, strings gigantes, números negativos → 422, nunca 500.
- **Vazamento de dados:** respostas nunca contêm senha, hash, tokens ou mensagens internas do banco/stack trace.
- **Paginação:** pedir `limit` acima do máximo → limitado ou recusado.

### 3. Revisão manual do que mudou

Leia o diff da alteração e confira:

- Toda query usa o ORM ou parâmetros ligados — nunca f-string/concatenação em SQL.
- Toda rota que precisa de login tem a dependência de autenticação.
- Todo acesso a recurso filtra pelo dono (`owner_id == current_user.id`) ou checa permissão no service.
- Senhas com hash forte (bcrypt/argon2), nunca texto puro ou MD5/SHA1.
- Segredos só via variáveis de ambiente; nada em código, log ou commit.
- CORS restrito às origens necessárias (nada de `allow_origins=["*"]` com credenciais).
- Uploads validam tipo e tamanho; nenhum caminho de arquivo montado com entrada do usuário.
- Endpoints sensíveis (login, cadastro, reset de senha) têm limite de tentativas.
- `debug` desligado em produção e `/docs` protegido se a API não for pública.

### 4. Corrigir e repetir

- Corrija **todos** os problemas encontrados, começando pelos mais graves (alta → média → baixa).
- Para cada vulnerabilidade corrigida, adicione um teste em `tests/security/` que falharia antes da correção.
- Dependência vulnerável: atualize para a versão corrigida e rode os testes de novo.
- Rode a bateria inteira de novo. Repita até ficar sem falhas de severidade alta ou média.
- Se algo não puder ser corrigido sem decisão do usuário (ex.: quebra de contrato da API), pare e explique.

### 5. Relatório

Ao final, informe em poucas linhas: o que foi testado, o que foi encontrado, o que foi corrigido e o que ficou pendente (com o motivo).

## Ao terminar uma tarefa

Verifique e informe:
- [ ] A bateria de segurança foi executada e não restaram falhas altas ou médias.
- [ ] A lógica está na camada certa (nada de regra no controller, nada de query no service).
- [ ] O endpoint aparece completo no `/docs` (summary, description, exemplos, erros).
- [ ] Houve mudança no banco? Então existe migração Alembic.
- [ ] Nenhum segredo no código e nenhum campo sensível na resposta.
