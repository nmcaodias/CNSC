"use client";

import { useState, type ReactNode } from "react";
import { clube } from "@/content/clube";

type Resposta =
  | { ok: true; entregue: boolean }
  | { ok: false; erros?: Record<string, string>; mensagem?: string };

export type EstadoPedido =
  | { tipo: "entregue" }
  | { tipo: "porEmail"; href: string }
  | null;

/**
 * Envio de um formulário curto (como o pedido de patrocínio) ao servidor, como na
 * caixa de sugestões: se o email do clube não sair, oferece o envio pelo
 * programa de email do visitante, com o texto já escrito. Nunca se agradece
 * um pedido que não chegou.
 */
export function usePedidoCurto(url: string) {
  const [erros, setErros] = useState<Record<string, string>>({});
  const [aEnviar, setAEnviar] = useState(false);
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [estado, setEstado] = useState<EstadoPedido>(null);

  async function enviar(
    dados: Record<string, unknown>,
    assunto: string,
    corpo: string,
  ) {
    setErros({});
    setMensagem(null);
    setAEnviar(true);
    const porEmail = `mailto:${clube.contactos.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
    try {
      const resposta = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
      });
      const json: Resposta = await resposta.json();
      if (json.ok) {
        setEstado(
          json.entregue
            ? { tipo: "entregue" }
            : { tipo: "porEmail", href: porEmail },
        );
        return;
      }
      if (json.erros) setErros(json.erros);
      setMensagem(
        json.mensagem ??
          (json.erros ? null : "Não foi possível enviar o pedido."),
      );
    } catch {
      setEstado({ tipo: "porEmail", href: porEmail });
    } finally {
      setAEnviar(false);
    }
  }

  return { erros, setErros, aEnviar, mensagem, estado, enviar };
}

/** O fim de um pedido: entregue, ou a faltar só o envio por email. */
export function FimDoPedido({
  estado,
  titulo,
  children,
}: {
  estado: Exclude<EstadoPedido, null>;
  titulo: string;
  children: ReactNode;
}) {
  if (estado.tipo === "entregue")
    return (
      <div
        role="status"
        className="rounded-xl border border-mar-200 bg-mar-50 p-7"
      >
        <h3 className="text-xl font-medium tracking-tight text-tinta-950">
          {titulo}
        </h3>
        <p className="mt-2 leading-relaxed text-tinta-700">{children}</p>
      </div>
    );
  return (
    <div
      role="status"
      className="rounded-xl border border-tinta-200 bg-tinta-50 p-7"
    >
      <h3 className="text-xl font-medium tracking-tight text-tinta-950">
        Falta só enviar
      </h3>
      <p className="mt-2 leading-relaxed text-tinta-700">
        O pedido ainda não chegou ao clube. O botão abre o seu programa de email
        com o texto já escrito: é só carregar em enviar.
      </p>
      <p className="mt-6">
        <a
          href={estado.href}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-tinta-950 px-6 text-[0.9375rem] font-medium text-papel transition-colors hover:bg-tinta-900"
        >
          Enviar por email
        </a>
      </p>
    </div>
  );
}

/** Armadilha para spam, como no pedido de adesão. */
export function Armadilha() {
  return (
    <div aria-hidden="true" className="hidden">
      <label>
        Não preencha este campo
        <input type="text" name="sitio" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
