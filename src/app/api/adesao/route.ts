import { NextResponse } from "next/server";
import { adesaoSchema, errosPorCampo } from "@/lib/schemas";
import { categoriaPorId } from "@/content/quotas";
import { gerarReferencia, registarPedidoAdesao } from "@/lib/pedidos";

/**
 * Pedido de adesão. Regista o pedido e devolve a referência; o pagamento é
 * por transferência bancária, com a referência no descritivo.
 */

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

  const resultado = adesaoSchema.safeParse(json);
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
  await registarPedidoAdesao({ ...dados, referencia });

  return NextResponse.json({
    ok: true,
    referencia,
    totalCentimos: categoria.joiaCentimos + categoria.quotaAnualCentimos,
  });
}
