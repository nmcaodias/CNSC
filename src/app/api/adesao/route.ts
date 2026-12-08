import { NextResponse } from "next/server";
import { z } from "zod";
import { adesaoSchema, errosPorCampo } from "@/lib/schemas";
import { categoriaPorId } from "@/content/quotas";
import { gerarReferencia, registarPedidoAdesao } from "@/lib/pedidos";
import { METODOS_PAGAMENTO, getStripe, urlBase } from "@/lib/stripe";
import { clube } from "@/content/clube";

const corpoSchema = adesaoSchema.extend({
  pagarAgora: z.boolean().default(true),
});

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, mensagem: "Pedido inválido." },
      { status: 400 },
    );
  }

  const resultado = corpoSchema.safeParse(json);
  if (!resultado.success) {
    return NextResponse.json(
      { ok: false, erros: errosPorCampo(resultado.error) },
      { status: 422 },
    );
  }

  const dados = resultado.data;
  const categoria = categoriaPorId(dados.categoria);
  if (!categoria) {
    return NextResponse.json(
      { ok: false, erros: { categoria: "Categoria desconhecida." } },
      { status: 422 },
    );
  }

  const referencia = gerarReferencia("AD");

  // Regista o pedido antes do pagamento: assim o clube fica a saber do
  // interesse mesmo que o sócio desista no checkout.
  await registarPedidoAdesao({ ...dados, referencia });

  if (!dados.pagarAgora) {
    return NextResponse.json({ ok: true, semPagamento: true, referencia });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      {
        ok: false,
        mensagem:
          "O pagamento online ainda não está ativo. Escolha «Enviar o pedido e pagar depois» — a direção envia-lhe os dados para transferência.",
      },
      { status: 503 },
    );
  }

  const ano = new Date().getFullYear();
  const linhas = [
    {
      quantity: 1,
      price_data: {
        currency: "eur",
        unit_amount: categoria.quotaAnualCentimos,
        product_data: {
          name: `Quota ${ano} · Sócio ${categoria.nome}`,
          description: `${clube.nomeCurto} — quota anual de ${ano}`,
        },
      },
    },
  ];

  if (categoria.joiaCentimos > 0) {
    linhas.push({
      quantity: 1,
      price_data: {
        currency: "eur",
        unit_amount: categoria.joiaCentimos,
        product_data: {
          name: `Joia de inscrição · Sócio ${categoria.nome}`,
          description: `${clube.nomeCurto} — joia paga uma única vez na adesão`,
        },
      },
    });
  }

  try {
    const sessao = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "pt",
      line_items: linhas,
      allowed_payment_method_types: [...METODOS_PAGAMENTO],
      customer_email: dados.email,
      client_reference_id: referencia,
      metadata: {
        tipo: "adesao",
        referencia,
        nome: dados.nome,
        categoria: categoria.id,
        telefone: dados.telefone,
        nif: dados.nif ?? "",
        modalidades: dados.modalidades.join(", ").slice(0, 490),
      },
      success_url: `${urlBase()}/pagamento/sucesso?sessao={CHECKOUT_SESSION_ID}`,
      cancel_url: `${urlBase()}/socios/adesao?cancelado=1`,
    });

    if (!sessao.url) throw new Error("A Stripe não devolveu URL de checkout.");
    return NextResponse.json({ ok: true, url: sessao.url });
  } catch (erro) {
    console.error("[adesao] falha a criar sessão de checkout", erro);
    return NextResponse.json(
      {
        ok: false,
        mensagem:
          "Não foi possível iniciar o pagamento. Tente de novo dentro de momentos ou contacte o clube.",
      },
      { status: 502 },
    );
  }
}
