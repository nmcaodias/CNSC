# Clube Náutico de Santa Cruz das Ribeiras

Website do clube — Santa Cruz das Ribeiras, freguesia das Ribeiras, concelho das
Lajes do Pico, ilha do Pico, Açores.

Páginas: **O Clube**, **Atividades**, **Serviços**, **Sócios**, **Notícias** e
**Contactos**, com pedido de adesão online e pagamento de quotas anuais por
MB WAY, Multibanco ou cartão.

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
- `src/app/api/stripe/webhook/route.ts` — o que fazer quando um pagamento é
  confirmado, fica pendente ou falha.

## Editar conteúdos

Todo o conteúdo editorial está em `src/content/`, em ficheiros TypeScript
simples. Não é preciso mexer nas páginas.

| Ficheiro | O que contém |
| --- | --- |
| `clube.ts` | Morada, contactos, NIF, IBAN, horário, redes sociais, coordenadas |
| `quotas.ts` | Categorias de sócio, valores de quota e joia, direitos e deveres |
| `atividades.ts` | Modalidades, horários, épocas e calendário anual |
| `servicos.ts` | Serviços, preços para sócios e para o público |
| `noticias.ts` | Notícias (acrescentar um objeto à lista cria a página e entra no sitemap) |
| `orgaos.ts` | Órgãos sociais, marcos históricos e frota |

### ⚠️ Dados por confirmar

O site foi construído com conteúdo de exemplo onde não havia informação
verificada. Está tudo marcado com `A CONFIRMAR` no código e assinalado com um
aviso visível nas próprias páginas. Antes de publicar, rever:

- **`src/content/clube.ts`** — morada, código postal, telefone, emails, NIF,
  IBAN, ano de fundação, Facebook, coordenadas exatas da sede
- **`src/content/quotas.ts`** — valores de quota e de joia, aprovados em
  Assembleia Geral
- **`src/content/servicos.ts`** — preços dos serviços
- **`src/content/orgaos.ts`** — nomes dos órgãos sociais, datas da história,
  nomes dos botes
- **`src/content/noticias.ts`** — substituir as notícias de exemplo pelas reais
- **`src/app/privacidade/page.tsx`** — rever a política de privacidade
- **`src/components/logo.tsx`** — é um redesenho do emblema a partir da imagem;
  se existir o ficheiro vetorial original, substituir

Quando um conteúdo deixar de ser de exemplo, apague também o `<Aviso>`
correspondente na página.

## Identidade visual

Os tokens de cor e tipografia estão no bloco `@theme` de
`src/app/globals.css`:

- **`mar`** — azuis da marca, derivados do emblema (azul-claro `#8dc0dc` do
  disco, azul-aço `#3b7ea3` das ondas)
- **`basalto`** — cinzentos da pedra vulcânica, para texto
- **`coral`** — laranja de acento, para ações e destaques
- **`areia`** — fundos de secção

Tipografia: [Fraunces](https://fonts.google.com/specimen/Fraunces) nos títulos,
[Inter](https://fonts.google.com/specimen/Inter) no texto corrente.

O logótipo (`src/components/logo.tsx`) e o favicon (`src/app/icon.svg`) são
SVG, pelo que se mantêm nítidos em qualquer tamanho.

## Publicar

O projeto é um Next.js normal e corre em qualquer alojamento com Node 20+.
Na [Vercel](https://vercel.com), basta ligar o repositório e definir as três
variáveis de ambiente do `.env.example`.

Depois do primeiro deploy, acertar `NEXT_PUBLIC_SITE_URL` para o domínio real:
é essa variável que define os endereços de retorno do pagamento e o conteúdo
do `sitemap.xml`.

## Acessibilidade

- Navegação por teclado em todo o site, com link «saltar para o conteúdo»
- Foco visível e consistente, alvos de toque de 44 px
- Formulários com `<label>`, mensagens de erro associadas por `aria-describedby`
  e resumo de erros com `role="alert"`
- Respeita `prefers-reduced-motion`
