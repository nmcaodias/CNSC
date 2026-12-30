"use client";

import { useEffect, useRef } from "react";

/**
 * Depois de um envio recusado, leva a pessoa ao aviso ou ao primeiro campo por
 * corrigir. Corre num efeito porque só depois de desenhados é que existem.
 */
export function useIrAoErro(
  erros: Record<string, string>,
  mensagem: string | null,
) {
  const formulario = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!mensagem && Object.keys(erros).length === 0) return;
    const campo = formulario.current?.querySelector<HTMLElement>(
      '[aria-invalid="true"]',
    );
    const alvo =
      campo ?? formulario.current?.querySelector<HTMLElement>('[role="alert"]');
    alvo?.scrollIntoView({ block: "center" });
    campo?.focus({ preventScroll: true });
  }, [erros, mensagem]);

  return formulario;
}
