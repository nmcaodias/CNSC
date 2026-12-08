import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Cabeçalho padrão de página interior. */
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
    <div className="border-b border-mar-900/10 bg-mar-950">
      <div className="container-page py-14 sm:py-20">
        {sobretitulo && (
          <p className="text-sm font-semibold tracking-[0.18em] text-coral-300 uppercase">
            {sobretitulo}
          </p>
        )}
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-white sm:text-5xl">
          {titulo}
        </h1>
        {descricao && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mar-100">
            {descricao}
          </p>
        )}
      </div>
    </div>
  );
}

export function Section({
  children,
  className = "",
  ...props
}: ComponentProps<"section">) {
  return (
    <section className={`container-page py-14 sm:py-20 ${className}`} {...props}>
      {children}
    </section>
  );
}

export function SectionTitle({
  children,
  as: As = "h2",
}: {
  children: ReactNode;
  as?: "h2" | "h3";
}) {
  return (
    <As className="text-3xl font-semibold text-mar-900 sm:text-4xl">
      {children}
    </As>
  );
}

export function Card({
  children,
  className = "",
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={`rounded-xl border border-mar-900/10 bg-white p-6 shadow-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

const estilos = {
  primario:
    "bg-coral-600 text-white hover:bg-coral-700 focus-visible:outline-coral-700",
  secundario:
    "bg-mar-800 text-white hover:bg-mar-900 focus-visible:outline-mar-900",
  contorno:
    "border border-white/35 text-white hover:bg-white/10 focus-visible:outline-white",
  claro:
    "border border-mar-900/15 bg-white text-mar-900 hover:bg-areia-100",
} as const;

type Variante = keyof typeof estilos;

const classesBotao = (variante: Variante, extra: string) =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${estilos[variante]} ${extra}`;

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

/** Caixa de aviso usada para notas de conteúdo a preencher e alertas. */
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
    info: "border-mar-200 bg-mar-50 text-mar-900",
    atencao: "border-coral-300 bg-coral-50 text-coral-700",
  } as const;

  return (
    <div className={`rounded-lg border p-4 text-sm leading-relaxed ${tons[tom]}`}>
      {titulo && <p className="font-semibold">{titulo}</p>}
      <div className={titulo ? "mt-1" : undefined}>{children}</div>
    </div>
  );
}
