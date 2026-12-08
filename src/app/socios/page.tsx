import type { Metadata } from "next";
import Link from "next/link";
import { categorias, direitosSocio, deveresSocio } from "@/content/quotas";
import { clube } from "@/content/clube";
import { formatarEuros } from "@/lib/format";
import {
  ButtonLink,
  Card,
  PageHeader,
  Section,
  SectionTitle,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Sócios",
  description:
    "Categorias de sócio, valores de quota, direitos e deveres. Adesão e pagamento de quotas online por MB WAY, Multibanco ou cartão.",
  alternates: { canonical: "/socios" },
};

const perguntas = [
  {
    q: "Quem pode ser sócio?",
    r: "Qualquer pessoa, independentemente da idade ou da experiência no mar. Menores de 18 anos precisam de autorização do encarregado de educação, indicada no formulário de adesão.",
  },
  {
    q: "É preciso viver em Santa Cruz das Ribeiras?",
    r: "Não. Temos sócios noutras freguesias do Pico, noutras ilhas e no continente. Muitos são sócios beneméritos que apoiam o clube à distância.",
  },
  {
    q: "Quando se paga a quota?",
    r: "A quota é anual e deve ser paga até 31 de março. Quem adere durante o ano paga a quota do ano em curso, sem proporcionalidade.",
  },
  {
    q: "O que acontece se tiver quotas em atraso?",
    r: "Pode regularizar até três anos de uma só vez na página de pagamento de quotas. Sócios com quotas em atraso não podem votar em Assembleia Geral nem representar o clube em provas.",
  },
  {
    q: "Posso mudar de categoria?",
    r: "Sim. Basta avisar a direção por email antes do pagamento da quota seguinte. A mudança produz efeitos no ano civil seguinte.",
  },
  {
    q: "Como cancelo a minha inscrição?",
    r: "Envie um email a pedir a exoneração. Não há fidelização nem penalização; as quotas já pagas não são reembolsadas.",
  },
];

export default function Socios() {
  return (
    <>
      <PageHeader
        sobretitulo="Sócios"
        titulo="Fazer parte do clube"
        descricao="A quota dos sócios é o que mantém os botes no mar e a Escola de Mar a funcionar. Em troca, tem acesso às atividades, às instalações e ao material do clube."
      />

      {/* Ações rápidas */}
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="flex flex-col border-coral-300 bg-coral-50 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-mar-900">
              Ainda não sou sócio
            </h2>
            <p className="mt-3 flex-1 leading-relaxed text-basalto-700">
              Preencha o pedido de adesão online. No fim pode pagar já a joia de
              inscrição e a quota do ano em curso, ou optar por pagar depois na
              sede.
            </p>
            <ButtonLink
              href="/socios/adesao"
              variante="primario"
              className="mt-6 self-start"
            >
              Pedido de adesão
            </ButtonLink>
          </Card>

          <Card className="flex flex-col sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-mar-900">
              Já sou sócio
            </h2>
            <p className="mt-3 flex-1 leading-relaxed text-basalto-700">
              Pague a quota anual em menos de um minuto. Pode regularizar até
              três anos de uma só vez e juntar um donativo ao clube.
            </p>
            <ButtonLink
              href="/socios/quotas"
              variante="secundario"
              className="mt-6 self-start"
            >
              Pagar quotas
            </ButtonLink>
          </Card>
        </div>
      </Section>

      {/* Categorias */}
      <div className="bg-areia-50">
        <Section id="categorias" className="scroll-mt-20">
          <SectionTitle>Categorias e quotas</SectionTitle>
          <p className="mt-4 max-w-2xl leading-relaxed text-basalto-700">
            A joia de inscrição é paga uma única vez, no momento da adesão. A
            quota é anual e cobre o ano civil.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categorias.map((c) => (
              <Card
                key={c.id}
                className={`flex h-full flex-col ${
                  c.destaque ? "ring-2 ring-coral-500" : ""
                }`}
              >
                {c.destaque && (
                  <span className="mb-3 self-start rounded-full bg-coral-100 px-3 py-1 text-xs font-semibold text-coral-700">
                    Mais comum
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold text-mar-900">
                  {c.nome}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-basalto-700">
                  {c.descricao}
                </p>

                <p className="mt-6">
                  <span className="font-display text-3xl font-semibold text-mar-800">
                    {formatarEuros(c.quotaAnualCentimos)}
                  </span>
                  <span className="text-sm text-basalto-600"> / ano</span>
                </p>
                <p className="mt-1 text-sm text-basalto-600">
                  {c.joiaCentimos > 0
                    ? `Joia de inscrição: ${formatarEuros(c.joiaCentimos)}`
                    : "Sem joia de inscrição"}
                </p>
                {c.requisitos && (
                  <p className="mt-4 border-t border-mar-900/10 pt-4 text-xs leading-relaxed text-basalto-600">
                    {c.requisitos}
                  </p>
                )}
              </Card>
            ))}
          </div>

          <p className="mt-8 text-sm text-basalto-600">
            Valores a confirmar em Assembleia Geral. Para os atualizar, edite{" "}
            <code className="rounded bg-white px-1 py-0.5 text-xs">
              src/content/quotas.ts
            </code>
            .
          </p>
        </Section>
      </div>

      {/* Direitos e deveres */}
      <Section id="direitos" className="scroll-mt-20">
        <SectionTitle>Direitos e deveres</SectionTitle>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <Card className="sm:p-8">
            <h3 className="font-display text-xl font-semibold text-mar-900">
              Enquanto sócio, tem direito a
            </h3>
            <ul className="mt-5 space-y-3">
              {direitosSocio.map((d) => (
                <li key={d} className="flex gap-3 text-basalto-800">
                  <svg
                    viewBox="0 0 20 20"
                    className="mt-1 h-4 w-4 shrink-0 text-mar-600"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8.2 14.4 4.4 10.6l1.3-1.3 2.5 2.5 6-6 1.3 1.3-7.3 7.3Z" />
                  </svg>
                  <span className="leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="sm:p-8">
            <h3 className="font-display text-xl font-semibold text-mar-900">
              E compromete-se a
            </h3>
            <ul className="mt-5 space-y-3">
              {deveresSocio.map((d) => (
                <li key={d} className="flex gap-3 text-basalto-800">
                  <svg
                    viewBox="0 0 20 20"
                    className="mt-1 h-4 w-4 shrink-0 text-coral-600"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <circle cx="10" cy="10" r="4" />
                  </svg>
                  <span className="leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* Perguntas frequentes */}
      <div className="bg-areia-50">
        <Section>
          <SectionTitle>Perguntas frequentes</SectionTitle>
          <div className="mt-10 max-w-3xl divide-y divide-mar-900/10 border-y border-mar-900/10">
            {perguntas.map((p) => (
              <details key={p.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-mar-900">
                  {p.q}
                  <svg
                    viewBox="0 0 20 20"
                    className="h-5 w-5 shrink-0 text-coral-600 transition-transform group-open:rotate-45"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9 4h2v12H9z" />
                    <path d="M4 9h12v2H4z" />
                  </svg>
                </summary>
                <p className="mt-3 leading-relaxed text-basalto-700">{p.r}</p>
              </details>
            ))}
          </div>

          <p className="mt-8 text-basalto-700">
            Não encontrou a resposta?{" "}
            <Link
              href="/contactos"
              className="font-semibold text-coral-700 underline-offset-4 hover:underline"
            >
              Fale connosco
            </Link>{" "}
            ou escreva para{" "}
            <a
              href={`mailto:${clube.contactos.emailSocios}`}
              className="font-semibold text-coral-700 underline-offset-4 hover:underline"
            >
              {clube.contactos.emailSocios}
            </a>
            .
          </p>
        </Section>
      </div>
    </>
  );
}
