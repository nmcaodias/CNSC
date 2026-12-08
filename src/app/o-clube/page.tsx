import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { orgaosSociais, marcos, frota } from "@/content/orgaos";
import {
  Aviso,
  ButtonLink,
  Card,
  PageHeader,
  Section,
  SectionTitle,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "O Clube",
  description:
    "História, missão, órgãos sociais e frota do Clube Náutico de Santa Cruz das Ribeiras, nas Lajes do Pico.",
  alternates: { canonical: "/o-clube" },
};

const valores = [
  {
    titulo: "Memória que se usa",
    texto:
      "Os botes não estão num museu. Saem ao mar, competem e precisam de manutenção. É assim que o património se mantém vivo.",
  },
  {
    titulo: "Formação antes da medalha",
    texto:
      "A prioridade é que os jovens da freguesia aprendam a estar no mar em segurança. Os resultados vêm depois, se vierem.",
  },
  {
    titulo: "Porta aberta",
    texto:
      "Não é preciso vir de família de baleeiros nem ter experiência. É preciso aparecer e querer trabalhar em equipa.",
  },
  {
    titulo: "Respeito pela costa",
    texto:
      "Mar limpo, acessos cuidados e zero resíduos deixados para trás. Quem usa a costa tem obrigação de a devolver intacta.",
  },
];

export default function OClube() {
  return (
    <>
      <PageHeader
        sobretitulo="O Clube"
        titulo="Uma casa de mar numa freguesia de baleeiros"
        descricao={`${clube.nome} — ${clube.localidade}, freguesia das ${clube.freguesia}, concelho das ${clube.concelho}, ilha do ${clube.ilha}.`}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionTitle>Quem somos</SectionTitle>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-basalto-800">
              <p>
                O Clube Náutico de Santa Cruz das Ribeiras é uma associação sem
                fins lucrativos sediada numa das localidades de onde, durante
                mais de um século, saíram os botes baleeiros da ilha do Pico.
              </p>
              <p>
                Quando a baleação acabou, ficaram os botes, as casas onde eram
                guardados e o conhecimento de quem os sabia armar. O clube
                nasceu para que nada disso se perdesse — e para dar aos mais
                novos uma razão para continuar a ir ao mar.
              </p>
              <p>
                Hoje a atividade divide-se entre a competição, a formação e o
                apoio a quem quer usar a costa das Ribeiras: sócios, escolas,
                grupos de visitantes. Tudo é feito por voluntários, com uma
                direção eleita em Assembleia Geral.
              </p>
            </div>

            <h3 className="mt-12 font-display text-2xl font-semibold text-mar-900">
              Missão
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-basalto-800">
              Promover a prática desportiva no mar, preservar o património
              baleeiro de Santa Cruz das Ribeiras e garantir que qualquer
              pessoa da freguesia possa aprender a navegar, remar e nadar em
              segurança.
            </p>
          </div>

          <aside className="space-y-6">
            <Card className="bg-areia-50">
              <h3 className="font-display text-lg font-semibold text-mar-900">
                Em resumo
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                {[
                  ["Natureza jurídica", "Associação desportiva sem fins lucrativos"],
                  ["Fundação", clube.fundacao],
                  ["Sede", `${clube.morada.linha1}, ${clube.localidade}`],
                  ["Concelho", clube.concelho],
                  ["Ilha", `${clube.ilha}, ${clube.regiao}`],
                  ["NIF", clube.identificacao.nif],
                ].map(([rotulo, valor]) => (
                  <div
                    key={rotulo}
                    className="flex flex-col gap-0.5 border-b border-mar-900/10 pb-3 last:border-0 last:pb-0"
                  >
                    <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                      {rotulo}
                    </dt>
                    <dd className="text-basalto-900">{valor}</dd>
                  </div>
                ))}
              </dl>
            </Card>

            <Card>
              <h3 className="font-display text-lg font-semibold text-mar-900">
                Documentos
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-basalto-700">
                Os estatutos, o regulamento interno e os relatórios de
                atividades podem ser consultados na sede ou pedidos por email.
              </p>
              <ButtonLink
                href={`mailto:${clube.contactos.email}?subject=Pedido%20de%20documentos`}
                variante="claro"
                className="mt-5"
              >
                Pedir documentos
              </ButtonLink>
            </Card>
          </aside>
        </div>
      </Section>

      {/* Valores */}
      <div className="bg-areia-50">
        <Section>
          <SectionTitle>O que nos orienta</SectionTitle>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {valores.map((v) => (
              <li key={v.titulo}>
                <Card className="h-full">
                  <h3 className="font-display text-lg font-semibold text-mar-900">
                    {v.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-basalto-700">
                    {v.texto}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      {/* História */}
      <Section>
        <SectionTitle>Marcos</SectionTitle>
        <ol className="mt-10 space-y-0 border-l-2 border-mar-200">
          {marcos.map((m) => (
            <li key={m.titulo} className="relative pb-10 pl-8 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[7px] h-3 w-3 rounded-full bg-coral-500 ring-4 ring-white"
              />
              <p className="font-display text-sm font-semibold tracking-wide text-coral-700 uppercase">
                {m.ano}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-mar-900">
                {m.titulo}
              </h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-basalto-700">
                {m.texto}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Frota e instalações */}
      <div className="bg-mar-950">
        <Section>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Frota e instalações
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mar-100">
            A frota é mantida pelos sócios, com trabalho de carpintaria, pintura
            e armação feito no clube. As instalações incluem a sede, os
            vestiários e a Casa dos Botes.
          </p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {frota.map((f) => (
              <li
                key={f.nome}
                className="rounded-xl border border-white/15 bg-white/5 p-6"
              >
                <h3 className="font-display text-lg font-semibold text-white">
                  {f.nome}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mar-200">
                  {f.detalhe}
                </p>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      {/* Órgãos sociais */}
      <Section>
        <SectionTitle>Órgãos sociais</SectionTitle>
        <p className="mt-4 max-w-2xl leading-relaxed text-basalto-700">
          Eleitos em Assembleia Geral para um mandato de três anos.
        </p>

        <div className="mt-8">
          <Aviso tom="atencao" titulo="A preencher">
            Os nomes abaixo estão por confirmar. Atualize-os em{" "}
            <code className="rounded bg-white/60 px-1 py-0.5 text-xs">
              src/content/orgaos.ts
            </code>{" "}
            com o resultado do último ato eleitoral.
          </Aviso>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {orgaosSociais.map((orgao) => (
            <Card key={orgao.nome}>
              <h3 className="font-display text-lg font-semibold text-mar-900">
                {orgao.nome}
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                {orgao.membros.map((m, i) => (
                  <div key={`${m.cargo}-${i}`}>
                    <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                      {m.cargo}
                    </dt>
                    <dd className="text-basalto-900">{m.nome}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
