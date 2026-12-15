import { NextResponse } from "next/server";
import { errosPorCampo, sugestaoSchema } from "@/lib/schemas";
import { registarSugestao } from "@/lib/pedidos";
import { dentroDoLimite, quemPede } from "@/lib/limite";

/**
 * Caixa de sugestões. A sugestão segue por email para o endereço geral.
 * Se o email não sair, a resposta diz `entregue: false` e o formulário
 * abre o programa de email do visitante com o texto já escrito: ninguém
 * fica a pensar que a sugestão chegou sem ter chegado.
 */
export async function POST(request: Request) {
  if (!dentroDoLimite(`sugestoes:${quemPede(request)}`)) {
    return NextResponse.json(
      {
        ok: false,
        mensagem:
          "Recebemos várias sugestões seguidas deste endereço. Espere uns minutos e tente de novo.",
      },
      { status: 429 },
    );
  }

  if (Number(request.headers.get("content-length") ?? 0) > 10_000) {
    return NextResponse.json(
      { ok: false, mensagem: "A sugestão é demasiado longa." },
      { status: 413 },
    );
  }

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

  const resultado = sugestaoSchema.safeParse(json);
  if (!resultado.success) {
    return NextResponse.json(
      { ok: false, erros: errosPorCampo(resultado.error) },
      { status: 422 },
    );
  }

  const entregue = await registarSugestao(resultado.data);
  return NextResponse.json({ ok: true, entregue });
}
