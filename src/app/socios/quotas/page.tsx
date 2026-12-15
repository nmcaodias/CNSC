import type { Metadata } from "next";
import Link from "@/components/ligacao";
import { DadosTransferencia } from "@/components/dados-transferencia";
import { PageHeader, Section } from "@/components/ui";
import { categoriaPadrao } from "@/content/quotas";
import { formatarEuros } from "@/lib/format";

const quota = formatarEuros(categoriaPadrao.quotaAnualCentimos);

export const metadata: Metadata = {
  title: "Pagar quotas",
  description: `A quota anual do Clube Náutico de Santa Cruz das Ribeiras é de ${quota} e paga-se por transferência bancária para o IBAN do clube.`,
  alternates: { canonical: "/socios/quotas" },
};

const passos = [
  {
    titulo: "Faça a transferência",
    texto: `${quota} por cada ano de quota. Pode pagar vários anos em atraso na mesma transferência, e juntar um donativo se quiser.`,
  },
  {
    titulo: "Identifique-se no descritivo",
    texto:
      "Escreva «Quota», o ano e o seu nome, por exemplo «Quota 2027 Maria Silva». Se pagar por outra pessoa, ponha o nome do sócio.",
  },
  {
    titulo: "Envie o comprovativo",
    texto:
      "Por email, para a tesouraria fazer o registo e lhe mandar o recibo.",
  },
];

export default function Quotas() {
  const ano = new Date().getFullYear();

  return (
    <>
      <PageHeader
        sobretitulo="Sócios"
        titulo="Pagar quotas"
        descricao={`A quota é anual, de ${quota}, e deve ser paga até 31 de março. Paga-se por transferência bancária.`}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <ol className="divide-y divide-tinta-200 self-start border-y border-tinta-200">
            {passos.map((p, i) => (
              <li
                key={p.titulo}
                className="grid gap-2 py-7 sm:grid-cols-[4rem_1fr] sm:gap-6"
              >
                <span className="numeral pt-1.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-xl">{p.titulo}</h2>
                  <p className="mt-2 leading-relaxed text-tinta-700">
                    {p.texto}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <DadosTransferencia
              valor={`${quota} por ano`}
              descritivo={`Quota ${ano} e o seu nome`}
            />

            <div className="rounded-xl border border-tinta-200 p-7">
              <h2 className="text-xl font-medium tracking-tight text-tinta-950">
                Ainda não é sócio?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-tinta-700">
                Esta página é para quem já tem inscrição. Para se inscrever,
                preencha o{" "}
                <Link
                  href="/socios/adesao"
                  className="text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
                >
                  pedido de adesão
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
