import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { cronologia, missao, orgaosSociais, valores } from "@/content/orgaos";
import { Aviso, ButtonLink, Card, PageHeader, Section, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "O Clube",
  description: `Fundado em ${clube.fundacao}, o Clube Náutico de Santa Cruz das Ribeiras é guardião de quatro botes baleeiros classificados como Património Regional dos Açores.`,
  alternates: { canonical: "/o-clube" },
};

export default function OClube() {
  return (
    <>
      <PageHeader
        sobretitulo="O Clube"
        titulo="Missão, valores e história"
        descricao={`${clube.localidade}, freguesia das ${clube.freguesia}, concelho das ${clube.concelho}, ilha do ${clube.ilha}.`}
      />

      {/* Missão + cronologia, lado a lado, sobre creme */}
      <div className="bg-areia-100">
        <Section>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionTitle rotulo="O Clube">Missão, valores e história</SectionTitle>

              <div className="mt-8 space-y-5 text-lg leading-relaxed text-basalto-800">
                <p>
                  O Clube Náutico de Santa Cruz das Ribeiras foi fundado a{" "}
                  <strong className="font-semibold">{clube.fundacao}</strong>{" "}
                  com a missão de {missao.charAt(0).toLowerCase() + missao.slice(1)}
                </p>
                <p>
                  Sediado no{" "}
                  <strong className="font-semibold">
                    {clube.morada.linha1}, {clube.localidade}
                  </strong>
                  , o clube é guardião de quatro botes baleeiros classificados
                  como Património Regional dos Açores.
                </p>
              </div>

              <ul className="mt-9 space-y-3">
                {valores.map((v) => (
                  <li key={v.titulo} className="flex gap-3">
                    <svg
                      viewBox="0 0 20 20"
                      className="mt-1 h-4 w-4 shrink-0 text-ouro-600"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M8.2 14.4 4.4 10.6l1.3-1.3 2.5 2.5 6-6 1.3 1.3-7.3 7.3Z" />
                    </svg>
                    <span className="leading-relaxed text-basalto-800">
                      <strong className="font-cond font-medium text-mar-900">
                        {v.titulo}
                      </strong>{" "}
                      — {v.texto}
                    </span>
                  </li>
                ))}
              </ul>

              <ButtonLink href="/socios" variante="secundario" className="mt-10">
                Saber mais
              </ButtonLink>
            </div>

            <div>
              <SectionTitle rotulo="Cronologia">A nossa história</SectionTitle>
              <ol className="mt-10 space-y-8">
                {cronologia.map((m) => (
                  <li key={m.titulo} className="border-l-2 border-mar-700 pl-5">
                    <p className="rotulo text-ouro-600">{m.ano}</p>
                    <h3 className="mt-1 text-2xl font-medium text-mar-900">
                      {m.titulo}
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-basalto-700">
                      {m.texto}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>
      </div>

      {/* Os botes */}
      <div className="bg-mar-950">
        <Section>
          <SectionTitle rotulo="Património" claro>
            Quatro botes baleeiros
          </SectionTitle>
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <p className="text-lg leading-relaxed text-mar-100">
              Os quatro botes do clube estão classificados como Património
              Regional dos Açores. Saíram da época em que a baleação era
              trabalho e hoje continuam a sair ao mar, à vela e a remo, nas
              provas do circuito regional.
            </p>
            <p className="leading-relaxed text-mar-200">
              A manutenção é feita pelos próprios sócios: carpintaria, pintura,
              cabos e aparelho. É um trabalho contínuo, que depende das quotas
              e dos apoios que o clube consegue angariar. Preservar os botes é
              a razão pela qual o clube existe — e a razão pela qual a quota
              anual importa.
            </p>
          </div>

          <ButtonLink href="/socios/adesao" variante="primario" className="mt-10">
            Apoiar o clube
          </ButtonLink>
        </Section>
      </div>

      {/* Órgãos sociais */}
      <Section>
        <SectionTitle rotulo="Governação">Órgãos sociais</SectionTitle>
        <p className="mt-6 max-w-2xl leading-relaxed text-basalto-700">
          Eleitos em Assembleia Geral. A gestão é aberta e sujeita a prestação
          de contas aos sócios.
        </p>

        <div className="mt-8">
          <Aviso tom="atencao" titulo="A preencher">
            Os nomes abaixo estão por confirmar. Atualize-os em{" "}
            <code className="bg-white/60 px-1 py-0.5 text-xs">
              src/content/orgaos.ts
            </code>{" "}
            com o resultado do último ato eleitoral.
          </Aviso>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {orgaosSociais.map((orgao) => (
            <Card key={orgao.nome}>
              <h3 className="text-lg font-medium text-mar-900">{orgao.nome}</h3>
              <dl className="mt-4 space-y-3 text-sm">
                {orgao.membros.map((m, i) => (
                  <div key={`${m.cargo}-${i}`}>
                    <dt className="font-cond text-xs tracking-wide text-basalto-600 uppercase">
                      {m.cargo}
                    </dt>
                    <dd className="text-basalto-900">{m.nome}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          ))}
        </div>

        <div className="mt-10">
          <Card className="bg-areia-50">
            <h3 className="text-lg font-medium text-mar-900">Documentos</h3>
            <p className="mt-2 text-sm leading-relaxed text-basalto-700">
              Os estatutos, o regulamento interno e os relatórios de atividades
              podem ser consultados na sede ou pedidos por email.
            </p>
            <ButtonLink
              href={`mailto:${clube.contactos.email}?subject=Pedido%20de%20documentos`}
              variante="claro"
              className="mt-5"
            >
              Pedir documentos
            </ButtonLink>
          </Card>
        </div>
      </Section>
    </>
  );
}
