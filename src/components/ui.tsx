import Link from "@/components/ligacao";
import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import { fotos, type NomeFoto } from "@/content/fotos";

/**
 * Cabeçalho de página: rótulo pequeno, título grande e um subtítulo curto,
 * separados do conteúdo por um filete fino.
 *
 * Com `foto`, ganha uma fotografia de fundo e o texto passa a branco. É
 * mais baixo do que a capa da página inicial de propósito: a capa é a
 * entrada do site e deve continuar a ser a única imagem a toda a altura.
 * O véu escuro é o que garante o contraste; ao trocar a fotografia por
 * uma mais clara, confirme que o título continua legível.
 */
export function PageHeader({
  sobretitulo,
  titulo,
  descricao,
  foto,
  retrato,
}: {
  sobretitulo?: string;
  titulo: string;
  descricao?: string;
  /** Fotografia de fundo, a toda a largura. */
  foto?: NomeFoto;
  /** Fotografia ao alto, ao lado do texto (em vez de fundo). */
  retrato?: NomeFoto;
}) {
  if (foto) {
    const f = fotos[foto];
    return (
      <header className="relative isolate flex min-h-[22rem] items-end overflow-hidden bg-noite-950 text-white sm:min-h-[30rem]">
        <Image
          src={f.src}
          alt=""
          fill
          sizes="100vw"
          priority
          placeholder="blur"
          className="absolute inset-0 -z-20 object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-noite-950/92 via-noite-950/70 to-noite-950/45"
        />
        <div className="container-page pt-28 pb-14 sm:pt-36 sm:pb-20">
          {sobretitulo && (
            <p className="rotulo !text-white/70">{sobretitulo}</p>
          )}
          <h1 className="mt-5 max-w-4xl text-[2.5rem] leading-[1.05] text-white sm:text-6xl">
            {titulo}
          </h1>
          {descricao && (
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
              {descricao}
            </p>
          )}
        </div>
      </header>
    );
  }

  const texto = (
    <div>
      {sobretitulo && <p className="rotulo">{sobretitulo}</p>}
      <h1 className="mt-5 max-w-4xl text-[2.5rem] leading-[1.05] sm:text-6xl">
        {titulo}
      </h1>
      {descricao && (
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-tinta-700 sm:text-xl">
          {descricao}
        </p>
      )}
    </div>
  );

  // Com retrato: o texto à esquerda e a fotografia ao alto à direita, sem
  // cortes e no seu tamanho (não serve de fundo: é um retrato, não uma vista).
  if (retrato) {
    const r = fotos[retrato];
    return (
      <header className="border-b border-tinta-200">
        <div className="container-page grid items-center gap-10 pt-16 pb-14 sm:pt-20 sm:pb-16 lg:grid-cols-[1fr_auto] lg:gap-16">
          {texto}
          <figure className="w-full max-w-[19rem] justify-self-start lg:justify-self-end">
            <Image
              src={r.src}
              alt={r.alt}
              sizes="19rem"
              priority
              placeholder="blur"
              className="h-auto w-full"
            />
            {"legenda" in r && r.legenda && (
              <figcaption className="mt-3 text-[0.8125rem] leading-snug text-tinta-500">
                {r.legenda}
              </figcaption>
            )}
          </figure>
        </div>
      </header>
    );
  }

  return (
    <header className="border-b border-tinta-200">
      <div className="container-page pt-16 pb-14 sm:pt-24 sm:pb-20">
        {texto}
      </div>
    </header>
  );
}

export function Section({
  children,
  className = "",
  ...props
}: ComponentProps<"section">) {
  return (
    <section
      className={`container-page py-16 sm:py-24 ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}

/** Título de secção: rótulo pequeno por cima, título grande por baixo. */
export function SectionTitle({
  children,
  rotulo,
  claro,
}: {
  children: ReactNode;
  rotulo?: string;
  claro?: boolean;
}) {
  return (
    <div>
      {rotulo && (
        <p className={`rotulo ${claro ? "!text-white/55" : ""}`}>{rotulo}</p>
      )}
      <h2
        className={`mt-4 max-w-2xl text-3xl leading-[1.1] sm:text-[2.75rem] ${
          claro ? "text-white" : ""
        }`}
      >
        {children}
      </h2>
    </div>
  );
}

/** Cartão discreto: filete em vez de sombra. */
export function Card({
  children,
  className = "",
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={`rounded-xl border border-tinta-200 bg-papel p-7 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

const estilos = {
  primario: "bg-tinta-950 text-papel hover:bg-tinta-900",
  secundario:
    "border border-tinta-300 bg-papel text-tinta-950 hover:border-tinta-950",
  contorno: "border border-white/30 text-white hover:border-white",
  claro:
    "border border-tinta-300 bg-papel text-tinta-950 hover:border-tinta-950",
} as const;

type Variante = keyof typeof estilos;

const classesBotao = (variante: Variante, extra: string) =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${estilos[variante]} ${extra}`;

export function ButtonLink({
  href,
  children,
  variante = "primario",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variante?: Variante;
  className?: string;
}) {
  return (
    <Link href={href} className={classesBotao(variante, className)}>
      {children}
    </Link>
  );
}

export function Button({
  children,
  variante = "primario",
  className = "",
  ...props
}: ComponentProps<"button"> & { variante?: Variante }) {
  return (
    <button className={classesBotao(variante, className)} {...props}>
      {children}
    </button>
  );
}

/** Ligação de texto com seta, para navegação secundária. */
export function Seta({
  href,
  children,
  claro,
}: {
  href: string;
  children: ReactNode;
  claro?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-[0.9375rem] font-medium transition-colors ${
        claro
          ? "text-white/75 hover:text-white"
          : "text-tinta-950 hover:text-mar-600"
      }`}
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform group-hover:translate-x-0.5"
      >
        →
      </span>
    </Link>
  );
}

/** Caixa de aviso. Discreta, sem cor desnecessária. */
export function Aviso({
  tom = "info",
  titulo,
  children,
}: {
  tom?: "info" | "atencao";
  titulo?: string;
  children: ReactNode;
}) {
  const tons = {
    info: "border-tinta-200 bg-tinta-50 text-tinta-700",
    atencao: "border-alerta-300 bg-alerta-50 text-alerta-700",
  } as const;

  return (
    <div
      className={`rounded-lg border px-4 py-3.5 text-sm leading-relaxed ${tons[tom]}`}
    >
      {titulo && <p className="font-medium text-current">{titulo}</p>}
      <div className={titulo ? "mt-1" : undefined}>{children}</div>
    </div>
  );
}

/** Lista de pares rótulo/valor separados por filetes. */
export function Lista({
  itens,
}: {
  itens: readonly { rotulo: string; valor: ReactNode }[];
}) {
  return (
    <dl className="divide-y divide-tinta-200 border-y border-tinta-200">
      {itens.map((i) => (
        <div
          key={i.rotulo}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5"
        >
          <dt className="rotulo">{i.rotulo}</dt>
          <dd className="text-[0.9375rem] text-tinta-900">{i.valor}</dd>
        </div>
      ))}
    </dl>
  );
}
