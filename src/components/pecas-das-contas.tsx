/**
 * As peças pequenas que os painéis das contas partilham: como se escreve um
 * valor, um subtítulo, uma nota, três números lado a lado.
 */

import type { ReactNode } from "react";
import { formatarEuros } from "@/lib/format";

export const percentagem = new Intl.NumberFormat("pt-PT", {
  style: "percent",
  maximumFractionDigits: 0,
});

/** Euros com o sinal de menos tipográfico nos negativos. */
export const euros = (centimos: number) =>
  `${centimos < 0 ? "−" : ""}${formatarEuros(Math.abs(centimos))}`;

export const plural = (n: number, um: string, varios: string) =>
  `${n} ${n === 1 ? um : varios}`;

export function Subtitulo({ children }: { children: ReactNode }) {
  return <h4 className="text-lg">{children}</h4>;
}

export function Nota({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 text-[0.875rem] leading-relaxed text-tinta-500">
      {children}
    </p>
  );
}

export function Trio({ itens }: { itens: [rotulo: string, valor: string][] }) {
  return (
    <dl className="mt-5 mb-4 grid gap-1.5 sm:grid-cols-3 sm:items-end sm:gap-4">
      {itens.map(([rotulo, valor]) => (
        <div
          key={rotulo}
          className="flex items-baseline justify-between gap-4 sm:block"
        >
          <dt className="text-[0.875rem] text-tinta-500">{rotulo}</dt>
          <dd className="mt-1 text-xl font-medium tracking-tight whitespace-nowrap tabular-nums">
            {valor}
          </dd>
        </div>
      ))}
    </dl>
  );
}
