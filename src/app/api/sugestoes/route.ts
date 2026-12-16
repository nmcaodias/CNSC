import { NextResponse } from "next/server";
import { errosPorCampo, sugestaoSchema } from "@/lib/schemas";
import { registarSugestao } from "@/lib/pedidos";
import { porteiro } from "@/lib/porteiro";

/**
 * Caixa de sugestões. A sugestão segue por email para o endereço geral.
 * Se o email não sair, a resposta diz `entregue: false` e o formulário
 * abre o programa de email do visitante com o texto já escrito: ninguém
 * fica a pensar que a sugestão chegou sem ter chegado.
 */
export async function POST(request: Request) {
  // Origem, tamanho e limite por IP (ver `src/lib/porteiro.ts`).
  const parado = await porteiro(request, "sugestoes", 10_000);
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
