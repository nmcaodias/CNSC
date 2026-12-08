import type { Metadata } from "next";
import { servicos } from "@/content/servicos";
import { clube } from "@/content/clube";
import {
  Aviso,
  ButtonLink,
  Card,
  PageHeader,
  Section,
  SectionTitle,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Varadouro, aluguer de caiaques e SUP, cacifos, visitas de grupos, cedência da Casa dos Botes e apoio logístico a provas.",
  alternates: { canonical: "/servicos" },
};

export default function Servicos() {
  return (
    <>
      <PageHeader
        sobretitulo="Serviços"
        titulo="O que o clube põe à disposição"
        descricao="Alguns serviços são exclusivos de sócios, outros estão abertos a visitantes e a grupos. Os preços revertem integralmente para a manutenção da frota e das instalações."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {servicos.map((s) => (
            <Card key={s.slug} id={s.slug} className="scroll-mt-24 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-mar-900">
                {s.nome}
              </h2>
              <p className="mt-3 leading-relaxed text-basalto-700">
                {s.descricao}
              </p>

              <dl className="mt-6 grid gap-4 border-t border-mar-900/10 pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                    Sócios
                  </dt>
                  <dd className="mt-1 font-semibold text-mar-800">
                    {s.precoSocio}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                    Público geral
                  </dt>
                  <dd className="mt-1 font-semibold text-basalto-900">
                    {s.precoPublico}
                  </dd>
                </div>
              </dl>

              {s.nota && (
                <p className="mt-4 text-sm leading-relaxed text-basalto-600">
                  {s.nota}
                </p>
              )}
            </Card>
          ))}
        </div>

        <div className="mt-10">
          <Aviso tom="atencao" titulo="Preços a confirmar">
            A tabela acima é um exemplo. Os valores devem ser aprovados pela
            direção e atualizados em{" "}
            <code className="rounded bg-white/60 px-1 py-0.5 text-xs">
              src/content/servicos.ts
            </code>
            .
          </Aviso>
        </div>
      </Section>

      {/* Como reservar */}
      <div className="bg-areia-50">
        <Section>
          <SectionTitle>Como reservar</SectionTitle>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                passo: "1",
                titulo: "Contacte o clube",
                texto:
                  "Por email ou telefone, indicando o serviço, a data pretendida e o número de pessoas.",
              },
              {
                passo: "2",
                titulo: "Confirmação",
                texto:
                  "Respondemos com a disponibilidade, o valor e as condições de mar previstas para a data.",
              },
              {
                passo: "3",
                titulo: "Pagamento no local",
                texto:
                  "O pagamento dos serviços é feito na sede, no dia. Só as quotas e a adesão se pagam online.",
              },
            ].map((p) => (
              <li key={p.passo}>
                <Card className="h-full">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-coral-600 font-display text-lg font-semibold text-white">
                    {p.passo}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-mar-900">
                    {p.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-basalto-700">
                    {p.texto}
                  </p>
                </Card>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink
              href={`mailto:${clube.contactos.email}?subject=Reserva%20de%20servi%C3%A7o`}
              variante="primario"
            >
              Pedir uma reserva
            </ButtonLink>
            <ButtonLink href="/contactos" variante="claro">
              Ver contactos e horário
            </ButtonLink>
          </div>
        </Section>
      </div>
    </>
  );
}
