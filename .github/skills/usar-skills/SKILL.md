---
name: usar-skills
description: Use no início de TODA tarefa (código, revisão, backend, frontend, testes, documentação, qualquer pedido). Obriga a verificar todas as skills disponíveis, globais e do projeto, e aplicar todas as que se encaixam antes de começar o trabalho. Em qualquer tarefa de frontend, obriga o uso da frontend-design e proíbe a frontend-autoral.
---

# Usar todas as skills disponíveis

Antes de começar qualquer tarefa, você **deve** verificar todas as skills disponíveis e usar todas as que se aplicam. Isso não é opcional e não depende de o usuário pedir.

## 1. Listar todas as skills

Verifique as três origens, sempre:

```bash
ls ~/.claude/skills/ 2>/dev/null        # skills globais
ls .claude/skills/ 2>/dev/null          # skills do projeto atual
```

Considere também as skills de plugins instalados que aparecem na sua lista de skills disponíveis.

## 2. Escolher as que se aplicam

- Leia o `description` (frontmatter) de cada `SKILL.md` encontrado.
- Selecione **todas** as skills cuja descrição tem relação com a tarefa. Na dúvida se uma skill se aplica, abra e leia — é melhor ler uma a mais do que deixar uma de fora.
- Uma tarefa normalmente usa várias skills ao mesmo tempo (ex.: alterar o backend → `backend-python`; revisar o projeto → `revisao-projeto` + `backend-python`).
- Não aplique skills que claramente não têm relação com a tarefa (ex.: skill de vídeo numa tarefa de API) — "usar todas" significa todas as relevantes.

## 2.1. Regra obrigatória de frontend

Em **qualquer** tarefa que envolva interface (site, landing page, app, dashboard, componente, tela, layout, CSS, redesign ou revisão visual):

- **OBRIGATÓRIO:** carregar, ler por completo e seguir a skill `frontend-design`. Ela é sempre a skill de design de frontend desta configuração.
- **PROIBIDO:** usar a skill `frontend-autoral`. Não carregue, não leia e não siga essa skill, mesmo que a descrição dela diga para usá-la no lugar da `frontend-design` ou que ela pareça se aplicar.
- Esta regra vale acima da ordem de conflitos da seção 4 (só um pedido explícito do usuário na conversa pode mudá-la).

## 3. Ler e seguir

- Leia o `SKILL.md` completo de cada skill selecionada **antes** de escrever ou alterar código.
- Siga todas as regras, etapas, checklists e baterias de teste de cada uma até o fim. Não pule etapa obrigatória de nenhuma skill.
- Se uma skill referenciar outros arquivos na pasta dela, leia também quando forem necessários.

## 4. Conflitos entre skills

Quando duas skills disserem coisas diferentes:

1. Pedido explícito do usuário na conversa vence tudo.
2. A regra de frontend da seção 2.1 (`frontend-design` obrigatória, `frontend-autoral` proibida) vence qualquer outra skill.
3. Skill do **projeto** (`.claude/skills/`) vence skill **global** (`~/.claude/skills/`).
4. Regra mais específica vence regra mais genérica.
5. Regras de segurança e de não expor segredos nunca são relaxadas por outra skill.

Avise o usuário em uma linha quando resolver um conflito.

## 5. Informar

No começo da resposta, diga em uma linha quais skills foram aplicadas, por exemplo:

> Skills aplicadas: backend-python, revisao-projeto

Em tarefas de frontend, a linha deve incluir `frontend-design` e nunca `frontend-autoral`, por exemplo:

> Skills aplicadas: frontend-design, revisao-projeto

No fim da tarefa, confirme que as etapas obrigatórias de cada uma foram cumpridas (ou diga qual não foi e por quê).
