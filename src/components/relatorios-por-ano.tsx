"use client";

/**
 * Relatórios de atividades e contas, um ano de cada vez.
 *
 * Em cima, uma barra com os anos (o mais recente escolhido à partida); em
 * baixo, os documentos desse ano em cartões, cada um com o que é, o título,
 * a descrição do Drive e a ligação ao ficheiro. O tipo de cada cartão
 * (Relatório de atividades, Contas, Parecer, Ata, Livro de contas) sai do
 * título do ficheiro, por isso basta dar bons nomes aos PDF no Drive.
 */

import { useState } from "react";
import type { Documento } from "@/content/documentos";

export type DocumentoDoAno = Documento & { tipo?: string };

const tipos: [RegExp, string][] = [
  [/parecer/i, "Parecer do Conselho Fiscal"],
  [/\bata\b|assembleia/i, "Ata"],
  [/livro/i, "Livro de contas"],
  [/plano|or[çc]amento/i, "Plano e orçamento"],
  [/contrato|execu[çc][ãa]o/i, "Apoios públicos"],
  [/atividades|actividades/i, "Relatório de atividades"],
  [/contas|balan[çc]o|demonstra/i, "Contas"],
];

/** O que é o documento, pelo título: "Relatório de contas 2024" → "Contas". */
export function tipoDoDocumento(titulo: string): string {
  return tipos.find(([re]) => re.test(titulo))?.[1] ?? "Documento";
}

export function RelatoriosPorAno({
  documentos,
}: {
  documentos: readonly DocumentoDoAno[];
}) {
  const anos = [...new Set(documentos.map((d) => d.ano))].sort((a, b) => b - a);
  const [ano, setAno] = useState(anos[0]);
  const doAno = documentos.filter((d) => d.ano === ano);

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Ano"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]"
      >
        {anos.map((a) => (
          <button
            key={a}
            type="button"
            role="tab"
            aria-selected={a === ano}
            aria-controls="relatorios-do-ano"
            onClick={() => setAno(a)}
            className={`shrink-0 rounded-full px-4 py-2 text-[0.9375rem] tabular-nums transition-colors ${
              a === ano
                ? "bg-tinta-950 text-papel"
                : "border border-tinta-200 text-tinta-600 hover:border-tinta-950 hover:text-tinta-950"
            }`}
          >
            {a}
          </button>
        ))}
      </div>

      <div id="relatorios-do-ano" role="tabpanel" aria-label={`${ano}`}>
        <p className="mt-10 text-5xl font-medium tracking-tight tabular-nums text-tinta-950 sm:text-6xl">
          {ano}
        </p>
        <p className="mt-2 text-[0.9375rem] text-tinta-500">
          {doAno.length} {doAno.length === 1 ? "documento" : "documentos"}
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {doAno.map((d) => {
            const conteudo = (
              <>
                <span className="font-mono text-[0.75rem] tracking-wider text-tinta-500 uppercase">
                  {tipoDoDocumento(d.titulo)}
                </span>
                <span className="mt-3 block text-xl font-medium tracking-tight text-tinta-950">
                  {d.titulo}
                </span>
                {d.descricao && (
                  <span className="mt-2 block text-[0.9375rem] leading-relaxed text-tinta-500">
                    {d.descricao}
                  </span>
                )}
                <span className="mt-auto flex items-center justify-between pt-6 text-[0.9375rem]">
                  <span className="text-tinta-500">
                    {d.ficheiro ? (d.tipo ?? "PDF") : "por publicar"}
                  </span>
                  {d.ficheiro && (
                    <span className="text-tinta-950 group-hover:underline group-hover:underline-offset-4">
                      Abrir <span aria-hidden="true">↗</span>
                    </span>
                  )}
                </span>
              </>
            );
            return (
              <li key={`${d.ano}-${d.titulo}`} className="flex">
                {d.ficheiro ? (
                  <a
                    href={d.ficheiro}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full flex-col rounded-2xl border border-tinta-200 p-6 transition-colors hover:border-tinta-950"
                  >
                    {conteudo}
                    <span className="sr-only">
                      {" "}
                      ({d.tipo ?? "PDF"}, abre noutro separador)
                    </span>
                  </a>
                ) : (
                  <div className="flex w-full flex-col rounded-2xl border border-dashed border-tinta-200 p-6">
                    {conteudo}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
