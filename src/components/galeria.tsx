"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Foto } from "@/content/fotos";

/**
 * Galeria com visor em ecrã grande.
 *
 * O visor é um <dialog> nativo: fecha com Esc e devolve o foco ao botão que
 * o abriu sem código nosso. As setas ← → passam de fotografia em fotografia.
 */
export function Galeria({ fotos }: { fotos: readonly Foto[] }) {
  const [aberta, setAberta] = useState<number | null>(null);
  const dialogo = useRef<HTMLDialogElement>(null);

  const mostrar = useCallback((i: number) => {
    setAberta(i);
    dialogo.current?.showModal();
  }, []);

  const fechar = useCallback(() => {
    dialogo.current?.close();
    setAberta(null);
  }, []);

  const andar = useCallback(
    (passo: number) =>
      setAberta((i) => (i === null ? null : (i + passo + fotos.length) % fotos.length)),
    [fotos.length],
  );

  useEffect(() => {
    if (aberta === null) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") andar(1);
      if (e.key === "ArrowLeft") andar(-1);
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [aberta, andar]);

  const foto = aberta === null ? null : fotos[aberta];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {fotos.map((f, i) => (
          <li key={f.src.src}>
            <button
              type="button"
              onClick={() => mostrar(i)}
              className="group block w-full cursor-pointer text-left"
            >
              <span className="relative block aspect-square overflow-hidden bg-tinta-100">
                <Image
                  src={f.src}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 1024px) 18rem, 45vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </span>
              {f.legenda && (
                <span className="mt-2 block text-xs leading-relaxed text-tinta-500 group-hover:text-tinta-950">
                  {f.legenda}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogo}
        onClose={() => setAberta(null)}
        onClick={(e) => {
          // Clique fora da imagem fecha o visor.
          if (e.target === dialogo.current) fechar();
        }}
        // O painel é o próprio <dialog>, a ocupar o ecrã todo: assim o fundo
        // escuro não depende do suporte a ::backdrop.
        className="h-full max-h-none w-full max-w-none bg-tinta-950/97 text-white backdrop:bg-tinta-950/80"
      >
        {foto && (
          <figure className="mx-auto flex h-full w-[min(92vw,72rem)] flex-col justify-center py-8">
            <Image
              src={foto.src}
              alt={foto.alt}
              placeholder="blur"
              sizes="92vw"
              className="max-h-[74vh] w-full object-contain"
            />

            <figcaption className="mt-6 flex flex-wrap items-start justify-between gap-x-8 gap-y-4 text-white">
              <span className="max-w-xl text-[0.9375rem] leading-relaxed">
                {foto.legenda ?? foto.alt}
                {foto.credito && (
                  <span className="mt-1 block text-xs text-tinta-400">
                    Foto de {foto.credito.autor} ({foto.credito.licenca})
                  </span>
                )}
              </span>

              <span className="flex shrink-0 items-center gap-2">
                <Botao rotulo="Anterior" onClick={() => andar(-1)}>
                  ←
                </Botao>
                <span className="numeral !text-tinta-400">
                  {(aberta ?? 0) + 1} / {fotos.length}
                </span>
                <Botao rotulo="Seguinte" onClick={() => andar(1)}>
                  →
                </Botao>
                <Botao rotulo="Fechar" onClick={fechar}>
                  ✕
                </Botao>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}

function Botao({
  children,
  rotulo,
  onClick,
}: {
  children: string;
  rotulo: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={rotulo}
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:border-white hover:bg-white/10"
    >
      <span aria-hidden="true">{children}</span>
    </button>
  );
}
