import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";

/**
 * Webhook da Stripe.
 *
 * Eventos tratados:
 *  • checkout.session.completed — pagamento concluído (cartão, MB WAY) ou,
 *    no caso do Multibanco, referência emitida e à espera de pagamento;
 *  • checkout.session.async_payment_succeeded — Multibanco finalmente pago;
 *  • checkout.session.async_payment_failed — Multibanco não pago a tempo;
 *  • checkout.session.expired — o sócio abandonou o checkout.
 *
 * Configuração:
 *  1. No Dashboard da Stripe, crie um endpoint para `/api/stripe/webhook`.
 *  2. Guarde o signing secret em STRIPE_WEBHOOK_SECRET.
 *  3. Em desenvolvimento: `stripe listen --forward-to localhost:3000/api/stripe/webhook`.
 *
 * ⚠️ POR LIGAR: as funções abaixo só escrevem no log. Ligue-as ao destino
 * definitivo (email para a direção, base de dados de sócios, recibo).
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  const segredo = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !segredo) {
    console.warn("[webhook] recebido sem STRIPE_SECRET_KEY/STRIPE_WEBHOOK_SECRET");
    return NextResponse.json(
      { recebido: false, motivo: "webhook não configurado" },
      { status: 503 },
    );
  }

  const assinatura = request.headers.get("stripe-signature");
  if (!assinatura) {
    return NextResponse.json({ erro: "sem assinatura" }, { status: 400 });
  }

  // A verificação da assinatura exige o corpo tal como chegou, sem parsing.
  const corpo = await request.text();

  let evento: Stripe.Event;
  try {
    evento = await stripe.webhooks.constructEventAsync(
      corpo,
      assinatura,
      segredo,
    );
  } catch (erro) {
    console.error("[webhook] assinatura inválida", erro);
    return NextResponse.json({ erro: "assinatura inválida" }, { status: 400 });
  }

  switch (evento.type) {
    case "checkout.session.completed": {
      const sessao = evento.data.object;
      if (sessao.payment_status === "paid") {
        await pagamentoConfirmado(sessao);
      } else {
        // Típico do Multibanco: referência emitida, pagamento ainda por fazer.
        await pagamentoPendente(sessao);
      }
      break;
    }

    case "checkout.session.async_payment_succeeded":
      await pagamentoConfirmado(evento.data.object);
      break;

    case "checkout.session.async_payment_failed":
      await pagamentoFalhado(evento.data.object);
      break;

    case "checkout.session.expired":
      console.info("[webhook] checkout abandonado", {
        referencia: evento.data.object.metadata?.referencia,
      });
      break;

    default:
      // Eventos não tratados são aceites na mesma, para a Stripe não repetir.
      break;
  }

  return NextResponse.json({ recebido: true });
}

async function pagamentoConfirmado(sessao: Stripe.Checkout.Session) {
  console.info("[webhook] pagamento confirmado", {
    tipo: sessao.metadata?.tipo,
    referencia: sessao.metadata?.referencia,
    nome: sessao.metadata?.nome,
    email: sessao.customer_details?.email,
    totalCentimos: sessao.amount_total,
    anos: sessao.metadata?.anos,
  });
  // POR LIGAR: marcar a quota como paga, enviar recibo, avisar a direção.
}

async function pagamentoPendente(sessao: Stripe.Checkout.Session) {
  console.info("[webhook] pagamento à espera (Multibanco)", {
    referencia: sessao.metadata?.referencia,
    email: sessao.customer_details?.email,
  });
  // POR LIGAR: registar como pendente para a direção acompanhar.
}

async function pagamentoFalhado(sessao: Stripe.Checkout.Session) {
  console.warn("[webhook] pagamento não concluído", {
    referencia: sessao.metadata?.referencia,
    email: sessao.customer_details?.email,
  });
  // POR LIGAR: avisar o sócio de que a referência expirou.
}
