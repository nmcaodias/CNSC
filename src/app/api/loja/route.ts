import { NextResponse } from "next/server";
import { errosPorCampo, reservaSchema } from "@/lib/schemas";
import { registarReserva } from "@/lib/pedidos";
import { porteiro } from "@/lib/porteiro";

/**
 * Loja do clube: reserva de um artigo, ainda sem preço. Segue por email
 * para o endereço geral, como a caixa de sugestões; se o email não sair,
 * a resposta diz `entregue: false` e o formulário oferece o envio pelo
 * email do visitante.
 */
export async function POST(request: Request) {
  const parado = await porteiro(request, "loja", 5_000);
  if (parado) return parado;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, mensagem: "Pedido inválido." },
      { status: 400 },
    );
  }

  // Campo-armadilha, como no pedido de adesão.
  if (
    typeof json === "object" &&
    json !== null &&
    "sitio" in json &&
    json.sitio
  ) {
    return NextResponse.json({ ok: true, entregue: false });
  }

  const resultado = reservaSchema.safeParse(json);
  if (!resultado.success) {
    return NextResponse.json(
      { ok: false, erros: errosPorCampo(resultado.error) },
      { status: 422 },
    );
  }

  const entregue = await registarReserva(resultado.data);
  return NextResponse.json({ ok: true, entregue });
}
