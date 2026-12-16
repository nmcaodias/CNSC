# Clube Náutico de Santa Cruz das Ribeiras

Website do clube — Santa Cruz das Ribeiras, freguesia das Ribeiras, concelho das
Lajes do Pico, ilha do Pico, Açores.

Fundado a 7 de junho de 2001, guardião de quatro botes baleeiros classificados
como Património Regional dos Açores.

Páginas: **O Clube** (com os botes e a lancha), **Atividades**,
**Competição** (Regatas e Pesca), **Serviços**, **Sócios**, **Notícias**, **Portal da transparência** e
**Contactos**, com os emails por área. Há pedido de adesão online e a quota
paga-se por transferência bancária para o IBAN do clube.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) com TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) — design tokens em `src/app/globals.css`
- [Zod](https://zod.dev) para validação, no cliente e no servidor

## Arrancar em desenvolvimento

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

O site fica em http://localhost:3000.

## Comandos

```bash
npm run dev        # servidor de desenvolvimento
npm run build      # build de produção
npm start          # servir o build de produção
npm run lint       # ESLint
npm run typecheck  # TypeScript sem emitir ficheiros
```

## Pagamentos e folha dos sócios

Não há pagamento online. A adesão e as quotas pagam-se por transferência
bancária para o IBAN do clube, em `src/content/clube.ts` (`identificacao`).

- **Adesão** (`/socios/adesao`): o pedido gera uma referência (`AD-…`) que o
  sócio põe no descritivo.
- **Quotas** (`/socios/quotas`): depois de pagar, o sócio preenche o
  formulário «Já paguei» (anos pagos, data, comprovativo opcional). O aviso
  gera uma referência `QT-…`.

Os dois vão por dois caminhos independentes (`src/lib/pedidos.ts`):

1. uma linha na Folha Google «CNSC - Pedidos do site», nos separadores
   «Importação Website» e «Pagamentos Website» (`src/lib/folha-socios.ts`).
   A Direção confere e passa cada linha para o ficheiro dos sócios;
2. um email para o endereço geral, com o comprovativo em anexo
   (`src/lib/entrega.ts`).

Quando o pedido chega ao clube por um dos caminhos, quem o fez recebe um
email de confirmação (`src/lib/confirmacoes.ts`): a referência, o que acontece
a seguir e, na adesão, os dados para a transferência. As respostas a esse
email vão para o endereço geral. Se nenhum dos dois funcionar, o visitante vê um botão que abre o email dele
com a mensagem já escrita. O site nunca marca uma quota como paga: a
Tesouraria confere no extrato, marca na folha e manda o recibo. Como ligar a
folha: [`docs/deploy.md`](docs/deploy.md#folha-dos-sócios).

A página de contactos não tem formulário: mostra os endereços de email, que
abrem o programa de email de quem visita.

## Testes e publicação

```
npm run lint && npm run typecheck && npm test
npm run build && npm run verificar
```

Cada pull request para o `main` passa por estes passos no GitHub Actions.
O merge não publica: publica-se à mão, em **Actions → Pipeline → Run
workflow** no `main`, que volta a verificar e, se passar, envia para o
Netlify. Ver [`docs/deploy.md`](docs/deploy.md).

## Editar conteúdos

Todo o conteúdo editorial está em `src/content/`, em ficheiros TypeScript
simples. Não é preciso mexer nas páginas.

| Ficheiro        | O que contém                                                                                    |
| --------------- | ----------------------------------------------------------------------------------------------- |
| `clube.ts`      | Morada, emails, departamentos, NIF, IBAN, redes sociais, coordenadas                            |
| `quotas.ts`     | Quota, benefícios de sócio, passos da adesão e deveres                                          |
| `atividades.ts` | As seis modalidades e os eventos do clube                                                       |
| `servicos.ts`   | Os seis serviços                                                                                |
| `noticias.ts`   | Notícias de recurso (a época de 2026), mostradas só enquanto o site não estiver ligado ao Drive |
| `orgaos.ts`     | Missão, valores, cronologia e órgãos sociais                                                    |

### Acrescentar categorias de sócio

O clube tem hoje uma quota única de 10 €/ano. `categorias`, em
`src/content/quotas.ts`, é uma lista: acrescente entradas e o formulário de
adesão passa automaticamente a mostrar um seletor de categoria, com os
respetivos valores e joia de inscrição. Com uma só categoria, o
seletor fica escondido.

### ⚠️ Dados por confirmar

O site foi construído com conteúdo de exemplo onde não havia informação
verificada. Está tudo marcado com `A CONFIRMAR` no código e assinalado com um
aviso visível nas próprias páginas. Antes de publicar, rever:

- **`src/content/clube.ts`** — número de telefone e endereço do
  Facebook; coordenadas exatas do Largo do Ramal (as atuais são as do código
  postal 9930-309)
- **`src/content/orgaos.ts`** — nomes da Mesa da Assembleia Geral e do
  Conselho Fiscal
- **`src/content/botes.ts`** — ano de construção de cada bote
- **`src/content/atividades.ts`** — as datas de 2027 são provisórias:
  confirmar a cada edição
- **`src/app/privacidade/page.tsx`** — rever a política de privacidade
- **`src/components/logo.tsx`** — é um redesenho do emblema a partir de uma
  imagem; se existir o ficheiro vetorial original, substituir

Quando um conteúdo deixar de ser de exemplo, apague também o `<Aviso>`
correspondente na página.

## Identidade visual

Minimalismo tipográfico: branco, uma tinta quase-preta e um único azul vindo
do emblema. A hierarquia faz-se com escala, espaço e filetes de 1px — não com
caixas, sombras nem cor. Os tokens estão no bloco `@theme` de
`src/app/globals.css`:

- **`tinta`** — a escala neutra que faz quase todo o site: `tinta-950` nos
  títulos e nos botões principais, `tinta-700` no texto corrente, `tinta-500`
  no texto secundário, `tinta-200` nos filetes, `tinta-50` nas faixas claras
- **`mar`** — o azul do emblema, usado com parcimónia: estados `hover` de
  títulos ligáveis e pequenos detalhes
- **`alerta`** — vermelho-telha, exclusivo de erros e de avisos de conteúdo
  por preencher

Tipografia: [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) em
tudo, com `tracking` negativo nos títulos, e
[JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) nos rótulos
em maiúsculas, nas datas e nos numerais das grelhas. Ambas são servidas pelo
próprio site através de `next/font`.

Três utilitários carregam o estilo, todos definidos em `globals.css`:

- `container-page` — a caixa de 76rem com as margens laterais
- `rotulo` — o rótulo pequeno em mono maiúsculo que antecede cada título
- `numeral` — datas e números de ordem, em mono e com `tabular-nums`

O padrão de secção é sempre o mesmo e está em `SectionTitle`: rótulo mono por
cima, título grande por baixo, sem filete nem ornamento. As grelhas de cartões
usam `gap-px` sobre `bg-tinta-200` — é o fundo que faz os filetes, por isso
quando o número de itens não fecha a última linha é preciso acrescentar
células vazias (ver `src/app/socios/page.tsx`).

O site é sempre escuro, seja qual for o tema do aparelho de quem o abre: os
valores estão no bloco "TEMA ESCURO, SEMPRE" de `src/app/globals.css`, que
substitui a escala clara do `@theme`. Como a escala `tinta` fica invertida,
`bg-tinta-950` é o bloco mais claro da página.

Os blocos em destaque (`bg-tinta-950`) estão reservados a um bloco por página, no
máximo: a faixa de sócios na página inicial e a dos botes em "O Clube".

O logótipo (`src/components/logo.tsx`) e o favicon (`src/app/icon.svg`) são
SVG, pelo que se mantêm nítidos em qualquer tamanho.

## Imagens

As fotografias vivem em `src/fotos/` e são declaradas uma a uma em
`src/content/fotos.ts`, com texto alternativo, legenda e crédito. Nada no
site aponta diretamente para um ficheiro: as páginas pedem `fotos.porto`,
`fotos.regata`, e assim por diante. Trocar uma fotografia é substituir o
ficheiro e reescrever o `alt`.

**São provisórias.** Nenhuma é do clube. São imagens das Ribeiras, da costa
das Lajes do Pico e de botes baleeiros açorianos publicadas no Wikimedia
Commons, em domínio público ou com licença livre. A página `/creditos` lista
autor, licença e origem de cada uma — é o que as licenças CC BY-SA exigem.
Quando o clube tiver fotografias próprias, substitua os ficheiros, reescreva
os `alt` e apague o `credito` das que passarem a ser suas; a página de
créditos deixa de as listar sozinha.

São servidas por `next/image` a partir de `import` estáticos, o que dá
dimensões, formatos modernos e desfoque de carregamento sem configuração. O
componente `Foto` (`src/components/foto.tsx`) recorta numa proporção fixa e
obriga a declarar `sizes` — sem ele o Next serve sempre a imagem maior.

Há três sítios onde uma fotografia ocupa a largura toda, sempre com um véu
escuro por cima para o texto branco continuar legível: a capa da página
inicial, a faixa de sócios e a faixa do património em "O Clube". Se trocar
alguma dessas imagens por uma mais clara, verifique o contraste.

### Vídeo na capa

A capa aceita um vídeo em vez da fotografia. Ponha um MP4 curto (5–15 s, sem
som, menos de 5 MB) em `public/video/` e edite `videoCapa` no fim de
`src/content/fotos.ts`. O vídeo não arranca para quem tiver pedido menos
animação no sistema — nesses casos fica a fotografia. Sem vídeo, a capa faz
uma aproximação muito lenta à fotografia, que também respeita essa
preferência.

## Relatórios, notícias e galeria

Os **relatórios**, as **notícias**, as **contas** e as **fotografias novas
da galeria** publicam-se no Google Drive do clube, não no código: o site lê
três pastas e a folha de cálculo "Contas do clube" (que vira os gráficos do
Portal da transparência, em `/transparencia`) e atualiza-se sozinho numa hora,
no máximo (ou logo, abrindo `/api/drive/atualizar`). O guia completo — como publicar e como preparar as pastas e a
chave — está em [`docs/publicar-no-drive.md`](docs/publicar-no-drive.md).

Uma quarta pasta, opcional, leva ao Portal as contas de cada ano em pormenor:
resultado, balanço, caixa, apoios e livro de despesas, a partir dos ficheiros
CSV que a contabilidade do clube gera (`src/lib/contas-em-pormenor.ts` lê-os,
`src/lib/apuramento.ts` faz as contas). O repositório é público, por isso as
contas verdadeiras nunca entram nele: os testes usam as contas inventadas de
`tests/dados/contas/`.

A página `/galeria` junta as fotografias da pasta "Galeria" do Drive com as
que estão em `src/content/fotos.ts`. Filtra-se por ano (abre no mais
recente) e por tema (campo `tema`, com os nomes em `temas`); a escolha fica
no endereço, por exemplo `/galeria?ano=2021&tema=remo`. As fotografias
aparecem na sua proporção, em filas justificadas, sem cortes. Clicar numa
abre um visor em ecrã grande: fecha com Esc ou com um clique fora, e as
setas ← → passam de fotografia em fotografia, dentro do que está filtrado.

## Calendário

As datas das provas estão em `calendario`, em `src/content/competicao.ts`.
Cada entrada tem o texto que se lê na página (`quando`) e as mesmas datas em
formato `AAAA-MM-DD` (`inicio` e, se durar mais de um dia, `fim`). É dessas
que sai `/calendario.ics`, o calendário que se subscreve no telemóvel a
partir da página das regatas: quem subscreveu recebe sozinho as alterações.

Enquanto `datasProvisorias` for `true`, as datas seguem marcadas como por
confirmar. Quando o calendário da época fechar, ponha `false`.

## Partilha e motores de busca

- **Imagem de partilha** — o que aparece quando alguém envia o endereço do
  site pelo WhatsApp ou o publica no Facebook: a fotografia da capa com o
  emblema e o lema, desenhada em `src/app/opengraph-image.tsx` sobre
  `src/app/og-fundo.jpg`. As notícias com fotografia de capa partilham-se
  com a sua.
- **Dados estruturados** — `src/components/json-ld.tsx` diz ao Google quem é
  o clube (nome, morada, email, redes) e o que é cada notícia.
- **Ecrã principal do telemóvel** — `src/app/manifest.ts` e os ícones
  (`src/app/apple-icon.png`, `public/icone-*.png`) dão nome e emblema ao
  atalho de quem adiciona o site ao ecrã principal. Se o logótipo mudar,
  gere-os outra vez.

## Segurança

- Os formulários (adesão, quotas e sugestões) têm várias barreiras contra
  abusos, todas em `src/lib/`:
  - `porteiro.ts`: só aceita pedidos vindos do próprio site (cabeçalho
    `Origin`), recusa corpos grandes e limita cada ligação a 5 pedidos em 10
    minutos e 30 por dia, por formulário;
  - `protecao.ts`: na adesão e nas quotas, um bilhete assinado
    (`/api/formulario`) recusa envios feitos menos de 3 segundos depois de
    abrir a página ou mais de 24 horas depois; há também um campo-armadilha;
  - `limites.ts`: no máximo 3 avisos de quota por email por dia, 50 registos
    por dia no total (o plano gratuito da Resend manda 100 emails por dia e
    cada pedido gasta dois) e um pedido de adesão repetido nos 30 dias
    seguintes não é registado outra vez. As contagens ficam no Netlify Blobs
    (ou em memória, fora do Netlify), cifradas com HMAC: não guardam IPs nem
    emails;
  - `comprovativo.ts`: o comprovativo é reconhecido pelo conteúdo e não pelo
    nome; recusa PDFs com JavaScript ou anexos e grava de novo as imagens
    (sem metadados nem GPS);
  - `schemas.ts`: os campos de texto não aceitam endereços de sites.
- O site envia os cabeçalhos de segurança habituais, definidos em
  `next.config.ts`.

## Logótipo

O emblema do clube está em `public/logo.png` (512 px, fundo transparente) e
é apontado por `logoFicheiro`, no início de `src/content/clube.ts`. Daí vem
o que se vê no cabeçalho e no rodapé.

Para o trocar, substitua o ficheiro ou escreva outro caminho nessa linha. Se
o ficheiro faltar, o site recua para um emblema desenhado em SVG
(`src/components/logo.tsx`), que é um redesenho e não o original — serve de
rede, não de substituto.

O ícone do separador do browser é à parte, em `src/app/icon.png`: se mudar o
logótipo, gere-o outra vez a partir do novo ficheiro.

## Publicar

O site está alojado no [Netlify](https://www.netlify.com) (plano gratuito),
que publica o branch `producao`. Esse branch só é atualizado quando se
corre a pipeline à mão no `main` e ela passa. O
domínio e os emails continuam no Hostinger. Os passos estão em
[`docs/deploy.md`](docs/deploy.md).

O projeto é um Next.js normal e corre em qualquer alojamento com Node 20+ e
servidor Next.js (os relatórios, as notícias e a galeria vêm do Drive no
servidor). Alojamento só de ficheiros estáticos não serve.

Depois do primeiro deploy, acertar `NEXT_PUBLIC_SITE_URL` para o domínio real:
é essa variável que define os endereços de retorno do pagamento e o conteúdo
do `sitemap.xml`.

## Acessibilidade

- Navegação por teclado em todo o site, com link «saltar para o conteúdo»
- Foco visível e consistente, alvos de toque de 44 px
- Formulários com `<label>`, mensagens de erro associadas por `aria-describedby`
  e resumo de erros com `role="alert"`
- Respeita `prefers-reduced-motion`
