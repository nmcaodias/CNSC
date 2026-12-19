"use client";

/**
 * O ↻ do rodapé, para quem publica no Drive: o site volta a ler as pastas
 * já, sem esperar pela hora, e a página onde se está recarrega-se com o que
 * mudou. Discreto de propósito.
 */

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function BotaoAtualizar() {
  const router = useRouter();
  const [aPedir, setAPedir] = useState(false);
  const [aRecarregar, recarregar] = useTransition();
  const ocupado = aPedir || aRecarregar;

  async function atualizar() {
    setAPedir(true);
    try {
      await fetch("/api/drive/atualizar", { method: "POST" });
    } finally {
      setAPedir(false);
      recarregar(() => router.refresh());
    }
  }

  return (
    <button
      type="button"
      onClick={atualizar}
      disabled={ocupado}
      title="Atualizar com o Google Drive"
      className="ml-3 cursor-pointer opacity-40 transition-opacity hover:opacity-100 disabled:cursor-wait disabled:opacity-100"
    >
      <span
        aria-hidden="true"
        className={`inline-block ${ocupado ? "animate-spin" : ""}`}
      >
        ↻
      </span>
      <span className="sr-only">
        {ocupado
          ? "A atualizar com o Google Drive"
          : "Atualizar com o Google Drive"}
      </span>
    </button>
  );
}
