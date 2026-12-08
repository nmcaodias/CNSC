import type { AdesaoInput } from "@/lib/schemas";

/**
 * Registo dos pedidos de adesão.
 *
 * ⚠️ POR LIGAR: nesta versão o pedido é apenas escrito no log do servidor,
 * para que o site funcione sem infraestrutura adicional. Antes de entrar em
 * produção, ligue aqui o destino definitivo — por exemplo:
 *
 *   • enviar email para `clube.contactos.emailSocios` (Resend, Postmark, SMTP);
 *   • gravar numa base de dados (Postgres/Neon, Supabase);
 *   • acrescentar uma linha a uma folha de cálculo do clube.
 *
 * A função é chamada depois da validação e antes de criar a sessão de
 * pagamento, pelo que o pedido fica registado mesmo que o sócio desista
 * no checkout.
 */
export async function registarPedidoAdesao(
  pedido: AdesaoInput & { referencia: string },
): Promise<void> {
  console.info("[adesao] novo pedido de adesão", {
    referencia: pedido.referencia,
    nome: pedido.nome,
    email: pedido.email,
    categoria: pedido.categoria,
    modalidades: pedido.modalidades,
    recebidoEm: new Date().toISOString(),
  });
}

/** Referência interna legível, para o clube cruzar com o extrato da Stripe. */
export function gerarReferencia(prefixo: "AD" | "QT" | "MS"): string {
  const agora = new Date();
  const data = agora.toISOString().slice(2, 10).replace(/-/g, "");
  const aleatorio = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefixo}-${data}-${aleatorio}`;
}
