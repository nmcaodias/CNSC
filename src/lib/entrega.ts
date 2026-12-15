import "server-only";
import { clube } from "@/content/clube";

/**
 * ENTREGA AO CLUBE
 *
 * Manda para o email geral do clube o que chega pelos formulários do site
 * (pedidos de adesão e caixa de sugestões).
 *
 * Usa o serviço Resend, com duas variáveis de ambiente:
 *
 *   RESEND_API_KEY   a chave da conta do clube em resend.com
 *   EMAIL_REMETENTE  o remetente, num domínio verificado nessa conta,
 *                    por exemplo "Site do CNSC <site@clubenauticosantacruz.pt>"
 *
 * Sem elas, nada é enviado e a função devolve `false`: quem a chama decide
 * o que dizer ao visitante. Nunca se diz "recebemos" sem ter entregado.
 */
export async function entregarAoClube({
  assunto,
  texto,
  responderA,
}: {
  assunto: string;
  texto: string;
  /** Email de quem escreveu, para o clube responder com um clique. */
  responderA?: string;
}): Promise<boolean> {
  const chave = process.env.RESEND_API_KEY;
  const remetente = process.env.EMAIL_REMETENTE;
  if (!chave || !remetente) return false;

  try {
    const resposta = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${chave}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: remetente,
        to: [clube.contactos.email],
        subject: assunto,
        text: texto,
        ...(responderA ? { reply_to: responderA } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!resposta.ok) {
      console.error("[entrega] o serviço de email recusou", resposta.status);
      return false;
    }
    return true;
  } catch (erro) {
    console.error("[entrega] não foi possível enviar", erro);
    return false;
  }
}

/** Há serviço de email configurado? */
export const haEntrega = () =>
  Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_REMETENTE);
