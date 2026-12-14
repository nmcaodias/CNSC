import type { Metadata } from "next";
import { ButtonLink, PageHeader, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";
import { botesConhecidos, lanchasConhecidas } from "@/content/botes";
import { epocaAtual, obras2026 } from "@/content/competicao";

export const metadata: Metadata = {
  title: "Botes",
  description:
    "Os quatro botes baleeiros classificados como Património Regional dos Açores que o clube guarda e põe no mar, e a lancha Açoreana.",
  alternates: { canonical: "/competicao/botes" },
};

const regrasABordo = [
  "Todos a bordo usam colete de salvação, sempre.",
  "Cada saída tem um patrão, que decide se se sai e quem vai a bordo.",
  "Menores só saem com autorização escrita do encarregado de educação.",
  "O mar e as indicações da Capitania mandam: uma saída pode ser cancelada no próprio dia.",
];

export default function Botes() {
  return (
    <>
      <PageHeader
        sobretitulo="Competição"
        titulo="Os botes"
        descricao="Quatro botes baleeiros classificados como Património Regional dos Açores. O clube guarda-os, trata deles e leva-os ao mar."
        foto="companhaSentada"
      />

      {/* Um bote de cada vez, a alternar de lado */}
      <Section>
        <ul className="divide-y divide-tinta-200 border-b border-tinta-200">
          {botesConhecidos.map((b, i) => {
            const resultado = epocaAtual.classificacoes.find(
              (c) => c.registo === b.registo,
            );
            const obra = obras2026[b.registo];
            return (
              <li
                key={b.registo}
                id={b.registo.toLowerCase()}
                className="scroll-mt-24 py-12 first:pt-0 sm:py-16"
              >
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  {b.foto && (
                    <Foto
                      foto={fotos[b.foto]}
                      proporcao="paisagem"
                      sizes="(min-width: 1024px) 34rem, 100vw"
                      className={i % 2 === 1 ? "lg:order-2" : undefined}
                    />
                  )}

                  <div>
                    <p className="font-mono text-[0.875rem] text-tinta-500">
                      {b.registo}
                    </p>
                    <h2 className="mt-2 text-3xl sm:text-[2.5rem] sm:leading-[1.1]">
                      {b.nome}
                    </h2>

                    <dl className="mt-8 divide-y divide-tinta-200 border-y border-tinta-200">
                      {b.ano !== "A CONFIRMAR" && (
                        <div className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                          <dt className="text-tinta-500">Construído</dt>
                          <dd className="text-tinta-900">{b.ano}</dd>
                        </div>
                      )}
                      {b.construtor && (
                        <div className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                          <dt className="text-tinta-500">Mestre</dt>
                          <dd className="text-tinta-900">{b.construtor}</dd>
                        </div>
                      )}
                      {resultado && (
                        <div className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                          <dt className="text-tinta-500">
                            Rota {epocaAtual.ano}
                          </dt>
                          <dd className="leading-relaxed text-tinta-900">
                            Vela {resultado.vela} · Remo masculino{" "}
                            {resultado.remoMasculino}
                            {resultado.remoFeminino !== "—" &&
                              ` · Remo feminino ${resultado.remoFeminino}`}
                            <span className="block text-tinta-500">
                              {resultado.participacoes} participações
                            </span>
                          </dd>
                        </div>
                      )}
                      {obra && (
                        <div className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                          <dt className="text-tinta-500">Obra em 2026</dt>
                          <dd className="leading-relaxed text-tinta-900">
                            {obra}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Património */}
      <Section className="!pt-0">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionTitle rotulo="Património">
            Mais do que barcos de regata
          </SectionTitle>
          <div className="space-y-5 text-lg leading-relaxed text-tinta-700">
            <p>
              Os quatro botes foram classificados como Património Regional dos
              Açores em 2012. Fazem parte da memória de toda a freguesia: o
              clube guarda-os na Casa dos Botes, faz as obras de conservação com
              o apoio da Direção Regional da Cultura e leva-os às regatas.
            </p>
            <p>
              Em 2026, «Bote Baleeiro Açoriano: arte de manuseamento e
              construção nas Lajes do Pico» entrou no Inventário Nacional do
              Património Cultural Imaterial, e o clube é citado na ficha. O
              clube apoia também a candidatura do bote baleeiro à UNESCO.
            </p>
          </div>
        </div>
      </Section>

      {/* A lancha */}
      {lanchasConhecidas.map((e) => (
        <Section key={e.registo} className="border-t border-tinta-200">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            {e.foto && (
              <Foto
                foto={fotos[e.foto]}
                proporcao="paisagem"
                sizes="(min-width: 1024px) 34rem, 100vw"
              />
            )}
            <div>
              <p className="rotulo">A lancha</p>
              <h2 className="mt-4 text-3xl sm:text-[2.5rem] sm:leading-[1.1]">
                {e.nome}
              </h2>
              <p className="mt-2 font-mono text-[0.875rem] text-tinta-500">
                {e.registo}
              </p>
              <p className="mt-6 leading-relaxed text-tinta-700">
                A lancha baleeira do clube. Nas regatas é a embarcação de apoio:
                leva as boias do percurso e acompanha os botes.
              </p>
            </div>
          </div>
        </Section>
      ))}

      {/* Sair num bote */}
      <section className="border-t border-tinta-200">
        <div className="container-page py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <SectionTitle rotulo="A bordo">Sair num bote</SectionTitle>
              <p className="mt-6 leading-relaxed text-tinta-700">
                As companhas são de sócios. Quem nunca remou começa nos treinos,
                ao lado de quem já sabe.
              </p>
              <div className="mt-8">
                <ButtonLink href="/socios/adesao">Tornar-me sócio</ButtonLink>
              </div>
            </div>
            <ul className="divide-y divide-tinta-200 border-y border-tinta-200">
              {regrasABordo.map((r) => (
                <li
                  key={r}
                  className="flex gap-4 py-5 leading-relaxed text-tinta-700"
                >
                  <span aria-hidden="true" className="text-tinta-400">
                    —
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
