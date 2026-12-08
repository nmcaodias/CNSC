import type { Metadata } from "next";
import Link from "next/link";
import { FormularioAdesao } from "@/components/formulario-adesao";
import { MetodosPagamento } from "@/components/metodos-pagamento";
import { PageHeader, Section } from "@/components/ui";
import { stripeConfigurado } from "@/lib/stripe";
import { Aviso } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pedido de adesão",
  description:
    "Torne-se sócio do Clube Náutico de Santa Cruz das Ribeiras. Preencha o pedido de adesão e pague a joia e a primeira quota por MB WAY, Multibanco ou cartão.",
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
            {!stripeConfigurado() && (
              <div className="mb-10">
                <Aviso tom="atencao" titulo="Pagamento online ainda por ativar">
                  A ligação à Stripe não está configurada neste ambiente. Pode
                  enviar o pedido escolhendo <em>pagar depois</em> — a direção
                  responde com os dados para transferência bancária.
                </Aviso>
              </div>
            )}
            <FormularioAdesao />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <MetodosPagamento />

            <div className="rounded-xl border border-mar-900/10 p-6">
              <h2 className="font-display text-lg font-semibold text-mar-900">
                Antes de preencher
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-basalto-700">
                <li>
                  Consulte as{" "}
                  <Link
                    href="/socios#categorias"
                    className="font-medium text-coral-700 underline underline-offset-4"
                  >
                    categorias e quotas
                  </Link>{" "}
                  para escolher a que lhe corresponde.
                </li>
                <li>
                  Menores de 18 anos precisam do nome do encarregado de
                  educação.
                </li>
                <li>
                  Os dados servem apenas para a gestão de sócios. Veja a{" "}
                  <Link
                    href="/privacidade"
                    className="font-medium text-coral-700 underline underline-offset-4"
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
