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
 * A função é chamada depois da validação. O pagamento é por transferência:
 * a referência do pedido vai no descritivo, para o tesoureiro a encontrar
 * no extrato.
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

/** Referência interna legível, para o clube cruzar com o extrato do banco. */
export function gerarReferencia(prefixo: "AD" | "MS"): string {
  const agora = new Date();
  const data = agora.toISOString().slice(2, 10).replace(/-/g, "");
  const aleatorio = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefixo}-${data}-${aleatorio}`;
}
