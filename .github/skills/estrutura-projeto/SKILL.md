---
name: estrutura-projeto
description: Use sempre que for criar arquivos, pastas, módulos, componentes, rotas, serviços ou um projeto novo, no frontend ou no backend, e ao reorganizar código. Define onde cada coisa fica e como nomear, no padrão de um desenvolvedor full stack experiente.
---

# Padrão de arquivos e pastas

Um desenvolvedor veterano organiza o código para que qualquer pessoa ache qualquer coisa em segundos, e para que apagar uma funcionalidade signifique apagar uma pasta. As regras abaixo valem para qualquer stack; os modelos concretos estão em `referencias/`.

## 1. Antes de criar qualquer arquivo

1. **Projeto existente:** observe o padrão que já existe (rode `bash <pasta-da-skill>/scripts/verificar-estrutura.sh` ou olhe 2 ou 3 pastas parecidas) e **siga o padrão do projeto**, mesmo que seja diferente desta skill. Consistência vale mais que preferência. Se o padrão atual for ruim, sugira a mudança ao usuário em vez de misturar dois estilos.
2. **Projeto novo ou área nova:** use o modelo da stack. Leia só o arquivo e a seção da stack em uso:
   - Frontend: `referencias/frontend.md`
   - Backend em Python (FastAPI, Django, Flask, automações/CLIs): `referencias/backend-python.md`
   - Backend em Node/TypeScript, NestJS ou PHP/Laravel: `referencias/backend.md`

   Para saber a stack, procure `pyproject.toml`, `requirements.txt` ou `manage.py` (Python), `package.json` (Node) ou `composer.json` (PHP).
3. **Framework com convenção própria** (Next.js, Laravel, NestJS, Django, Rails): a convenção do framework vem primeiro. Esta skill complementa, não substitui.

## 2. Princípios

1. **Organize por funcionalidade (domínio), não por tipo de arquivo.** Tudo de "pedidos" fica junto em `modules/pedidos/` ou `features/pedidos/`, e não espalhado em `controllers/`, `services/` e `models/` globais com 40 arquivos cada. As pastas por tipo só existem *dentro* de cada funcionalidade, se ela crescer.
2. **Camadas com responsabilidade única (backend):** rota/controller recebe e responde; service contém a regra de negócio; repository acessa o banco. Controller não fala com o banco, service não conhece `req`/`res`.
3. **Compartilhado só quando compartilhado de verdade.** Um código vai para `shared/` (ou `components/ui`, `lib/`) apenas quando 2 ou mais funcionalidades usam. Antes disso, fica dentro da funcionalidade.
4. **Nada de pasta "lixeira".** `utils/`, `helpers/`, `misc/`, `common/` genéricos viram depósito. Nomeie pelo assunto: `lib/datas.ts`, `lib/moeda.ts`, `lib/http.ts`.
5. **Dependência numa direção só:** funcionalidades podem importar de `shared/`; `shared/` nunca importa de uma funcionalidade; uma funcionalidade não importa os internos de outra (use o que ela exporta no `index`).
6. **Profundidade máxima de ~4 níveis dentro de `src/`.** Se precisar de mais, a funcionalidade provavelmente deve ser dividida.
7. **Tamanho:** arquivo acima de ~300 linhas ou componente com várias responsabilidades deve ser dividido. Pasta com mais de ~15 arquivos soltos pede subpastas.
8. **Testes perto do código:** `pedido.service.ts` e `pedido.service.test.ts` lado a lado (ou espelhados em `tests/`, se for a convenção da stack, como em Python e PHP). Testes end-to-end ficam em `e2e/` na raiz.
9. **Configuração centralizada:** variáveis de ambiente são lidas e validadas em um único lugar (`config/env.ts` no Node, `core/config.py` com pydantic-settings no Python), e o resto do código importa desse módulo, nunca de `process.env` ou `os.environ` direto.

## 3. Nomenclatura

| O quê | Padrão | Exemplo |
|---|---|---|
| Pastas (JS/TS, PHP) | kebab-case, minúsculas | `meus-pedidos/`, `auth/` |
| Pastas e pacotes Python | snake_case, minúsculas, nunca com hífen (não importa) | `meus_pedidos/`, `auth/` |
| Componentes React/Vue | PascalCase | `PedidoCard.tsx` |
| Hooks | camelCase com `use` | `usePedidos.ts` |
| Arquivos TS/JS do backend | kebab-case + sufixo do papel | `pedido.service.ts`, `pedido.controller.ts`, `pedido.repository.ts`, `pedido.schema.ts` |
| Módulos Python | snake_case, nomeados pelo papel dentro da pasta do domínio | `modules/pedidos/service.py`, `router.py`, `schemas.py` |
| Classes Python | PascalCase | `PedidoService`, `PedidoCreate` |
| PHP (classes) | PascalCase, um arquivo por classe | `PedidoService.php` |
| Testes | mesmo nome + `.test`/`.spec` ou `test_` | `pedido.service.test.ts`, `test_pedido_service.py` |
| Constantes | UPPER_SNAKE_CASE | `MAX_TENTATIVAS` |
| Tipos/interfaces | PascalCase, sem prefixo `I` | `Pedido`, `CriarPedidoInput` |

- Escolha **um idioma** para os nomes do código (português ou inglês) e mantenha no projeto inteiro. Em projeto existente, siga o que já é usado. Não misture `pedidoService` com `orderController`.
- Nomes descrevem o que a coisa é, não como foi feita: `calcularFrete.ts`, não `funcoes2.ts` ou `novo.ts`.
- Singular para o módulo e a entidade (`pedido/`, `Pedido`), plural só para coleções (`pedidos` como variável ou rota `/pedidos`).
- Sem sufixos de versão no nome do arquivo (`final`, `v2`, `novo`, `old`): isso é trabalho do git.

## 4. Ao criar uma funcionalidade nova

Crie a estrutura completa da funcionalidade de uma vez, seguindo o modelo da stack, e não só um arquivo solto:

- Backend: rotas/controller, service, repository (se houver banco), schema de validação, tipos e testes.
- Backend Python: `router.py` (ou `views.py`/`routes.py`), `service.py`, `repository.py`, `schemas.py`, `models.py`, `__init__.py`, os testes em `tests/` espelhando o caminho e, se houver tabela nova, a migration (Alembic ou `makemigrations`).
- Frontend: página/rota, componentes da funcionalidade, hook ou chamada de API, tipos e testes.
- Exporte a API pública da funcionalidade por um `index.ts` ou `__init__.py`, quando a stack usar esse padrão (sem reexportar tudo de tudo).
- Registre a funcionalidade no ponto central (roteador, módulo principal) no mesmo passo.

Ao terminar, mostre ao usuário a árvore do que foi criado, em poucas linhas.

## 5. Raiz do projeto

Todo projeto deve ter na raiz: `README.md` (como rodar), `.env.example`, `.gitignore`, `.editorconfig`, configuração de lint e formatação (ESLint + Prettier; Ruff e mypy configurados no `pyproject.toml`; Pint/PHP-CS-Fixer) e, se usar Docker, `Dockerfile` e `docker-compose.yml`. Scripts auxiliares ficam em `scripts/`, documentação em `docs/`.

Full stack no mesmo repositório:

```
projeto/
├── apps/
│   ├── web/          # frontend
│   └── api/          # backend
├── packages/
│   └── shared/       # tipos e validações usados pelos dois (opcional)
├── docs/
├── scripts/
├── docker-compose.yml
└── README.md
```

Se forem repositórios separados, cada um segue o seu modelo em `referencias/`.

## 6. O que nunca fazer

- Criar arquivos na raiz de `src/` "só por enquanto".
- Duplicar um componente ou função em outra pasta em vez de mover para `shared/`.
- Criar pasta vazia "para o futuro".
- Colocar regra de negócio em componente de tela ou em controller.
- Mover ou renomear muitos arquivos de um projeto existente sem o usuário pedir. Reorganização grande é proposta, não ação automática.
