import type { Metadata } from "next";
import Link from "next/link";
import { atividades, calendario } from "@/content/atividades";
import { clube } from "@/content/clube";
import { icones } from "@/components/icons";
import {
  ButtonLink,
  Card,
  PageHeader,
  Section,
  SectionTitle,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Atividades",
  description:
    "Vela e remo de botes baleeiros, canoagem, natação em mar aberto, mergulho e Escola de Mar no Clube Náutico de Santa Cruz das Ribeiras.",
  alternates: { canonical: "/atividades" },
};

export default function Atividades() {
  return (
    <>
      <PageHeader
        sobretitulo="Atividades"
        titulo="Seis maneiras de estar no mar"
        descricao="Da vela latina dos botes baleeiros à iniciação ao remo para crianças. Todas as atividades têm acompanhamento e são suspensas quando as condições de mar o exigem."
      />

      <Section>
        <ul className="space-y-6">
          {atividades.map((a) => {
            const Icone = icones[a.icone];
            return (
              <li key={a.slug}>
                <Card
                  id={a.slug}
                  className="scroll-mt-24 sm:p-8"
                >
                  <div className="grid gap-6 lg:grid-cols-[auto_1fr_16rem] lg:gap-8">
                    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-mar-50 text-mar-700">
                      <Icone className="h-7 w-7" />
                    </span>

                    <div>
                      <h2 className="font-display text-2xl font-semibold text-mar-900">
                        {a.nome}
                      </h2>
                      <p className="mt-2 font-medium text-basalto-800">
                        {a.resumo}
                      </p>
                      <p className="mt-4 leading-relaxed text-basalto-700">
                        {a.descricao}
                      </p>
                    </div>

                    <dl className="space-y-3 rounded-lg bg-areia-50 p-5 text-sm lg:self-start">
                      <div>
                        <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                          Época
                        </dt>
                        <dd className="mt-0.5 text-basalto-900">{a.epoca}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                          Horário
                        </dt>
                        <dd className="mt-0.5 text-basalto-900">{a.horario}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                          Idades
                        </dt>
                        <dd className="mt-0.5 text-basalto-900">{a.idades}</dd>
                      </div>
                    </dl>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Calendário */}
      <div className="bg-areia-50">
        <Section>
          <SectionTitle>O ano do clube</SectionTitle>
          <p className="mt-4 max-w-2xl leading-relaxed text-basalto-700">
            As datas exatas de cada prova são anunciadas em{" "}
            <Link
              href="/noticias"
              className="font-medium text-coral-700 underline-offset-4 hover:underline"
            >
              Notícias
            </Link>{" "}
            e nas redes sociais do clube.
          </p>

          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {calendario.map((c) => (
              <li key={c.mes}>
                <Card className="h-full">
                  <p className="font-display text-sm font-semibold tracking-wide text-coral-700 uppercase">
                    {c.mes}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-mar-900">
                    {c.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-basalto-700">
                    {c.detalhe}
                  </p>
                </Card>
              </li>
            ))}
          </ol>
        </Section>
      </div>

      {/* Segurança */}
      <Section>
        <div className="rounded-2xl border border-mar-900/10 bg-mar-50 p-8 sm:p-10">
          <SectionTitle>Antes de vir ao mar</SectionTitle>
          <ul className="mt-6 grid gap-4 text-basalto-800 sm:grid-cols-2">
            {[
              "Confirme sempre se a sessão se realiza: o mar manda, não o calendário.",
              "Traga roupa de banho, toalha, água e proteção solar. O resto do material é do clube.",
              "Menores precisam de autorização escrita do encarregado de educação.",
              "Comunique qualquer condição de saúde relevante ao responsável da atividade.",
              "O uso de colete de salvação é obrigatório nas saídas de caiaque.",
              "Nas provas de natação é obrigatória a boia de arrasto fornecida pelo clube.",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <svg
                  viewBox="0 0 20 20"
                  className="mt-0.5 h-5 w-5 shrink-0 text-coral-600"
                  aria-hidden="true"
                  fill="currentColor"
                >
                  <path d="M8.2 14.4 4.4 10.6l1.3-1.3 2.5 2.5 6-6 1.3 1.3-7.3 7.3Z" />
                </svg>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/socios/adesao" variante="primario">
              Quero inscrever-me
            </ButtonLink>
            <ButtonLink
              href={`mailto:${clube.contactos.email}?subject=Informa%C3%A7%C3%B5es%20sobre%20atividades`}
              variante="claro"
            >
              Pedir informações
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
