"use client";

import Image from "next/image";
import Link from "@/components/ligacao";
import { useEffect, useRef, useState } from "react";

export type FotoDoCarrossel = { src: string; alt: string };

const INTERVALO = 4500;

/** Avança ou recua uma fotografia; no fim, volta ao princípio. */
function andar(pista: HTMLElement, sentido: 1 | -1) {
  const primeira = pista.firstElementChild as HTMLElement | null;
  if (!primeira) return;
  const passo =
    primeira.offsetWidth + parseFloat(getComputedStyle(pista).columnGap || "0");
  const noFim = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 8;
  const noInicio = pista.scrollLeft <= 8;
  if (sentido === 1 && noFim) pista.scrollTo({ left: 0, behavior: "smooth" });
  else if (sentido === -1 && noInicio)
    pista.scrollTo({ left: pista.scrollWidth, behavior: "smooth" });
  else pista.scrollBy({ left: sentido * passo, behavior: "smooth" });
}

function baralhar<T>(lista: readonly T[]) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/**
 * Carrossel de fotografias tiradas à sorte da galeria. O servidor mostra as
 * primeiras; depois de a página carregar, sorteia outras, para que mudem a
 * cada visita. Passa sozinho, para quando o rato ou o teclado estão em cima
 * dele e respeita quem pediu menos movimento.
 */
export function Carrossel({
  fotos,
  quantas = 12,
  href = "/galeria",
}: {
  fotos: readonly FotoDoCarrossel[];
  quantas?: number;
  href?: string;
}) {
  const caixa = useRef<HTMLDivElement>(null);
  const pista = useRef<HTMLUListElement>(null);
  const [mostradas, setMostradas] = useState(() => fotos.slice(0, quantas));

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMostradas(baralhar(fotos).slice(0, quantas));
      pista.current?.scrollTo({ left: 0 });
    });
    return () => cancelAnimationFrame(id);
  }, [fotos, quantas]);

  useEffect(() => {
    const c = caixa.current;
    if (!c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let parado = false;
    const parar = () => (parado = true);
    const retomar = () => (parado = false);
    c.addEventListener("pointerenter", parar);
    c.addEventListener("pointerleave", retomar);
    c.addEventListener("focusin", parar);
    c.addEventListener("focusout", retomar);
    const id = setInterval(() => {
      if (!parado && !document.hidden && pista.current) andar(pista.current, 1);
    }, INTERVALO);
    return () => {
      clearInterval(id);
      c.removeEventListener("pointerenter", parar);
      c.removeEventListener("pointerleave", retomar);
      c.removeEventListener("focusin", parar);
      c.removeEventListener("focusout", retomar);
    };
  }, []);

  const botao =
    "grid size-11 place-items-center rounded-full border border-tinta-300 text-tinta-900 transition-colors hover:border-tinta-950 hover:bg-tinta-950 hover:text-papel";

  return (
    <div ref={caixa} data-carrossel>
      <ul
        ref={pista}
        data-carrossel-pista
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
      >
        {mostradas.map((f) => (
          <li
            key={f.src}
            className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-2rem)/3)]"
          >
            <Link
              href={href}
              tabIndex={-1}
              className="relative block aspect-[4/3] overflow-hidden bg-tinta-100"
            >
              <Image
                src={f.src}
                alt={f.alt}
                fill
                sizes="(min-width: 1024px) 26rem, (min-width: 640px) 46vw, 82vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          data-carrossel-passo="-1"
          aria-label="Fotografia anterior"
          className={botao}
          onClick={() => pista.current && andar(pista.current, -1)}
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          data-carrossel-passo="1"
          aria-label="Fotografia seguinte"
          className={botao}
          onClick={() => pista.current && andar(pista.current, 1)}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
