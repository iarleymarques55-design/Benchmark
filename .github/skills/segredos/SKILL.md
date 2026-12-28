---
name: segredos
description: Use sempre que for criar ou editar código que usa senhas, chaves de API, tokens, credenciais de banco ou variáveis de ambiente, antes de commits, e ao configurar um projeto novo. Impede segredos no código e orienta o que fazer se um vazar.
---

# Gestão de segredos

Segredo é qualquer valor que dá acesso a algo: senha, chave de API, token, string de conexão de banco, chave privada, certificado, webhook secret, credencial de cloud.

## Regras ao escrever código

1. **Nunca** escreva um segredo real no código, em testes, em comentários, em README ou em mensagens de commit.
2. Leia segredos sempre de variáveis de ambiente (ou de um cofre, como AWS Secrets Manager, Vault, Doppler):
   - Node: `process.env.NOME`
   - Python: `os.environ["NOME"]`
   - PHP/Laravel: `env('NOME')` só em arquivos de config; no resto do código use `config(...)`
3. Se a variável obrigatória não existir, a aplicação deve **falhar ao iniciar** com uma mensagem clara. Nunca use um segredo real como valor padrão (`process.env.KEY || "sk_live_..."` é proibido).
4. Mantenha um `.env.example` com os NOMES das variáveis e valores falsos (`DB_PASSWORD=troque-aqui`). Atualize-o sempre que criar uma variável nova.
5. Não imprima segredos em logs, mensagens de erro, respostas de API ou no frontend.
6. Frontend: qualquer variável enviada ao navegador (`NEXT_PUBLIC_`, `VITE_`, `REACT_APP_`) é pública. Nunca coloque chave secreta nelas; chamadas que precisam de segredo vão pelo backend.
7. Nunca leia nem mostre o conteúdo de arquivos `.env` reais sem o usuário pedir. Para saber quais variáveis existem, use o `.env.example`.

## Configuração do projeto

Confira (e corrija, se faltar) que o `.gitignore` contém:

```
.env
.env.*
!.env.example
*.pem
*.key
*.p12
*.pfx
id_rsa*
credentials.json
service-account*.json
```

Se o usuário quiser proteção automática, sugira:
- **gitleaks** como hook de pre-commit (`gitleaks git --staged` ou via `pre-commit`).
- O script `scripts/checar-segredos.sh` desta skill para uma varredura rápida.
- Secret scanning e push protection do GitHub/GitLab ligados no repositório.

## Antes de commitar

1. Rode `git diff --staged` e procure por:
   - Prefixos conhecidos: `sk_live_`, `sk-`, `AKIA`, `ghp_`, `gho_`, `github_pat_`, `xox[bpa]-`, `AIza`, `-----BEGIN ... PRIVATE KEY-----`, `eyJ` (JWT).
   - Strings de conexão com senha: `postgres://usuario:senha@`, `mysql://`, `mongodb+srv://`.
   - Atribuições como `password =`, `secret =`, `api_key =`, `token =` com valor literal.
2. Se existir, rode `gitleaks git --staged --redact` ou `bash <caminho-da-skill>/scripts/checar-segredos.sh`.
3. Se achar algo, **não commite**. Mova o valor para variável de ambiente e avise o usuário.

## Se um segredo vazou

Apagar o arquivo ou fazer um commit removendo NÃO resolve: o valor continua no histórico do git e pode já ter sido copiado. Oriente o usuário, nesta ordem:

1. **Revogar/rotacionar a credencial imediatamente** no serviço de origem (gerar nova chave, trocar a senha do banco). Este é o passo que realmente resolve.
2. Atualizar a nova credencial nos ambientes (servidor, CI, `.env` local).
3. Verificar logs do serviço para uso indevido no período em que esteve exposta.
4. Remover o segredo do código e colocar em variável de ambiente.
5. Opcional: limpar o histórico com `git filter-repo` ou BFG. Isso reescreve o histórico e exige force push, então **não faça sem confirmação explícita do usuário** e avise que todos que clonaram o repositório precisam reclonar.

## Ao reportar

Nunca repita o valor completo de um segredo encontrado. Mostre arquivo, linha, tipo provável e no máximo os 4 primeiros caracteres (ex.: `config.js:12, provável chave Stripe, sk_l…`).
