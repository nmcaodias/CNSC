# Clube Náutico de Santa Cruz das Ribeiras

Website do clube — Santa Cruz das Ribeiras, freguesia das Ribeiras, concelho das
Lajes do Pico, ilha do Pico, Açores.

Fundado a 7 de junho de 2001, guardião de quatro botes baleeiros classificados
como Património Regional dos Açores.

Páginas: **O Clube**, **Atividades**, **Serviços**, **Sócios**, **Notícias** e
**Contactos**, com pedido de adesão online, pagamento da quota anual por
MB WAY, Multibanco ou cartão, e formulário de contacto.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) com TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) — design tokens em `src/app/globals.css`
- [Stripe Checkout](https://stripe.com/docs/payments/checkout) para quotas e adesão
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

O site funciona sem chaves da Stripe: os formulários continuam a aceitar
pedidos e mostram as instruções de pagamento por transferência bancária.

## Comandos

```bash
npm run dev        # servidor de desenvolvimento
npm run build      # build de produção
npm start          # servir o build de produção
npm run lint       # ESLint
npm run typecheck  # TypeScript sem emitir ficheiros
```

## Pagamentos

### Ativar a Stripe

1. Criar conta em [stripe.com](https://stripe.com) em nome da associação.
2. No Dashboard, em **Settings → Payment methods**, ativar **Cartão**,
   **MB WAY** e **Multibanco**. Sem isto, só aparece o cartão no checkout.
3. Copiar a chave secreta de [Developers → API keys](https://dashboard.stripe.com/apikeys)
   para `STRIPE_SECRET_KEY`. Comece pela chave de teste (`sk_test_…`).
4. Criar um webhook para `https://SEU-DOMINIO/api/stripe/webhook`, a ouvir os
   eventos `checkout.session.completed`,
   `checkout.session.async_payment_succeeded`,
   `checkout.session.async_payment_failed` e `checkout.session.expired`.
   Guardar o signing secret em `STRIPE_WEBHOOK_SECRET`.

Em desenvolvimento, para receber eventos localmente:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

### Como funciona cada método

| Método | Confirmação | Limites |
| --- | --- | --- |
| Cartão | imediata | — |
| MB WAY | imediata (o sócio confirma no telemóvel) | 0,50 € a 5000 € |
| Multibanco | **diferida** — entidade e referência, pago depois | 0,50 € a 99 999 € |

O Multibanco é o caso a ter em atenção: a sessão de checkout fecha antes de o
dinheiro entrar. A página `/pagamento/sucesso` mostra a entidade e a referência,
e a confirmação chega mais tarde pelo webhook
(`checkout.session.async_payment_succeeded`).

### O que falta ligar

O código está pronto mas deliberadamente não escolhe por si onde guardar os
dados. Há três sítios marcados com `POR LIGAR`:

- `src/lib/pedidos.ts` — o que fazer com um pedido de adesão (hoje só escreve
  no log). Ligar a envio de email, base de dados ou folha de cálculo.
- `src/app/api/contacto/route.ts` — para onde enviar as mensagens do
  formulário de contacto.
- `src/app/api/stripe/webhook/route.ts` — o que fazer quando um pagamento é
  confirmado, fica pendente ou falha.

## Editar conteúdos

Todo o conteúdo editorial está em `src/content/`, em ficheiros TypeScript
simples. Não é preciso mexer nas páginas.

| Ficheiro | O que contém |
| --- | --- |
| `clube.ts` | Morada, emails, departamentos, NIF, IBAN, redes sociais, coordenadas |
| `quotas.ts` | Quota, benefícios de sócio, passos da adesão e deveres |
| `atividades.ts` | As seis modalidades e os eventos do clube |
| `servicos.ts` | Os seis serviços |
| `noticias.ts` | Notícias de recurso (a época de 2026), mostradas só enquanto o site não estiver ligado ao Drive |
| `orgaos.ts` | Missão, valores, cronologia e órgãos sociais |

### Acrescentar categorias de sócio

O clube tem hoje uma quota única de 10 €/ano. `categorias`, em
`src/content/quotas.ts`, é uma lista: acrescente entradas e os formulários de
adesão e de quotas passam automaticamente a mostrar um seletor de categoria,
com os respetivos valores e joia de inscrição. Com uma só categoria, o
seletor fica escondido.

### ⚠️ Dados por confirmar

O site foi construído com conteúdo de exemplo onde não havia informação
verificada. Está tudo marcado com `A CONFIRMAR` no código e assinalado com um
aviso visível nas próprias páginas. Antes de publicar, rever:

- **`src/content/clube.ts`** — número de telefone, IBAN e endereço do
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

Os fundos escuros (`bg-tinta-950`) estão reservados a um bloco por página, no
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

Os **relatórios e contas** e as **notícias** publicam-se no Google Drive do
clube, não no código: o site lê duas pastas e atualiza-se sozinho em cerca
de um minuto. O guia completo — como publicar e como preparar as pastas e a
chave — está em [`docs/publicar-no-drive.md`](docs/publicar-no-drive.md).

A página `/galeria` reúne todas as fotografias declaradas em
`src/content/fotos.ts` e agrupa-as pelo campo `ano`. As que não tiverem ano
caem numa secção "Sem data" no fim. Clicar numa abre um visor em ecrã
grande: fecha com Esc ou com um clique fora, e as setas ← → passam de
fotografia em fotografia.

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

O projeto é um Next.js normal e corre em qualquer alojamento com Node 20+.
Na [Vercel](https://vercel.com), basta ligar o repositório e definir as
variáveis de ambiente do `.env.example`. Na Hostinger, só os planos com
aplicações Node.js (Business ou Cloud) servem: os relatórios e as notícias
vêm do Drive e precisam de um servidor Next.js a correr, não de ficheiros
estáticos.

Depois do primeiro deploy, acertar `NEXT_PUBLIC_SITE_URL` para o domínio real:
é essa variável que define os endereços de retorno do pagamento e o conteúdo
do `sitemap.xml`.

## Acessibilidade

- Navegação por teclado em todo o site, com link «saltar para o conteúdo»
- Foco visível e consistente, alvos de toque de 44 px
- Formulários com `<label>`, mensagens de erro associadas por `aria-describedby`
  e resumo de erros com `role="alert"`
- Respeita `prefers-reduced-motion`
