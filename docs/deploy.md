# Publicar o site (deploy)

O site publica-se sozinho a partir do branch `main`, depois de passar nos
testes. Ninguém precisa de copiar ficheiros para o servidor.

```
feature/… ──pull request──▶ main ──testes ✓──▶ producao ──▶ Netlify
```

1. O trabalho faz-se num branch próprio (`feature/nunodias`,
   `feature/rodrigoquadros`, …).
2. Abre-se um pull request para o `main`. A pipeline **Verificar** corre
   sozinha e o merge só deve ser feito com ela verde.
3. No merge, a pipeline corre outra vez no `main`. Se passar, o passo
   **Publicar** atualiza o branch `producao`.
4. O Netlify está ligado ao branch `producao`: quando ele muda, constrói o
   site e põe a nova versão no ar. Os outros branches e os pull requests
   ele ignora (`netlify.toml`).

Se os testes falharem, o `producao` não muda e o site no ar continua como
estava.

## O que a pipeline verifica

Está em `.github/workflows/pipeline.yml`. Os mesmos passos correm no
computador de quem desenvolve:

| Passo                | Comando                              | O que apanha                                               |
| -------------------- | ------------------------------------ | ---------------------------------------------------------- |
| Lint                 | `npm run lint -- --max-warnings 0`   | Erros de código e de React                                 |
| Tipos                | `npm run typecheck`                  | Erros de TypeScript                                        |
| Testes               | `npm test`                           | Contas, notícias, datas, formulário de adesão (`tests/`)   |
| Construir            | `npm run build`                      | Páginas que não compilam                                   |
| Verificar as páginas | `npm run build && npm run verificar` | Cada página do mapa do site abre, redirecionamentos, a API |

Na pipeline não há variáveis do Drive: o site é construído com o conteúdo de
recurso de `src/content/`, para os testes não dependerem do Drive.

## Onde está o quê

- **Site**: Netlify, plano gratuito (300 créditos por mês). Se um mês
  passar do limite, o Netlify não cobra: suspende o site até ao fim do mês.
  Em _Usage_ vê-se o consumo.
- **Domínio `clubenauticosantacruz.pt` e emails**: continuam no Hostinger.
  Só os registos DNS do site apontam para o Netlify; os de email (MX) não
  se mexem.

## Configurar o Netlify (uma vez)

O site precisa de um servidor Next.js (as notícias, a galeria e o Portal leem
o Drive no servidor, e o pedido de adesão tem uma API). O Netlify trata disso
sozinho com o seu adaptador de Next.js; não é preciso instalar nada.

1. Criar a conta em <https://app.netlify.com>, de preferência com o email
   do clube, e entrar com o GitHub.
2. **Add new project → Import an existing project → GitHub** e escolher o
   repositório `nmcaodias/CNSC`.
3. Em **Branch to deploy**, escrever **`producao`** (não o `main`). O
   comando de construção e a pasta vêm do `netlify.toml`: deixar como o
   Netlify os mostra (`npm run build`, `.next`).
4. **Environment variables** (os valores estão no `.env.local` de quem
   desenvolve; nunca no repositório):
   - `NEXT_PUBLIC_SITE_URL` = `https://clubenauticosantacruz.pt`
   - `GOOGLE_API_KEY`
   - `DRIVE_PASTA_RELATORIOS`
   - `DRIVE_PASTA_NOTICIAS`
   - `DRIVE_FOLHA_CONTAS`
   - `DRIVE_PASTA_GALERIA`
   - `SENHA_DO_SITE` (só enquanto o site não for público; ver abaixo)
5. Em **Site configuration → Build & deploy → Branches and deploy
   contexts**: _Production branch_ `producao`, _Branch deploys_ **None**,
   _Deploy previews_ **None**. Poupa créditos e garante que só o que passou
   nos testes vai para o ar.

## Site privado (antes de abrir ao público)

Enquanto a variável **`SENHA_DO_SITE`** existir no Netlify, o site pede
utilizador e palavra-passe em todas as páginas e diz aos motores de busca
para não o indexar (`src/proxy.ts`).

- Utilizador: `clube`
- Palavra-passe: o valor de `SENHA_DO_SITE`

Para **fechar**: _Project configuration → Environment variables → Add a
variable_, `SENHA_DO_SITE`, marcada como _Contains secret values_, e depois
_Deploys → Trigger deploy → Deploy project_.

Para **abrir ao público**: apagar a variável e fazer _Trigger deploy_ outra
vez.

## Ligar o domínio (uma vez)

1. No Netlify: **Domain management → Add a domain** →
   `clubenauticosantacruz.pt`, e depois também `www.clubenauticosantacruz.pt`.
   Escolher manter o DNS fora do Netlify (_external DNS_).
2. No Hostinger: **Domínios → clubenauticosantacruz.pt → Gerir → DNS**:
   - registo **A**, nome `@`, a apontar para `75.2.60.5` (apagar o A
     antigo de `@`, se houver);
   - registo **CNAME**, nome `www`, a apontar para o endereço
     `….netlify.app` que o Netlify deu ao site (apagar outro `www`, se
     houver);
   - não mexer nos registos **MX**, **TXT** de email (SPF, DKIM) nem
     noutros: são do email.
3. Esperar a propagação (minutos a umas horas, até um dia). O Netlify ativa
   o HTTPS (Let's Encrypt) sozinho quando o domínio passar a apontar para
   ele.

Os valores exatos que o Netlify pede aparecem no painel em _Pending DNS
verification_; se diferirem destes, seguir os do painel.

O branch `producao` só existe depois do primeiro merge para o `main` com a
pipeline verde. Para o criar logo, em GitHub → **Actions → Pipeline → Run
workflow** no `main`.

## Proteger o `main` (uma vez)

Para que nada chegue ao `main` sem testes, em GitHub → **Settings →
Branches → Add branch ruleset** (ou _Branch protection rules_) para `main`:

- Exigir pull request antes do merge.
- Exigir que o _status check_ **Verificar** passe.
- Não permitir _force push_ nem apagar o branch.

E para o `producao`: só a pipeline lhe deve escrever. Não se trabalha nele.

## Voltar atrás

Se uma versão publicada tiver um problema, faz-se _revert_ do merge no
`main` (botão **Revert** no pull request). A pipeline corre e publica a
versão anterior.
