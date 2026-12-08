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
          <p className="rotulo text-ouro-300">{sobretitulo}</p>
        )}
        <h1 className="mt-3 max-w-3xl text-4xl font-normal text-white italic sm:text-5xl">
          {titulo}
        </h1>
        <span
          aria-hidden="true"
          className="mt-6 block h-0.5 w-16 bg-ouro-400"
        />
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

/**
 * Título de secção no estilo da casa: rótulo em maiúsculas douradas,
 * título em serifa itálica e um filete dourado por baixo.
 */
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
        <p className={`rotulo ${claro ? "text-ouro-300" : ""}`}>{rotulo}</p>
      )}
      <h2
        className={`mt-2 text-3xl font-normal italic sm:text-4xl ${
          claro ? "text-white" : "text-mar-900"
        }`}
      >
        {children}
      </h2>
      <span
        aria-hidden="true"
        className="mt-5 block h-0.5 w-16 bg-ouro-400"
      />
    </div>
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
  // Dourado com texto navy: o acento da casa, com contraste suficiente
  // (texto a branco sobre dourado não passaria no mínimo de 4,5:1).
  primario:
    "bg-ouro-500 text-mar-950 hover:bg-ouro-400 focus-visible:outline-ouro-600",
  secundario:
    "bg-mar-900 text-white hover:bg-mar-800 focus-visible:outline-mar-900",
  contorno:
    "border border-white/40 text-white hover:bg-white/10 focus-visible:outline-white",
  claro: "border border-mar-900/20 bg-white text-mar-900 hover:bg-areia-100",
} as const;

type Variante = keyof typeof estilos;

const classesBotao = (variante: Variante, extra: string) =>
  `inline-flex min-h-11 items-center justify-center gap-2 px-6 py-3 font-cond text-sm font-medium tracking-[0.12em] uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${estilos[variante]} ${extra}`;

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
    atencao: "border-alerta-300 bg-alerta-50 text-alerta-700",
  } as const;

  return (
    <div className={`rounded-lg border p-4 text-sm leading-relaxed ${tons[tom]}`}>
      {titulo && <p className="font-semibold">{titulo}</p>}
      <div className={titulo ? "mt-1" : undefined}>{children}</div>
    </div>
  );
}
