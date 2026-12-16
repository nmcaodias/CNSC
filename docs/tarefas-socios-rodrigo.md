# Site do CNSC: sócios e quotas, o que falta fazer

## Contexto

- Repositório: `nmcaodias/CNSC` (Next.js 16, alojado no Netlify). Tudo o que
  está abaixo já está no branch `main` (PR #10 e PR #12), mas **ainda não está
  publicado**.
- O que existe:
  - o pedido de adesão (`/socios/adesao`);
  - o formulário «Já paguei» das quotas (`/socios/quotas#ja-paguei`);
  - limites contra abusos;
  - um email de confirmação para quem faz o pedido.
- Cada pedido fica numa linha da Folha Google
  [CNSC - Pedidos do site](https://docs.google.com/spreadsheets/d/1X6XBCbUAosocmXrDVEjI44wUPGbCHuvC64_4WPDnhxs)
  e segue por email para o endereço geral do clube, pela Resend.
- Documentação no repositório: `README.md` (secções «Pagamentos e folha dos
  sócios» e «Segurança») e `docs/deploy.md` (secções «Folha dos sócios» e
  «Emails de confirmação e limites dos formulários»).
- **Chaves e senhas:** nunca as colar num chat nem as pôr no repositório. Vão
  só para as variáveis de ambiente do Netlify, marcadas como _secret_.

## A. Pôr a funcionar (uma vez só)

### 1. Resend (envio de emails)

- [ ] Criar conta em resend.com com o email geral do clube.
- [ ] Em **Domains → Add domain**, acrescentar `clubenauticosantacruz.pt` e
      pôr os registos DNS (SPF e DKIM) que a Resend indicar onde o domínio é
      gerido. Esperar até ficar **Verified**.
- [ ] Em **API Keys → Create API Key**, escolher **Sending access**, restrita
      a esse domínio. A chave (começa por `re_`) só aparece uma vez.

### 2. Netlify → Site configuration → Environment variables

- [ ] `RESEND_API_KEY`: a chave do passo 1, marcada como _secret_.
- [ ] `EMAIL_REMETENTE`:
      `Clube Náutico de Santa Cruz das Ribeiras <geral@clubenauticosantacruz.pt>`.
      Os emails do site saem do endereço geral, que tem de ser do domínio
      verificado na Resend.
- [ ] Confirmar que já existem `FOLHA_SOCIOS_ID`,
      `GOOGLE_CONTA_SERVICO_EMAIL` e `GOOGLE_CONTA_SERVICO_CHAVE` (esta como
      _secret_). Sem elas, os pedidos não ficam na folha.
- [ ] Opcional: `FORMULARIOS_SEGREDO`, marcada como _secret_. Gera-se com
      `openssl rand -hex 32`. Sem ela, o site gera um segredo e guarda-o no
      Netlify Blobs.
- [ ] Apagar do computador o ficheiro JSON da conta de serviço da Google.

Sem `RESEND_API_KEY` e `EMAIL_REMETENTE` não há emails: nem para o clube, nem
de confirmação. Os pedidos ficam na folha na mesma.

### 3. Publicar

- [ ] GitHub → **Actions** → **Pipeline** → **Run workflow**, escolher o
      branch `main`. O merge para o `main`, só por si, não publica.

### 4. Testar no site publicado

- [ ] Fazer um pedido de adesão de teste.
- [ ] Fazer um aviso de quota de teste, com um comprovativo (PDF ou
      fotografia).
- [ ] Confirmar que aparece uma linha em **Importação Website** e outra em
      **Pagamentos Website**.
- [ ] Confirmar que chega o email ao endereço geral do clube, com o
      comprovativo em anexo.
- [ ] Confirmar que chega o email de confirmação a quem fez o pedido. Ver
      também a pasta de spam.
- [ ] Apagar as linhas de teste da folha.

Por ainda não terem sido testados no Netlify: os limites, guardados no
Netlify Blobs, e os emails de confirmação.

## B. No dia a dia

A folha **CNSC - Pedidos do site** está em `07 Sócios/Gestão de sócios`. O
separador **LEIA-ME** explica as colunas. O site só acrescenta linhas: nunca
marca nada como pago nem mexe no `CNSC_Socios_Gestao.xlsx`.

**Importação Website** (pedidos de adesão, com Estado «Por validar»):

1. Confirmar no extrato a transferência com a referência `AD-…`.
2. Passar a pessoa para o `CNSC_Socios_Gestao.xlsx`.
3. Mudar o Estado.
4. Mandar-lhe um email a confirmar a inscrição.

**Pagamentos Website** (avisos de quota, com Estado «Por conferir no
extrato»):

1. Confirmar no extrato o pagamento com a referência `QT-…`.
2. Marcar a quota como paga no ficheiro dos sócios.
3. Mudar o Estado.
4. Mandar o recibo.

Notas:

- As respostas aos emails de confirmação chegam ao endereço geral do clube.
- O site aceita no máximo 50 pedidos por dia, por causa do limite gratuito da
  Resend (100 emails por dia, e cada pedido gasta dois). Está em
  `LIMITES.registosPorDia`, em `src/lib/limites.ts`.
- Cuidados com os comprovativos:
  - manter atualizado o leitor de PDF;
  - as fotografias tiradas em iPhone (formato HEIC) chegam com os dados
    originais da fotografia, incluindo, se o telemóvel os guardou, a
    localização GPS. As outras imagens (JPG, PNG, WEBP) chegam limpas.

## C. Dados que o site ainda não tem

Estão marcados com `A CONFIRMAR` no código. Enquanto estiverem por confirmar,
o site esconde-os ou mostra um aviso.

- [ ] Telefone do clube: `src/content/clube.ts` (`contactos.telefone`).
- [ ] Ponto exato da sede no mapa: `src/content/clube.ts`. As coordenadas
      atuais são as do código postal 9930-309.
- [ ] Ano de construção de cada bote: `src/content/botes.ts`.
- [ ] Datas das atividades de 2027, que ainda são provisórias:
      `src/content/atividades.ts`.
- [ ] Revisão da política de privacidade: `src/app/privacidade/page.tsx`.
