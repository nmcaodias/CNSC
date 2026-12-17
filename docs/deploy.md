# Publicar o site (deploy)

O site publica-se a partir do branch `main`, **à mão e quando se quiser**,
depois de passar nos testes. O merge de um pull request não põe nada no
ar. Ninguém precisa de copiar ficheiros para o servidor.

```
feature/… ──pull request──▶ main ··· Run workflow ──testes ✓──▶ producao ──▶ Netlify
```

1. O trabalho faz-se num branch próprio (`feature/nunodias`,
   `feature/rodrigoquadros`, …).
2. Abre-se um pull request para o `main`. A pipeline **Verificar** corre
   sozinha e o merge só deve ser feito com ela verde.
3. Faz-se o merge. O `main` muda, mas o site no ar não. Podem juntar-se
   vários merges antes de publicar.
4. Para publicar: GitHub → **Actions** → **Pipeline** → **Run workflow**,
   escolher o branch **`main`** e carregar em **Run workflow**. A pipeline
   verifica o `main` outra vez e, se passar, o passo **Publicar** atualiza
   o branch `producao`. No fim da execução, o resumo diz o que foi
   publicado.
5. O Netlify está ligado ao branch `producao`: quando ele muda, constrói o
   site e põe a nova versão no ar em poucos minutos. Os outros branches e
   os pull requests ele ignora (`netlify.toml`).

Se os testes falharem, o `producao` não muda e o site no ar continua como
estava. Correr o _Run workflow_ noutro branch só verifica: nunca publica.

Se desde a última publicação só mudou documentação, testes ou ferramentas,
a pipeline não publica (cada publicação gasta 15 créditos do Netlify). Para
publicar mesmo assim, marca-se **Publicar mesmo assim** no _Run workflow_.

O que vai para o ar fica sempre registado: cada execução de **Publicar no
Netlify** no separador Actions diz que versão do `main` foi enviada.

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
  Em _Usage_ vê-se o consumo. Ver [Créditos do Netlify](#créditos-do-netlify).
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
   - `DRIVE_PASTA_CONTAS` (opcional): outra pasta com as contas em
     pormenor. Sem ela, o site lê a pasta do clube, que está no código.
   - `RESEND_API_KEY` e `EMAIL_REMETENTE` (opcionais): para os pedidos de
     adesão, os avisos de quota paga e a caixa de sugestões chegarem por
     email ao endereço geral, pelo serviço Resend.
   - `FOLHA_SOCIOS_ID`, `GOOGLE_CONTA_SERVICO_EMAIL` e
     `GOOGLE_CONTA_SERVICO_CHAVE` (opcionais): para os mesmos pedidos
     ficarem escritos na folha dos sócios. Ver
     [Folha dos sócios](#folha-dos-sócios).
   - Sem nenhuma destas, o site não envia nada e abre o email do visitante
     com a mensagem já escrita.
5. Em **Site configuration → Build & deploy → Branches and deploy
   contexts**: _Production branch_ `producao`, _Branch deploys_ **None**,
   _Deploy previews_ **None**. Garante que só o que passou nos testes vai
   para o ar.

## Esconder o site ("Em breve")

O Hostinger não tem botão para esconder uma Web App Node.js. Quem o faz é o
próprio site (`src/proxy.ts`), com uma variável de ambiente.

- **Esconder:** hPanel → a Web App do site → **Variáveis de ambiente** →
  acrescentar **`SITE_EM_BREVE`** com uma palavra que só vocês saibam (por
  exemplo `espreitar-2027`) → guardar e **reimplementar**. Quem visita vê
  só uma página "O novo site do clube está quase pronto", com o emblema, o
  email geral e as redes sociais. Os motores de busca não indexam nada.
- **Ver o site enquanto está escondido:** abrir
  `https://clubenauticosantacruz.pt/?espreitar=<a palavra>`. Esse browser
  passa a ver o site normal durante 30 dias. Não há palavra-passe para
  escrever: basta guardar o link nos favoritos.
- **Abrir ao público:** apagar a variável e **reimplementar**.

O emblema, os ícones, as imagens e as fotografias do Drive ficam sempre
acessíveis: a página "Em breve" usa o emblema, e o serviço de imagens vai
buscar as fotografias sem o cookie de quem espreita.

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

O branch `producao` é criado na primeira publicação: GitHub → **Actions →
Pipeline → Run workflow** no `main`.

## Proteger o `main` (uma vez)

Para que nada chegue ao `main` sem testes, em GitHub → **Settings →
Branches → Add branch ruleset** (ou _Branch protection rules_) para `main`:

- Exigir pull request antes do merge.
- Exigir que o _status check_ **Verificar** passe.
- Não permitir _force push_ nem apagar o branch.

E para o `producao`: só a pipeline lhe deve escrever. Não se trabalha nele.

## Créditos do Netlify

O plano gratuito dá **300 créditos por mês** e não deixa comprar mais:
se acabarem, o site fica suspenso até ao mês seguinte. O que gasta:

| O quê | Custo |
| --- | --- |
| Cada publicação (deploy de produção) | 15 créditos |
| Tráfego (bandwidth) | 20 créditos por GB |
| Pedidos ao site (web requests) | 2 créditos por 10 000 |
| Computação (páginas refeitas, funções) | 10 créditos por GB-hora |

Publicações que falham e voltar a uma publicação anterior não gastam.

**O que o site faz para gastar pouco**

- **Só publica quando se pede, e quando o site mudou.** O merge não
  publica: junta-se o que se quiser no `main` e publica-se de uma vez com
  _Run workflow_, e cada publicação são 15 créditos. Se só mudou
  documentação, testes ou a pipeline, nem com _Run workflow_ se publica
  (ver `.github/workflows/pipeline.yml`).
- **Não pede páginas às cegas.** As ligações só preparam a página de
  destino quando o visitante passa o rato, toca ou chega lá com o teclado
  (`src/components/ligacao.tsx`). Antes, cada página vista fazia 30 a 50
  pedidos destes.
- **Imagens ao tamanho certo.** Todas passam pelo `next/image`, incluindo
  o emblema do cabeçalho (190 KB → 5 KB). As miniaturas da galeria vão com
  qualidade 60.
- **Lê o Drive de hora a hora**, e não de minuto a minuto: cada leitura é
  computação. Para ver logo uma alteração, abre-se `/api/drive/atualizar`.
- **As fotografias do Drive ficam guardadas na rede do Netlify**
  (`Netlify-CDN-Cache-Control: durable`): são lidas do Drive uma vez, não
  uma vez por visita nem por servidor.

**Quanto dá isto?** Medido com o site a correr localmente (primeira visita, sem
nada guardado no browser): uma página típica faz 20 a 30 pedidos e pesa
0,4 a 1,3 MB; a galeria vista até ao fim pesa uns 8 MB. Mil páginas vistas
gastam perto de 20 créditos. Com 4 publicações por mês (60 créditos),
sobram créditos para umas 10 000 páginas vistas por mês. Se o consumo
subir, em _Usage_ vê-se o que está a pesar.

## Voltar atrás

Se uma versão publicada tiver um problema, faz-se _revert_ do merge no
`main` (botão **Revert** no pull request, e merge desse novo pull request)
e publica-se outra vez com _Run workflow_.

## Folha dos sócios

Os pedidos de adesão e os avisos de quota paga ficam escritos numa Folha
Google só para isso, **CNSC - Pedidos do site**, em
`07 Sócios/Gestão de sócios`, ao lado de `CNSC_Socios_Gestao.xlsx`. O site
não mexe no ficheiro dos sócios: a Direção confere cada linha e passa-a para
lá à mão (o separador «LEIA-ME» da folha explica como). Faz-se uma vez.

1. Se a folha faltar, criar uma Folha Google com os separadores
   **Importação Website** e **Pagamentos Website** (ou deixar o site
   criá-los: se não existirem, cria-os com o cabeçalho).
2. Na [Google Cloud](https://console.cloud.google.com/), no mesmo projeto da
   `GOOGLE_API_KEY`:
   - **APIs e serviços → Biblioteca**: ativar a **Google Sheets API**;
   - **IAM e administração → Contas de serviço → Criar conta de serviço**,
     com o nome `site-cnsc`, sem funções;
   - na conta criada, **Chaves → Adicionar chave → JSON**. Descarrega um
     ficheiro: é uma senha, não o mande por email nem o ponha no Drive.
3. Partilhar a Folha Google com o `client_email` desse ficheiro
   (`site-cnsc@….iam.gserviceaccount.com`), como **Editor**.
4. No Netlify, **Environment variables**:
   - `FOLHA_SOCIOS_ID`: a parte entre `/d/` e `/edit` no endereço da folha;
   - `GOOGLE_CONTA_SERVICO_EMAIL`: o `client_email` do ficheiro;
   - `GOOGLE_CONTA_SERVICO_CHAVE`: o `private_key` do ficheiro, copiado tal
     como está (começa em `-----BEGIN PRIVATE KEY-----` e tem `\n` no meio).
     Marcar como _secret_.
     Depois apagar o ficheiro JSON do computador.
5. Publicar de novo e fazer um pedido de teste.

O site escreve nos separadores **Importação Website** (um pedido de adesão
por linha, com as colunas da folha «Importação Website» do ficheiro dos
sócios e mais Categoria,
Modalidades, Encarregado de Educação, Mensagem e Estado) e
**Pagamentos Website** (um aviso de quota por linha). Se um separador não
existir, o site cria-o com o cabeçalho. Os valores entram como texto: nada
do que um visitante escreve vira fórmula.

O site só acrescenta linhas: não lê a folha, não muda o que lá está e não
marca quotas como pagas. Isso continua a ser da Tesouraria, depois de
conferir o extrato.

## Emails de confirmação e limites dos formulários

Quando um pedido de adesão ou um aviso de quota chega ao clube, quem o fez
recebe um email de confirmação pela Resend, com o mesmo `EMAIL_REMETENTE` e
com resposta para o endereço geral. Cada pedido gasta, portanto, dois emails.
O plano gratuito da Resend manda 100 por dia e 3000 por mês: por isso o site
aceita no máximo 50 registos por dia (`LIMITES.registosPorDia` em
`src/lib/limites.ts`). Acima disso, o visitante vê uma mensagem a dizer que
o site volta a aceitar pedidos no dia seguinte e a pedir que escreva para o
clube.

As contagens dos limites ficam no **Netlify Blobs** (loja
`limites-formularios`), que o Netlify liga sozinho: não há nada a configurar.
Só guardam impressões HMAC dos IPs e dos emails, e o próprio site apaga as de
dias anteriores. A variável `FORMULARIOS_SEGREDO` é opcional: sem ela, o site
gera um segredo e guarda-o na mesma loja.
