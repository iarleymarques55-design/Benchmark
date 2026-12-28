---
name: "testing-strategy-fullstack"
description: "Planejar e escrever testes para FastAPI + PostgreSQL (pytest) e React + Vite (Vitest, Testing Library, Playwright). Use ao pedir 'como testar', 'plano de testes', 'escrever testes' ou avaliar cobertura."
---

# Estratégia de testes — FastAPI + PostgreSQL + React/Vite

Equilibre cobertura, velocidade e manutenção. Responda sempre em português. Antes de propor, leia o que já existe (`tests/`, `conftest.py`, `vitest.config`, `package.json`) e siga os padrões do projeto.

## Pirâmide

```
          /  E2E  \          Poucos — Playwright nos fluxos críticos
        / Integração \       Alguns — API + Postgres real; componentes + MSW
      /   Unitários    \     Muitos — services, utils, hooks
```

## Backend (pytest)

**Ferramentas:** `pytest`, `pytest-asyncio` (ou `anyio`), `httpx`, `pytest-cov`, `polyfactory` ou `factory_boy`.

**Cliente de teste assíncrono**
```python
from httpx import AsyncClient, ASGITransport
from app.main import app

@pytest.fixture
async def client():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as c:
        yield c
```

**Banco de dados**
- Usar PostgreSQL real (banco de teste separado ou `testcontainers`), não SQLite — tipos, constraints e JSONB se comportam diferente
- Aplicar migrations do Alembic uma vez por sessão de testes
- Cada teste dentro de uma transação com rollback ao final
- Substituir a sessão com `app.dependency_overrides[get_db] = ...`

**Autenticação**
- Em testes, reduzir o custo do bcrypt (`rounds=4`) via configuração para não deixar a suíte lenta
- Fixture que cria usuário e devolve headers com token válido
- Testar: senha errada, token expirado, token adulterado, acesso a recurso de outro usuário (401 vs 403)

**O que cobrir por endpoint**
- Caminho feliz e status code correto
- Validação Pydantic (422) com payloads inválidos
- Not found (404), conflito/duplicidade (409)
- Permissões
- Efeito no banco (o registro foi realmente criado/alterado?)

## Frontend (Vitest + Testing Library)

**Ferramentas:** `vitest`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, `jsdom`, `msw`.

**Atenção à versão:** com Vite 4, use Vitest 0.34.x — Vitest 1.x+ exige Vite 5+. Se o upgrade do Vite estiver planejado, atualize os dois juntos.

**Boas práticas**
- Buscar elementos como o usuário: `getByRole`, `getByLabelText` (evitar `getByTestId` e classes Tailwind)
- Interagir com `userEvent`, não `fireEvent`
- Simular a API com MSW no nível de rede, não mockando `fetch` em cada teste
- Testar estados de loading, erro e vazio, não só o sucesso
- Hooks customizados com `renderHook`
- Incluir checagem de acessibilidade com `vitest-axe` nos componentes principais

## E2E (Playwright)

- Poucos testes, só nos fluxos que geram dinheiro ou bloqueiam o uso: cadastro, login, fluxo principal do produto
- Subir backend (Uvicorn) + banco de teste + frontend (`vite preview`)
- Usar `getByRole` e `storageState` para reutilizar login

## Contrato entre front e back

- Gerar tipos/cliente a partir de `/openapi.json` do FastAPI e falhar o CI se o arquivo gerado mudar sem commit
- Ou teste de snapshot do schema OpenAPI no backend

## Prioridades

Cobrir primeiro: autenticação, regras de negócio, escrita no banco, permissões, tratamento de erro.
Pular: getters triviais, código do framework, scripts pontuais, estilos Tailwind.

Metas sugeridas: services/regras ≥ 80%; routers ≥ 70%; componentes de UI focar em comportamento, não em porcentagem.

## Saída

```markdown
## Plano de testes: [feature/projeto]

### Lacunas atuais
[o que não tem teste hoje e o risco disso]

### Plano
| Área | Tipo de teste | Ferramenta | Casos principais | Prioridade |
|---|---|---|---|---|

### Configuração necessária
[fixtures, conftest, vitest.config, MSW handlers]

### Exemplos
[2–3 testes reais prontos para rodar]
```

Quando o usuário pedir para escrever os testes, escreva-os, rode (`pytest` / `npx vitest run`) e corrija até passarem.