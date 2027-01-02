"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Partilhar uma notícia. São ligações simples para cada rede: não carregam
 * nada do Facebook nem do WhatsApp nesta página, por isso ninguém é seguido
 * por a ler. O botão "Mais" abre a janela de partilha do telemóvel
 * (Instagram, mensagens, email) e só aparece onde ela existe.
 */

const botao =
  "inline-flex min-h-11 items-center gap-2.5 rounded-full border border-tinta-300 px-4 text-[0.9375rem] font-medium text-tinta-950 transition-colors hover:border-tinta-950";

const naoMuda = () => () => {};

export function Partilhar({
  titulo,
  url,
  facebook,
  whatsapp,
  rotulo = "Partilhar",
  className = "",
}: {
  titulo: string;
  url: string;
  facebook: string;
  whatsapp: string;
  rotulo?: string;
  className?: string;
}) {
  const [estado, setEstado] = useState<"" | "copiada" | "falhou">("");
  const relogio = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(relogio.current), []);

  // No servidor não se sabe se o aparelho tem janela de partilha.
  const temJanela = useSyncExternalStore(
    naoMuda,
    () => typeof navigator.share === "function",
    () => false,
  );

  async function copiar() {
    try {
      await navigator.clipboard.writeText(url);
      setEstado("copiada");
    } catch {
      setEstado("falhou");
    }
    clearTimeout(relogio.current);
    relogio.current = setTimeout(() => setEstado(""), 4000);
  }

  return (
    <div
      role="group"
      aria-label="Partilhar esta notícia"
      className={`flex flex-wrap items-center gap-2 ${className}`}
    >
      <span className="rotulo mr-2 basis-full sm:basis-auto">{rotulo}</span>
      <a
        href={facebook}
        target="_blank"
        rel="noopener noreferrer"
        className={botao}
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
          className="size-5"
        >
          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
        </svg>
        Facebook
        <span className="sr-only">(abre noutro separador)</span>
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={botao}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="size-5"
        >
          <path d="M3.5 20.5l1.3-4.3A8.6 8.6 0 1 1 8 19.3z" />
          <path d="M9 8.6c-.5 3 3.400 6.900 6.400 6.400l.6-1.700-2-1-.9.9c-1-.4-1.900-1.300-2.300-2.300l.9-.9-1-2z" />
        </svg>
        WhatsApp
        <span className="sr-only">(abre noutro separador)</span>
      </a>
      <button type="button" onClick={copiar} className={botao}>
        {estado === "copiada" ? "Ligação copiada" : "Copiar ligação"}
      </button>
      {temJanela && (
        <button
          type="button"
          // Fechar a janela sem escolher dá erro: não há nada a dizer.
          onClick={() =>
            navigator.share({ title: titulo, url }).catch(() => {})
          }
          className={botao}
        >
          Mais
        </button>
      )}
      <span role="status" className="sr-only">
        {estado === "copiada" ? "Ligação copiada." : ""}
      </span>
      {estado === "falhou" && (
        <span className="text-sm text-tinta-500">
          Não foi possível copiar. Copie o endereço no cimo do navegador.
        </span>
      )}
    </div>
  );
}
