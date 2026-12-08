import Stripe from "stripe";

/**
 * Cliente Stripe do servidor.
 *
 * A chave vive em STRIPE_SECRET_KEY e nunca é exposta ao browser.
 * Se a chave não estiver definida (por exemplo, em desenvolvimento antes de
 * o clube ter conta Stripe), devolvemos `null`: as rotas de pagamento
 * respondem com uma mensagem clara e o site mostra as instruções de
 * pagamento por transferência bancária como alternativa.
 */
let cliente: Stripe | null | undefined;

export function getStripe(): Stripe | null {
  if (cliente !== undefined) return cliente;

  const chave = process.env.STRIPE_SECRET_KEY;
  cliente = chave ? new Stripe(chave) : null;
  return cliente;
}

export function stripeConfigurado(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

/**
 * Métodos de pagamento oferecidos no checkout.
 *
 * `allowed_payment_method_types` filtra o conjunto que a Stripe calcula
 * dinamicamente, pelo que estes métodos só aparecem se também estiverem
 * ativos no Dashboard da conta. Limites a ter em conta: MB WAY aceita de
 * 0,50 € a 5000 €; Multibanco de 0,50 € a 99 999 €. A confirmação de
 * Multibanco é diferida — o sócio recebe entidade e referência e paga
 * depois, pelo que o pagamento só fica fechado no webhook.
 */
export const METODOS_PAGAMENTO = [
  "card",
  "mb_way",
  "multibanco",
] as const satisfies readonly Stripe.Checkout.SessionCreateParams.AllowedPaymentMethodType[];

/** Limite superior do MB WAY, em cêntimos. Acima disto a Stripe não o oferece. */
export const LIMITE_MBWAY_CENTIMOS = 500_000;

export function urlBase(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "http://localhost:3000"
  );
}
