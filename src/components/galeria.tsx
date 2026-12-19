"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { temas, type Tema } from "@/content/fotos";

/** Uma fotografia da galeria: do site (`src/fotos/`) ou da pasta do Drive. */
export type FotoGaleria = {
  id: string;
  src: StaticImageData | string;
  largura: number;
  altura: number;
  alt: string;
  legenda?: string;
  ano?: number;
  /** O tema aparece na legenda do visor, quando se conhece. */
  tema?: Tema;
};

type Ano = number | "sem";

const nomeDoAno = (a: Ano) => (a === "sem" ? "Outros anos" : String(a));

/**
 * A galeria arruma por ano só a partir de 2026, o primeiro ano com as datas
 * confirmadas. Tudo o que é de antes, ou não tem ano, fica em "Outros anos":
 * vale mais juntar do que pôr uma fotografia no ano errado. Daqui para a
 * frente, cada ano novo entra sozinho.
 */
export const PRIMEIRO_ANO = 2026;

const anoConfirmado = (f: FotoGaleria) =>
  f.ano !== undefined && f.ano >= PRIMEIRO_ANO ? f.ano : undefined;

const anoDe = (f: FotoGaleria): Ano => anoConfirmado(f) ?? "sem";

/**
 * Altura de cada fila de fotografias, em rem, por largura do ecrã. Têm de
 * ser as mesmas do `--fila` na lista da `Grelha`.
 */
const FILA = { base: 6.5, sm: 11, lg: 14 };

/**
 * O `sizes` de cada miniatura: a largura com que vai aparecer, que é a
 * altura da fila vezes a proporção da fotografia. Com um `sizes` igual para
 * todas, as fotografias ao alto vinham com o dobro dos píxeis precisos. A
 * folga de 25% cobre o que as filas esticam para chegar à margem.
 */
const tamanhos = (r: number) => {
  const largura = (fila: number) => `${Math.ceil(fila * r * 1.25)}rem`;
  return `(min-width: 1024px) ${largura(FILA.lg)}, (min-width: 640px) ${largura(FILA.sm)}, min(100vw, ${largura(FILA.base)})`;
};

const plural = (n: number) => `${n} ${n === 1 ? "fotografia" : "fotografias"}`;

/**
 * Galeria: todas as fotografias de seguida, arrumadas por ano, na sua
 * proporção real (em filas justificadas, sem cortes) e com um visor em ecrã
 * grande.
 *
 * Não há filtros: vê-se tudo de uma vez, como num álbum. Os anos, em cima,
 * são ligações para a secção de cada ano. O visor é um <dialog> nativo:
 * fecha com Esc e devolve o foco ao botão que o abriu. As setas ← → passam
 * de fotografia em fotografia.
 */
export function Galeria({ fotos }: { fotos: readonly FotoGaleria[] }) {
  // Anos com fotografias, do mais recente para o mais antigo; sem ano no fim.
  const grupos = useMemo(() => {
    const comAno = [
      ...new Set(
        fotos.flatMap((f) => {
          const a = anoConfirmado(f);
          return a ? [a] : [];
        }),
      ),
    ].sort((a, b) => b - a);
    const anos: Ano[] = [
      ...comAno,
      ...(fotos.some((f) => !anoConfirmado(f)) ? (["sem"] as const) : []),
    ];
    return anos.map((ano) => ({
      ano,
      fotos: fotos.filter((f) => anoDe(f) === ano),
    }));
  }, [fotos]);
  const ordem = useMemo(() => grupos.flatMap((g) => g.fotos), [grupos]);

  return (
    <>
      {grupos.length > 1 && (
        <nav
          aria-label="Anos"
          className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-tinta-200 pb-6"
        >
          <span className="rotulo">{plural(ordem.length)}</span>
          {grupos.map((g) => (
            <a
              key={g.ano}
              href={`#ano-${g.ano}`}
              className="text-[0.9375rem] tabular-nums text-tinta-600 underline-offset-4 hover:text-tinta-950 hover:underline"
            >
              {nomeDoAno(g.ano)}
            </a>
          ))}
        </nav>
      )}

      <Grelha grupos={grupos} ordem={ordem} />
    </>
  );
}

function Grelha({
  grupos,
  ordem,
}: {
  grupos: { ano: Ano; fotos: FotoGaleria[] }[];
  ordem: FotoGaleria[];
}) {
  const [aberta, setAberta] = useState<number | null>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  // Proporções acertadas no navegador: uma foto do Drive tirada ao alto pode
  // vir do Drive com os lados trocados.
  const [acertos, setAcertos] = useState<Record<string, number>>({});

  const mostrar = useCallback((i: number) => {
    setAberta(i);
    dialogo.current?.showModal();
  }, []);

  const fechar = useCallback(() => {
    dialogo.current?.close();
    setAberta(null);
  }, []);

  const total = ordem.length;
  const indice = useMemo(
    () => new Map(ordem.map((f, i) => [f, i])),
    [ordem],
  );
  const andar = useCallback(
    (passo: number) =>
      setAberta((i) => (i === null ? null : (i + passo + total) % total)),
    [total],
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

  const foto = aberta === null ? null : ordem[aberta];

  return (
    <>
      {grupos.map((g) => (
        <section
          key={g.ano}
          id={`ano-${g.ano}`}
          className="mt-12 scroll-mt-24 first-of-type:mt-10"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-4xl font-medium tracking-tight tabular-nums text-tinta-950 sm:text-5xl">
              {nomeDoAno(g.ano)}
            </h2>
            <span className="numeral">{plural(g.fotos.length)}</span>
          </div>
          {g.ano === "sem" && (
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-tinta-500">
              Fotografias de anos anteriores a {PRIMEIRO_ANO}, de que ainda não
              confirmámos o ano. Se souber de quando é alguma, diga-nos.
            </p>
          )}

          {/*
            Filas justificadas só com CSS: cada foto cresce na proporção da
            sua largura, por isso todas as da mesma fila ficam da mesma
            altura. O ::after come o espaço que sobra na última fila.
          */}
          <ul className="mt-8 flex flex-wrap gap-2 [--fila:6.5rem] after:grow-[999] after:content-[''] sm:gap-3 sm:[--fila:11rem] lg:[--fila:14rem]">
            {g.fotos.map((f) => {
              const r = acertos[f.id] ?? f.largura / f.altura;
              const i = indice.get(f) ?? 0;
              return (
                <li
                  key={f.id}
                  style={{ flexGrow: r, flexBasis: `calc(var(--fila) * ${r})` }}
                >
                  <button
                    type="button"
                    onClick={() => mostrar(i)}
                    style={{ aspectRatio: r }}
                    className="group relative block w-full cursor-pointer overflow-hidden bg-tinta-100"
                  >
                    <Image
                      src={f.src}
                      alt={f.alt}
                      fill
                      quality={60}
                      sizes={tamanhos(r)}
                      onLoad={(e) => {
                        if (typeof f.src !== "string") return;
                        const img = e.currentTarget;
                        const real = img.naturalWidth / img.naturalHeight;
                        if (real && Math.abs(real - r) > 0.05) {
                          setAcertos((a) => ({ ...a, [f.id]: real }));
                        }
                      }}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <dialog
        ref={dialogo}
        onClose={() => setAberta(null)}
        onClick={(e) => {
          // Clique fora da imagem fecha o visor.
          if (e.target === dialogo.current) fechar();
        }}
        // O painel é o próprio <dialog>, a ocupar o ecrã todo: assim o fundo
        // escuro não depende do suporte a ::backdrop.
        className="h-full max-h-none w-full max-w-none bg-noite-950/97 text-white backdrop:bg-noite-950/80"
      >
        {foto && (
          <figure className="mx-auto flex h-full w-[min(92vw,72rem)] flex-col justify-center py-8">
            <Image
              key={foto.id}
              src={foto.src}
              alt={foto.alt}
              width={foto.largura}
              height={foto.altura}
              sizes="92vw"
              className="max-h-[74vh] w-full object-contain"
            />

            <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-4 text-white">
              <span className="min-w-0 text-[0.9375rem] text-white/75">
                {foto.legenda && (
                  <span className="text-white">{foto.legenda} · </span>
                )}
                {[anoConfirmado(foto), foto.tema && temas[foto.tema]]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <Botao rotulo="Anterior" onClick={() => andar(-1)}>
                  ←
                </Botao>
                <span className="numeral !text-white/60">
                  {(aberta ?? 0) + 1} / {total}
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
