---
name: economia-tokens
description: Use no início de qualquer tarefa de código (explorar, corrigir, implementar, revisar, testar). Define como buscar, ler arquivos, rodar comandos e responder gastando o mínimo de tokens e tempo, sem perder qualidade.
---

# Economia de tokens e tempo

Tudo que entra no contexto custa tokens e deixa a sessão mais lenta: arquivos lidos, saída de comandos, respostas longas. A regra geral é **localizar antes de ler, ler só o trecho necessário e cortar saídas grandes**.

## 1. Entender o projeto sem ler tudo

1. Primeiro, olhe o que já existe de resumo: `CLAUDE.md`, `README.md` (só o começo), `package.json` / `pyproject.toml` / `composer.json`.
2. Para a estrutura, rode o script desta skill em vez de listar pastas manualmente:
   `bash <pasta-da-skill>/scripts/visao-projeto.sh`
   Ele mostra árvore resumida, linguagens, scripts disponíveis e arquivos grandes a evitar.
3. Nunca abra: `node_modules/`, `vendor/`, `dist/`, `build/`, `.next/`, `coverage/`, `__pycache__/`, arquivos `.min.js`, mapas `.map`, lockfiles (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, `composer.lock`, `poetry.lock`), dumps `.sql` grandes, imagens e binários. Se precisar de uma informação de um lockfile, use busca (`grep`) pelo nome do pacote.

## 2. Buscar antes de ler

- Use a ferramenta de busca (Grep/Glob) para achar **onde** está o código antes de abrir qualquer arquivo.
- Comece listando só os arquivos (`files_with_matches`) e depois veja o conteúdo apenas dos relevantes, com poucas linhas de contexto (`-C 3`).
- Busque por nomes específicos (função, rota, classe, mensagem de erro) em vez de termos genéricos.
- Restrinja por tipo ou pasta (`type: "ts"`, `path: "src/api"`) para não varrer o repositório todo.
- Para varreduras muito amplas (muitas pastas, convenções de nome desconhecidas) em que você só precisa da conclusão, delegue a um subagente de exploração: o resultado volta resumido e as dezenas de arquivos lidos não entram no seu contexto. Para buscas simples, faça você mesmo; subagente também custa.

## 3. Ler só o necessário

- Arquivo grande (mais de ~300 linhas): ache a linha com Grep e leia só o intervalo com `offset` e `limit`.
- Não releia um arquivo que você acabou de ler ou editar; o conteúdo já está no contexto.
- Não leia um arquivo inteiro "para entender o estilo"; um trecho de 30 a 50 linhas basta.
- Para entender mudanças, use `git diff --stat` primeiro e depois o diff só dos arquivos que importam.

## 4. Editar de forma enxuta

- Mudanças pontuais: use Edit (troca de trecho), não reescreva o arquivo inteiro com Write.
- Várias mudanças independentes em arquivos diferentes: faça as chamadas em paralelo, na mesma rodada.
- Não mostre na resposta o código que já foi escrito no arquivo; diga o que mudou e onde.

## 5. Comandos com saída curta

Sempre limite a saída de comandos que podem ser longos:

| Em vez de | Use |
|---|---|
| `npm install` | `npm install --silent` ou `npm ci --no-audit --no-fund --loglevel=error` |
| `pip install x` | `pip install -q x` |
| `git log` | `git log --oneline -15` |
| `git diff` (grande) | `git diff --stat` e depois `git diff -- arquivo` |
| suíte de testes completa | só o teste afetado (`npm test -- caminho`, `pytest tests/test_x.py -q`, `php artisan test --filter=Nome`) |
| saída de teste/build inteira | `comando 2>&1 \| tail -40` (ou `grep -E "FAIL\|Error"`) |
| `cat log.txt` | `tail -50 log.txt` ou `grep -n "ERROR" log.txt \| tail -20` |
| `ls -R` / `find .` | `visao-projeto.sh` ou `find src -name "*.ts" \| head -50` |
| `curl` com JSON enorme | `curl -s url \| jq '.campo'` ou `\| head -c 2000` |

- Rode a suíte completa só uma vez, no final, para confirmar.
- Em erros de build, leia o **primeiro** erro; os seguintes costumam ser consequência dele.

## 6. Planejar para não refazer

- Retrabalho é o maior desperdício. Se o pedido for ambíguo e a tarefa for grande, faça UMA pergunta objetiva antes de começar.
- Para tarefas com vários arquivos, decida o plano antes (quais arquivos, em que ordem) e execute sem ficar explorando no meio.
- Não fique tentando a mesma correção várias vezes. Se duas tentativas falharam, pare, releia o erro e mude a abordagem.

## 7. Respostas curtas

- Vá direto ao resultado: o que foi feito, onde, e se há algo que o usuário precisa decidir.
- Não repita o pedido do usuário, não narre cada passo, não liste tudo o que foi lido.
- Explicações longas só quando o usuário pedir.

## 8. Memória do projeto

- Quando descobrir algo que vai ser útil de novo (comando de teste, como subir o projeto, onde fica a configuração, armadilhas), sugira ao usuário guardar no `CLAUDE.md` do projeto em uma linha. Isso evita redescobrir a mesma coisa em toda sessão.
- Mantenha o `CLAUDE.md` curto (idealmente menos de 100 linhas): ele é carregado em toda conversa.

## 9. Dicas para o usuário (mencione quando fizer sentido)

- `/clear` ao trocar para uma tarefa sem relação com a anterior: o histórico antigo para de pesar.
- `/compact` quando a conversa estiver longa e a tarefa ainda não terminou.
- Pedidos específicos economizam muito: "corrija o erro X em `src/api/user.ts`" é bem mais barato que "tem um bug no login".
