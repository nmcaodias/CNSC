import "server-only";
import type { AdesaoInput, PagamentoQuotaInput } from "@/lib/schemas";
import { enviarEmail } from "@/lib/entrega";
import { clube } from "@/content/clube";
import { formatarData, formatarEuros } from "@/lib/format";

/**
 * EMAILS DE CONFIRMAÇÃO
 *
 * Depois de um pedido de adesão ou de um aviso de quota chegar ao clube, a
 * pessoa recebe um email com o que foi feito e com o que acontece a seguir.
 * Responder a esse email chega ao endereço geral do clube.
 *
 * Só se manda quando o pedido chegou ao clube (nunca se diz "recebemos"
 * sem ter recebido) e nunca para um pedido repetido. O texto é fixo: do
 * que a pessoa escreveu só entram os dados do próprio pedido, e os campos
 * de texto livre não aceitam endereços de sites (`src/lib/schemas.ts`). Os
 * limites por email e por dia (`src/lib/limites.ts`) impedem que alguém
 * use o formulário para encher a caixa de outra pessoa.
 *
 * São emails de texto simples: leem-se em qualquer programa de email e
 * não caem tão facilmente no spam.
 */

const site = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://clubenauticosantacruz.pt"
).replace(/\/$/, "");

const primeiroNome = (nome: string) => nome.trim().split(/\s+/)[0];

const assinatura = [
  "",
  "Com os melhores cumprimentos,",
  `A Direção do ${clube.nome}`,
  site.replace(/^https?:\/\//, ""),
  "",
  "Este email foi enviado automaticamente pelo site. Se tiver alguma dúvida, responda a esta mensagem.",
];

const dadosTransferencia = (valor: string, descritivo: string) => [
  `   Valor:      ${valor}`,
  `   IBAN:       ${clube.identificacao.iban}`,
  `   Titular:    ${clube.identificacao.titular}`,
  `   Banco:      ${clube.identificacao.banco} (BIC ${clube.identificacao.bic})`,
  `   Descritivo: ${descritivo}`,
];

/** O email de confirmação de um pedido de adesão. */
export function emailConfirmacaoAdesao(
  pedido: AdesaoInput,
  referencia: string,
  totalCentimos: number,
): { assunto: string; texto: string } {
  const texto = [
    `Olá ${primeiroNome(pedido.nome)},`,
    "",
    `Recebemos o seu pedido para ser sócio do ${clube.nome}. Obrigado!`,
    "",
    "O QUE FALTA FAZER",
    "",
    "1. Pagar a primeira quota, por transferência bancária:",
    ...dadosTransferencia(formatarEuros(totalCentimos), referencia),
    "   Ponha a referência no descritivo: é assim que encontramos o seu",
    "   pagamento no extrato.",
    "",
    "2. A Direção confere o pagamento e confirma a sua inscrição por email.",
    "   Pode levar alguns dias.",
    "",
    "O SEU PEDIDO",
    "",
    `   Referência:         ${referencia}`,
    `   Nome:               ${pedido.nome}`,
    `   Data de nascimento: ${formatarData(pedido.dataNascimento)}`,
    `   Telefone:           ${pedido.telefone}`,
    `   Morada:             ${pedido.morada}, ${pedido.codigoPostal} ${pedido.localidade}`,
    pedido.responsavel
      ? `   Encarregado de educação: ${pedido.responsavel}`
      : null,
    "",
    "Se algum dado estiver errado, responda a este email com a correção.",
    ...assinatura,
  ].filter((l) => l !== null);

  return {
    assunto: `Recebemos o seu pedido de adesão (${referencia})`,
    texto: texto.join("\n"),
  };
}

/** O email de confirmação de um aviso de quota paga. */
export function emailConfirmacaoQuota(
  aviso: PagamentoQuotaInput,
  referencia: string,
  totalCentimos: number,
  comComprovativo: boolean,
): { assunto: string; texto: string } {
  const anos =
    aviso.anos.length === 1
      ? `a quota de ${aviso.anos[0]}`
      : `as quotas de ${aviso.anos.slice(0, -1).join(", ")} e ${aviso.anos.at(-1)}`;

  const texto = [
    `Olá ${primeiroNome(aviso.nome)},`,
    "",
    `Recebemos o seu aviso de que pagou ${anos}, ${formatarEuros(totalCentimos)}, por transferência a ${formatarData(aviso.dataPagamento)}. Obrigado!`,
    "",
    "O QUE ACONTECE AGORA",
    "",
    "1. A tesouraria confere a transferência no extrato do banco.",
    "2. Depois, envia-lhe o recibo por email. Pode levar alguns dias.",
    "",
    "Este email ainda não é o recibo.",
    "",
    comComprovativo
      ? "Recebemos também o comprovativo que juntou."
      : "Não juntou o comprovativo. Não é obrigatório, mas se o tiver, responda a este email com ele: ajuda a encontrar o pagamento.",
    "",
    `Referência do aviso: ${referencia}`,
    ...assinatura,
  ];

  return {
    assunto: `Recebemos o seu aviso de pagamento (${referencia})`,
    texto: texto.join("\n"),
  };
}

/** Manda a confirmação a quem fez o pedido. Devolve `true` se saiu. */
export async function enviarConfirmacao(
  para: string,
  email: { assunto: string; texto: string },
): Promise<boolean> {
  return enviarEmail({
    para,
    assunto: email.assunto,
    texto: email.texto,
    responderA: clube.contactos.email,
  });
}
