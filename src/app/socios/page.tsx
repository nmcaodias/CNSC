import type { Metadata } from "next";
import Link from "next/link";
import {
  beneficios,
  categoriaPadrao,
  deveresSocio,
  introSocios,
  passosAdesao,
} from "@/content/quotas";
import { clube } from "@/content/clube";
import { formatarEuros } from "@/lib/format";
import { ButtonLink, Card, PageHeader, Section, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sócios",
  description: `${introSocios} Quota anual de ${formatarEuros(categoriaPadrao.quotaAnualCentimos)}, com adesão e pagamento online.`,
  alternates: { canonical: "/socios" },
};

const perguntas = [
  {
    q: "Quem pode ser sócio?",
    r: "Qualquer pessoa, independentemente da idade ou da experiência no mar. Menores de 18 anos precisam de autorização do encarregado de educação, indicada no formulário de adesão.",
  },
  {
    q: "É preciso viver em Santa Cruz das Ribeiras?",
    r: "Não. Há sócios noutras freguesias do Pico, noutras ilhas e no continente, que apoiam o clube à distância.",
  },
  {
    q: "Quanto custa e com que frequência se paga?",
    r: `A quota é de ${formatarEuros(categoriaPadrao.quotaAnualCentimos)} por ano, sem joia de inscrição. Paga-se uma vez por ano civil.`,
  },
  {
    q: "O que acontece se tiver quotas em atraso?",
    r: "Pode regularizar até três anos de uma só vez na página de pagamento de quotas. Sócios com quotas em atraso não podem votar em Assembleia Geral.",
  },
  {
    q: "Posso pagar presencialmente?",
    r: "Sim. Pode pagar na sede ou por transferência bancária. O pagamento online por MB WAY, Multibanco ou cartão é apenas uma alternativa mais cómoda.",
  },
  {
    q: "Como cancelo a minha inscrição?",
    r: `Envie um email para ${clube.contactos.emailSocios} a pedir a exoneração. Não há fidelização; as quotas já pagas não são reembolsadas.`,
  },
];

export default function Socios() {
  return (
    <>
      <PageHeader
        sobretitulo="Sócios"
        titulo="O clube vive dos seus sócios"
        descricao={introSocios}
      />

      {/* Quota em destaque */}
      <div className="bg-mar-900">
        <div className="container-page py-12 text-center sm:py-16">
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-mar-100">
            Por apenas{" "}
            <strong className="font-semibold text-ouro-300">
              {formatarEuros(categoriaPadrao.quotaAnualCentimos)} por ano
            </strong>
            , contribui para a preservação de um património único e tem acesso
            preferencial a todas as atividades e benefícios do clube.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/socios/adesao" variante="primario">
              Tornar-me sócio
            </ButtonLink>
            <ButtonLink href="/socios/quotas" variante="contorno">
              Já sou sócio: pagar quota
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Benefícios + como aderir */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle rotulo="Benefícios de sócio">
              Porquê fazer parte?
            </SectionTitle>
            <ul className="mt-10 space-y-5">
              {beneficios.map((b) => (
                <li key={b.titulo} className="flex gap-4">
                  <svg
                    viewBox="0 0 20 20"
                    className="mt-1 h-5 w-5 shrink-0 text-ouro-600"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8.2 14.4 4.4 10.6l1.3-1.3 2.5 2.5 6-6 1.3 1.3-7.3 7.3Z" />
                  </svg>
                  <span className="leading-relaxed text-basalto-800">
                    <strong className="font-cond text-lg font-medium text-mar-900">
                      {b.titulo}
                    </strong>
                    <span className="block">{b.texto}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionTitle rotulo="Como aderir">O processo é simples</SectionTitle>
            <ol className="mt-10 space-y-6">
              {passosAdesao.map((p, i) => (
                <li key={p.titulo} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-mar-900 font-cond text-base font-medium text-ouro-300">
                    {i + 1}
                  </span>
                  <span>
                    <strong className="font-cond text-lg font-medium text-mar-900">
                      {p.titulo}
                    </strong>
                    <span className="mt-0.5 block leading-relaxed text-basalto-700">
                      {p.texto}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <Card className="mt-10 bg-areia-50">
              <h3 className="text-lg font-medium text-mar-900">
                Dúvidas? Fale connosco
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-basalto-700">
                Envie-nos uma mensagem para{" "}
                <a
                  href={`mailto:${clube.contactos.emailSocios}`}
                  className="font-medium text-ouro-700 underline underline-offset-4"
                >
                  {clube.contactos.emailSocios}
                </a>{" "}
                ou passe pela sede. Temos muito gosto em recebê-lo.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* Deveres */}
      <div className="bg-areia-100">
        <Section>
          <SectionTitle rotulo="Compromisso">E o que se espera de si</SectionTitle>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {deveresSocio.map((d) => (
              <li key={d} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-ouro-500"
                />
                <span className="leading-relaxed text-basalto-800">{d}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      {/* Perguntas frequentes */}
      <Section>
        <SectionTitle rotulo="Dúvidas">Perguntas frequentes</SectionTitle>
        <div className="mt-10 max-w-3xl divide-y divide-mar-900/10 border-y border-mar-900/10">
          {perguntas.map((p) => (
            <details key={p.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-cond text-lg font-medium text-mar-900">
                {p.q}
                <svg
                  viewBox="0 0 20 20"
                  className="h-5 w-5 shrink-0 text-ouro-600 transition-transform group-open:rotate-45"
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
            className="font-semibold text-ouro-700 underline-offset-4 hover:underline"
          >
            Fale connosco
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
