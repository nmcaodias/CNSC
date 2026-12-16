import "server-only";
import { NextResponse } from "next/server";
import { verificarVisitante, type Formulario } from "@/lib/limites";
import { mensagemDoToken, mesmaOrigem, verificarToken } from "@/lib/protecao";
import { clube } from "@/content/clube";

/** O endereço de quem pede, tal como o alojamento o passa ao servidor. */
export function quemPede(request: Request): string {
  const encaminhado = request.headers.get("x-forwarded-for");
  return (
    encaminhado?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "desconhecido"
  );
}

/**
 * As verificações que todos os formulários fazem antes de ler os dados,
 * pela ordem mais barata primeiro: origem, tamanho, limite por IP.
 * Devolve a resposta de recusa, ou `null` se o pedido pode seguir.
 */
export async function porteiro(
  request: Request,
  formulario: Formulario,
  maxBytes: number,
): Promise<NextResponse | null> {
  if (!mesmaOrigem(request)) {
    return NextResponse.json(
      {
        ok: false,
        mensagem: `Este formulário só funciona a partir do site. Se o abriu no site e vê esta mensagem, escreva para ${clube.contactos.email}.`,
      },
      { status: 403 },
    );
  }

  if (Number(request.headers.get("content-length") ?? 0) > maxBytes) {
    return NextResponse.json(
      {
        ok: false,
        mensagem:
          formulario === "quotas"
            ? "O comprovativo tem de ter menos de 3 MB."
            : "O pedido é demasiado grande.",
      },
      { status: 413 },
    );
  }

  const veredito = await verificarVisitante(quemPede(request), formulario);
  if (!veredito.ok) {
    return NextResponse.json(
      { ok: false, mensagem: veredito.mensagem },
      { status: 429 },
    );
  }

  return null;
}

/**
 * Verifica o token com a hora. Se não servir, a resposta diz ao formulário
 * para pedir outro (`novoToken`), mantendo o que a pessoa escreveu.
 */
export async function verificarTempo(
  token: unknown,
  formulario: Formulario,
): Promise<NextResponse | null> {
  const estado = await verificarToken(token, formulario);
  if (estado === "ok") return null;
  return NextResponse.json(
    { ok: false, novoToken: true, mensagem: mensagemDoToken[estado] },
    { status: 400 },
  );
}

/** Resposta de recusa com uma mensagem, para os limites seguintes. */
export const recusa = (mensagem: string, status = 429) =>
  NextResponse.json({ ok: false, mensagem }, { status });
