import type { Metadata } from "next";
import Link from "next/link";
import { FormularioQuotas } from "@/components/formulario-quotas";
import { MetodosPagamento } from "@/components/metodos-pagamento";
import { Aviso, PageHeader, Section } from "@/components/ui";
import { stripeConfigurado } from "@/lib/stripe";
import { clube } from "@/content/clube";

export const metadata: Metadata = {
  title: "Pagar quotas",
  description:
    "Pague a quota anual do Clube Náutico de Santa Cruz das Ribeiras por MB WAY, Multibanco ou cartão. Pode regularizar até três anos de uma só vez.",
  alternates: { canonical: "/socios/quotas" },
};

export default function Quotas() {
  return (
    <>
      <PageHeader
        sobretitulo="Sócios"
        titulo="Pagar quotas"
        descricao="A quota é anual e deve ser paga até 31 de março. Pode regularizar anos em atraso e juntar um donativo ao clube."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div>
            {!stripeConfigurado() && (
              <div className="mb-10">
                <Aviso tom="atencao" titulo="Pagamento online ainda por ativar">
                  A ligação à Stripe não está configurada neste ambiente.
                  Entretanto, pode pagar por transferência bancária para o IBAN{" "}
                  {clube.identificacao.iban} e enviar o comprovativo para{" "}
                  {clube.contactos.emailSocios}.
                </Aviso>
              </div>
            )}
            <FormularioQuotas />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <MetodosPagamento />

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
