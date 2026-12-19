import { NextResponse } from "next/server";
import { errosPorCampo, pedidoPatrocinioSchema } from "@/lib/schemas";
import { registarPedidoPatrocinio } from "@/lib/pedidos";
import { porteiro } from "@/lib/porteiro";

/**
 * Patrocínio: uma empresa pede as condições para estar no boné. Segue por
 * email para o endereço geral; se o email não sair, a resposta diz
 * `entregue: false` e o formulário oferece o envio pelo email da empresa.
 */
export async function POST(request: Request) {
  const parado = await porteiro(request, "patrocinio", 8_000);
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

  const resultado = pedidoPatrocinioSchema.safeParse(json);
  if (!resultado.success) {
    return NextResponse.json(
      { ok: false, erros: errosPorCampo(resultado.error) },
      { status: 422 },
    );
  }

  const entregue = await registarPedidoPatrocinio(resultado.data);
  return NextResponse.json({ ok: true, entregue });
}
