import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/**
 * Cabeçalho de página: rótulo pequeno, título grande e um subtítulo curto,
 * separados do conteúdo por um filete fino. Sem fundo nem caixa.
 */
export function PageHeader({
  sobretitulo,
  titulo,
  descricao,
}: {
  sobretitulo?: string;
  titulo: string;
  descricao?: string;
}) {
  return (
    <header className="border-b border-tinta-200">
      <div className="container-page pt-16 pb-14 sm:pt-24 sm:pb-20">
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
        <p className={`rotulo ${claro ? "text-tinta-400" : ""}`}>{rotulo}</p>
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
      className={`rounded-xl border border-tinta-200 bg-white p-7 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

const estilos = {
  primario: "bg-tinta-950 text-white hover:bg-tinta-900",
  secundario:
    "border border-tinta-300 bg-white text-tinta-950 hover:border-tinta-950",
  contorno: "border border-white/30 text-white hover:border-white",
  claro: "border border-tinta-300 bg-white text-tinta-950 hover:border-tinta-950",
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
        claro ? "text-tinta-300 hover:text-white" : "text-tinta-950 hover:text-mar-600"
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
      {titulo && (
        <p className="font-medium text-current">{titulo}</p>
      )}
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
