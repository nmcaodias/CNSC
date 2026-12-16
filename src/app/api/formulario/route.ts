import { NextResponse } from "next/server";
import { emitirToken } from "@/lib/protecao";
import type { Formulario } from "@/lib/limites";

/**
 * Token com a hora para os formulários (ver `src/lib/protecao.ts`). A
 * página pede-o ao abrir o formulário e devolve-o ao enviar.
 */

const FORMULARIOS: readonly Formulario[] = ["adesao", "quotas"];

export async function GET(request: Request) {
  const f = new URL(request.url).searchParams.get("f");
  if (!FORMULARIOS.includes(f as Formulario)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  return NextResponse.json(
    { ok: true, token: await emitirToken(f as Formulario) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
