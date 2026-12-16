"use client";

import { useState, type ReactNode } from "react";
import { clube } from "@/content/clube";

/**
 * Dados para pagar por transferência bancária, a única forma de pagamento
 * das quotas e da adesão. `descritivo` é o texto que o sócio deve escrever
 * na transferência, para o tesoureiro a encontrar no extrato.
 */
export function DadosTransferencia({
  valor,
  descritivo,
  titulo = "Dados para transferência",
  depois,
}: {
  valor?: string;
  descritivo: string;
  titulo?: string;
  /** O que fazer depois de pagar. Por omissão, mandar o comprovativo por email. */
  depois?: ReactNode;
}) {
  const { iban, bic, banco, titular } = clube.identificacao;

  return (
    <div className="rounded-xl border border-tinta-200 bg-tinta-50 p-7">
      <h2 className="text-xl font-medium tracking-tight text-tinta-950">
        {titulo}
      </h2>
      <dl className="mt-5 space-y-4 text-sm">
        {valor && <Linha rotulo="Valor" valor={valor} />}
        <div>
          <dt className="rotulo">IBAN</dt>
          <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-mono text-[0.9375rem] text-tinta-950 tabular-nums">
              {iban}
            </span>
            <Copiar texto={iban.replace(/\s/g, "")} />
          </dd>
        </div>
        <Linha rotulo="Titular" valor={titular} />
        <Linha rotulo="Banco" valor={`${banco} · BIC ${bic}`} />
        <Linha rotulo="Descritivo" valor={descritivo} mono />
      </dl>
      <p className="mt-6 border-t border-tinta-200 pt-5 text-sm leading-relaxed text-tinta-700">
        {depois ?? (
          <>
            Depois de pagar, envie o comprovativo para{" "}
            <a
              href={`mailto:${clube.contactos.email}`}
              className="text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
            >
              {clube.contactos.email}
            </a>
            . O clube responde com o recibo.
          </>
        )}
      </p>
    </div>
  );
}

function Linha({
  rotulo,
  valor,
  mono,
}: {
  rotulo: string;
  valor: string;
  mono?: boolean;
}) {
  return (
    <div>
      <dt className="rotulo">{rotulo}</dt>
      <dd
        className={`mt-1 text-[0.9375rem] text-tinta-950 ${mono ? "font-mono" : ""}`}
      >
        {valor}
      </dd>
    </div>
  );
}

function Copiar({ texto }: { texto: string }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texto);
          setCopiado(true);
          setTimeout(() => setCopiado(false), 2000);
        } catch {
          // Sem acesso à área de transferência: o IBAN continua à vista.
        }
      }}
      className="rounded-full border border-tinta-300 px-3 py-1 text-xs text-tinta-700 transition-colors hover:border-tinta-950 hover:text-tinta-950"
    >
      <span aria-live="polite">{copiado ? "Copiado" : "Copiar"}</span>
    </button>
  );
}
