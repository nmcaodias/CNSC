"use client";

import Image, { type StaticImageData } from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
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
  /** As fotografias do Drive sem tema reconhecido só aparecem em "Todos". */
  tema?: Tema;
};

type Ano = number | "sem" | "todos";

const nomeDoAno = (a: Ano) =>
  a === "sem" ? "Sem data" : a === "todos" ? "Todos" : String(a);

const anoDe = (f: FotoGaleria): Exclude<Ano, "todos"> => f.ano ?? "sem";

// O endereço não muda sem a galeria saber: não há nada a que subscrever.
const semSubscricao = () => () => {};

const plural = (n: number) => `${n} ${n === 1 ? "fotografia" : "fotografias"}`;

/**
 * Galeria com filtros por ano e por tema, fotografias na sua proporção real
 * (em filas justificadas, sem cortes) e um visor em ecrã grande.
 *
 * Os filtros ficam no endereço (?ano=2021&tema=remo), para se poder partilhar
 * uma escolha. O visor é um <dialog> nativo: fecha com Esc e devolve o foco
 * ao botão que o abriu. As setas ← → passam de fotografia em fotografia,
 * dentro do que está filtrado.
 */
export function Galeria({ fotos }: { fotos: readonly FotoGaleria[] }) {
  // Anos com fotografias, do mais recente para o mais antigo; "Sem data" no fim.
  const anos = useMemo(() => {
    const comAno = [
      ...new Set(fotos.flatMap((f) => (f.ano ? [f.ano] : []))),
    ].sort((a, b) => b - a);
    return [
      ...comAno,
      ...(fotos.some((f) => !f.ano) ? (["sem"] as const) : []),
    ] as Exclude<Ano, "todos">[];
  }, [fotos]);

  // A escolha começa pelo endereço (?ano=2021&tema=remo), que só se lê no
  // navegador; depois de um clique, manda o clique.
  const busca = useSyncExternalStore(
    semSubscricao,
    () => window.location.search,
    () => "",
  );
  const [escolha, setEscolha] = useState<{ ano: Ano; tema: Tema | "todos" }>();

  const doEndereco = () => {
    const q = new URLSearchParams(busca);
    const a = q.get("ano");
    const t = q.get("tema");
    return {
      ano:
        a === "todos" || a === "sem"
          ? (a as Ano)
          : a && anos.includes(Number(a))
            ? Number(a)
            : (anos[0] ?? "todos"),
      tema: t && t in temas ? (t as Tema) : ("todos" as const),
    };
  };
  const { ano, tema } = escolha ?? doEndereco();

  const escolher = (novoAno: Ano, novoTema: Tema | "todos") => {
    setEscolha({ ano: novoAno, tema: novoTema });
    const q = new URLSearchParams();
    if (novoAno !== anos[0]) q.set("ano", String(novoAno));
    if (novoTema !== "todos") q.set("tema", novoTema);
    const texto = q.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${texto ? `?${texto}` : ""}`,
    );
  };

  const doAno = fotos.filter((f) => ano === "todos" || anoDe(f) === ano);
  const contagem = (t: Tema) => doAno.filter((f) => f.tema === t).length;
  const visiveis = doAno.filter((f) => tema === "todos" || f.tema === tema);

  // Em "Todos", as fotografias continuam arrumadas por ano.
  const grupos =
    ano === "todos"
      ? anos
          .map((a) => ({
            ano: a,
            fotos: visiveis.filter((f) => anoDe(f) === a),
          }))
          .filter((g) => g.fotos.length > 0)
      : [{ ano, fotos: visiveis }];
  const ordem = grupos.flatMap((g) => g.fotos);

  return (
    <>
      <div className="flex flex-col gap-4 border-b border-tinta-200 pb-8">
        <Filtro rotulo="Ano">
          {[...anos, "todos" as const].map((a) => (
            <Pastilha
              key={a}
              ativa={a === ano}
              onClick={() => {
                // Se o tema escolhido não existe nesse ano, larga-se o tema.
                const temNoAno = fotos.some(
                  (f) =>
                    (a === "todos" || anoDe(f) === a) &&
                    (tema === "todos" || f.tema === tema),
                );
                escolher(a, temNoAno ? tema : "todos");
              }}
            >
              {nomeDoAno(a)}
            </Pastilha>
          ))}
        </Filtro>
        <Filtro rotulo="Tema">
          <Pastilha
            ativa={tema === "todos"}
            onClick={() => escolher(ano, "todos")}
          >
            Todos
          </Pastilha>
          {(Object.keys(temas) as Tema[])
            .filter((t) => contagem(t) > 0 || t === tema)
            .map((t) => (
              <Pastilha
                key={t}
                ativa={t === tema}
                onClick={() => escolher(ano, t)}
                conta={contagem(t)}
              >
                {temas[t]}
              </Pastilha>
            ))}
        </Filtro>
      </div>

      <p aria-live="polite" className="sr-only">
        {plural(ordem.length)}
      </p>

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
        <section key={g.ano} className="mt-12 first-of-type:mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-4xl font-medium tracking-tight tabular-nums text-tinta-950 sm:text-5xl">
              {nomeDoAno(g.ano)}
            </h2>
            <span className="numeral">{plural(g.fotos.length)}</span>
          </div>
          {g.ano === "sem" && (
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-tinta-500">
              Fotografias do arquivo do clube cuja data ainda não conseguimos
              fixar. Se souber de que ano é alguma delas, diga-nos.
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
              const i = ordem.indexOf(f);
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
                      sizes="(min-width: 1024px) 28rem, (min-width: 640px) 22rem, 60vw"
                      placeholder={typeof f.src === "string" ? "empty" : "blur"}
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

      {total === 0 && (
        <p className="mt-10 text-tinta-500">
          Não há fotografias com esta escolha.
        </p>
      )}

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
              placeholder={typeof foto.src === "string" ? "empty" : "blur"}
              sizes="92vw"
              className="max-h-[74vh] w-full object-contain"
            />

            <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-4 text-white">
              <span className="min-w-0 text-[0.9375rem] text-white/75">
                {foto.legenda && (
                  <span className="text-white">{foto.legenda} · </span>
                )}
                {[foto.ano, foto.tema && temas[foto.tema]]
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

function Filtro({
  rotulo,
  children,
}: {
  rotulo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className="rotulo w-14 shrink-0 pt-2.5">{rotulo}</span>
      {/* No telemóvel as pastilhas deslizam numa linha; no ecrã largo partem. */}
      <div
        role="group"
        aria-label={rotulo}
        className="-mr-5 flex min-w-0 gap-2 overflow-x-auto pr-5 [scrollbar-width:none] sm:mr-0 sm:flex-wrap sm:overflow-visible sm:pr-0"
      >
        {children}
      </div>
    </div>
  );
}

function Pastilha({
  ativa,
  onClick,
  conta,
  children,
}: {
  ativa: boolean;
  onClick: () => void;
  conta?: number;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={ativa}
      onClick={onClick}
      className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[0.9375rem] tabular-nums transition-colors ${
        ativa
          ? "border-tinta-950 bg-tinta-950 text-papel"
          : "border-tinta-200 text-tinta-600 hover:border-tinta-400 hover:text-tinta-950"
      }`}
    >
      {children}
      {conta !== undefined && (
        <span
          className={`ml-1.5 ${ativa ? "text-papel/70" : "text-tinta-400"}`}
        >
          {conta}
        </span>
      )}
    </button>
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
