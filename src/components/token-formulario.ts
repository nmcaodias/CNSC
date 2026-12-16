"use client";

import { useCallback, useEffect, useState } from "react";

/** Pede um token ao servidor; `null` se não conseguir (sem rede, por exemplo). */
async function pedirToken(formulario: string): Promise<string | null> {
  try {
    const resposta = await fetch(`/api/formulario?f=${formulario}`, {
      cache: "no-store",
    });
    const json = (await resposta.json()) as { ok: boolean; token?: string };
    return json.ok && json.token ? json.token : null;
  } catch {
    // O envio vai falhar com uma mensagem a pedir para tentar outra vez,
    // e aí pede-se de novo.
    return null;
  }
}

/**
 * Pede ao servidor o token com a hora ao abrir o formulário (ver
 * `src/lib/protecao.ts`). `renovar` pede outro, quando o servidor diz que
 * o token já não serve; o que a pessoa escreveu fica onde está.
 */
export function useTokenFormulario(formulario: "adesao" | "quotas") {
  const [token, setToken] = useState("");

  useEffect(() => {
    let ativo = true;
    void pedirToken(formulario).then((t) => {
      if (ativo && t) setToken(t);
    });
    return () => {
      ativo = false;
    };
  }, [formulario]);

  const renovar = useCallback(async () => {
    const t = await pedirToken(formulario);
    if (t) setToken(t);
  }, [formulario]);

  return { token, renovar };
}
