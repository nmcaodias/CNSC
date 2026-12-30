import type { Metadata } from "next";
import Link from "@/components/ligacao";
import { FormularioAdesao } from "@/components/formulario-adesao";
import { PageHeader, Section } from "@/components/ui";
import { clube } from "@/content/clube";

export const metadata: Metadata = {
  title: "Pedido de adesão",
  description:
    "Torne-se sócio do Clube Náutico de Santa Cruz das Ribeiras. Preencha o pedido de adesão e pague a primeira quota por transferência bancária.",
  alternates: { canonical: "/socios/adesao" },
};

export default function Adesao() {
  return (
    <>
      <PageHeader
        sobretitulo="Sócios"
        titulo="Pedido de adesão"
        descricao="Leva cerca de três minutos. A inscrição fica confirmada depois de a direção validar o pedido."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div>
            <FormularioAdesao ano={new Date().getFullYear()} />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-tinta-200 bg-tinta-50 p-7">
              <h2 className="text-xl font-medium tracking-tight text-tinta-950">
                Como se paga
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-tinta-700">
                Por transferência bancária para o IBAN do clube,{" "}
                <span className="font-mono whitespace-nowrap text-tinta-950">
                  {clube.identificacao.iban}
                </span>
                . Depois de enviar o pedido, mostramos os dados completos e a
                referência a pôr no descritivo.
              </p>
            </div>

            <div className="rounded-xl border border-tinta-200 p-7">
              <h2 className="text-xl font-medium tracking-tight text-tinta-950">
                Antes de preencher
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-tinta-700">
                <li>
                  A quota é única e anual. Veja os{" "}
                  <Link
                    href="/socios#beneficios"
                    className="text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
                  >
                    benefícios de sócio
                  </Link>
                  .
                </li>
                <li>
                  Menores de 18 anos precisam do nome do encarregado de
                  educação.
                </li>
                <li>
                  Os dados servem apenas para a gestão de sócios. Veja a{" "}
                  <Link
                    href="/privacidade"
                    className="text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
                  >
                    política de privacidade
                  </Link>
                  .
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
