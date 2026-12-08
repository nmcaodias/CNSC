import { NextResponse } from "next/server";
import { errosPorCampo, quotaSchema } from "@/lib/schemas";
import { categoriaPorId } from "@/content/quotas";
import { gerarReferencia } from "@/lib/pedidos";
import { METODOS_PAGAMENTO, getStripe, urlBase } from "@/lib/stripe";
import { clube } from "@/content/clube";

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

  const resultado = quotaSchema.safeParse(json);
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

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      {
        ok: false,
        mensagem: `O pagamento online ainda não está ativo. Pode pagar por transferência para o IBAN ${clube.identificacao.iban} e enviar o comprovativo para ${clube.contactos.emailSocios}.`,
      },
      { status: 503 },
    );
  }

  const referencia = gerarReferencia("QT");
  const anos = [...dados.anos].sort((a, b) => a - b);

  const linhas = anos.map((ano) => ({
    quantity: 1,
    price_data: {
      currency: "eur",
      unit_amount: categoria.quotaAnualCentimos,
      product_data: {
        name: `Quota ${ano} · Sócio ${categoria.nome}`,
        description: `${clube.nomeCurto} — quota anual de ${ano}`,
      },
    },
  }));

  const donativoCentimos = Math.round(dados.donativo * 100);
  if (donativoCentimos > 0) {
    linhas.push({
      quantity: 1,
      price_data: {
        currency: "eur",
        unit_amount: donativoCentimos,
        product_data: {
          name: "Donativo ao clube",
          description: `${clube.nomeCurto} — apoio à frota e à Escola de Mar`,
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
        tipo: "quota",
        referencia,
        nome: dados.nome,
        numeroSocio: dados.numeroSocio ?? "",
        categoria: categoria.id,
        anos: anos.join(", "),
        donativoCentimos: String(donativoCentimos),
      },
      success_url: `${urlBase()}/pagamento/sucesso?sessao={CHECKOUT_SESSION_ID}`,
      cancel_url: `${urlBase()}/socios/quotas?cancelado=1`,
    });

    if (!sessao.url) throw new Error("A Stripe não devolveu URL de checkout.");
    return NextResponse.json({ ok: true, url: sessao.url });
  } catch (erro) {
    console.error("[quotas] falha a criar sessão de checkout", erro);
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
