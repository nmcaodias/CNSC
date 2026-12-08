"use client";

import type { ComponentProps, ReactNode } from "react";
import { useId } from "react";

const baseCampo =
  "block w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-basalto-900 shadow-xs transition-colors placeholder:text-basalto-400 focus:border-mar-500 focus:ring-2 focus:ring-mar-200 focus:outline-none disabled:bg-areia-100";

const comErro = (erro?: string) =>
  erro ? "border-alerta-600" : "border-basalto-200";

export function Campo({
  etiqueta,
  erro,
  ajuda,
  obrigatorio,
  children,
  id,
}: {
  etiqueta: string;
  erro?: string;
  ajuda?: string;
  obrigatorio?: boolean;
  children: (props: {
    id: string;
    "aria-invalid"?: true;
    "aria-describedby"?: string;
  }) => ReactNode;
  id?: string;
}) {
  const auto = useId();
  const campoId = id ?? auto;
  const idAjuda = ajuda ? `${campoId}-ajuda` : undefined;
  const idErro = erro ? `${campoId}-erro` : undefined;
  const descrito = [idAjuda, idErro].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label
        htmlFor={campoId}
        className="block text-sm font-medium text-basalto-900"
      >
        {etiqueta}
        {obrigatorio && (
          <span className="text-alerta-600" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>

      {ajuda && (
        <p id={idAjuda} className="mt-1 text-xs text-basalto-600">
          {ajuda}
        </p>
      )}

      <div className="mt-1.5">
        {children({
          id: campoId,
          "aria-invalid": erro ? true : undefined,
          "aria-describedby": descrito,
        })}
      </div>

      {erro && (
        <p
          id={idErro}
          className="mt-1.5 text-sm font-medium text-alerta-700"
        >
          {erro}
        </p>
      )}
    </div>
  );
}

export function Input({
  erro,
  className = "",
  ...props
}: ComponentProps<"input"> & { erro?: string }) {
  return (
    <input
      className={`${baseCampo} ${comErro(erro)} ${className}`}
      {...props}
    />
  );
}

export function Select({
  erro,
  className = "",
  children,
  ...props
}: ComponentProps<"select"> & { erro?: string }) {
  return (
    <select
      className={`${baseCampo} ${comErro(erro)} ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}

export function Textarea({
  erro,
  className = "",
  ...props
}: ComponentProps<"textarea"> & { erro?: string }) {
  return (
    <textarea
      rows={4}
      className={`${baseCampo} ${comErro(erro)} ${className}`}
      {...props}
    />
  );
}

export function Checkbox({
  etiqueta,
  erro,
  className = "",
  ...props
}: ComponentProps<"input"> & { etiqueta: ReactNode; erro?: string }) {
  const id = useId();
  const idErro = erro ? `${id}-erro` : undefined;

  return (
    <div>
      <div className="flex gap-3">
        <input
          id={id}
          type="checkbox"
          aria-invalid={erro ? true : undefined}
          aria-describedby={idErro}
          className={`mt-0.5 h-5 w-5 shrink-0 rounded border-basalto-400 text-mar-600 focus:ring-2 focus:ring-mar-300 ${className}`}
          {...props}
        />
        <label htmlFor={id} className="text-sm leading-relaxed text-basalto-800">
          {etiqueta}
        </label>
      </div>
      {erro && (
        <p id={idErro} className="mt-1.5 text-sm font-medium text-alerta-700">
          {erro}
        </p>
      )}
    </div>
  );
}

export function Fieldset({
  legenda,
  descricao,
  children,
}: {
  legenda: string;
  descricao?: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="border-t border-mar-900/10 pt-8">
      <legend className="-mt-px pr-4 font-cond text-xl font-semibold text-mar-900">
        {legenda}
      </legend>
      {descricao && (
        <p className="mt-1.5 text-sm leading-relaxed text-basalto-600">
          {descricao}
        </p>
      )}
      <div className="mt-6">{children}</div>
    </fieldset>
  );
}

/** Resumo de erros, anunciado a leitores de ecrã após submeter. */
export function ResumoErros({ erros }: { erros: Record<string, string> }) {
  const lista = Object.entries(erros);
  if (lista.length === 0) return null;

  return (
    <div
      role="alert"
      tabIndex={-1}
      className="rounded-lg border border-alerta-300 bg-alerta-50 p-4"
    >
      <p className="font-semibold text-alerta-700">
        {lista.length === 1
          ? "Há um campo por corrigir:"
          : `Há ${lista.length} campos por corrigir:`}
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-alerta-700">
        {lista.map(([campo, msg]) => (
          <li key={campo}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}
