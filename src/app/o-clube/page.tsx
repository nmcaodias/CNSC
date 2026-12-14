import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { cronologia, missao, orgaosSociais, valores } from "@/content/orgaos";
import { botesConhecidos, lanchasConhecidas } from "@/content/botes";
import Image from "next/image";
import { ButtonLink, PageHeader, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";

export const metadata: Metadata = {
  title: "O Clube",
  description: `Fundado em ${clube.fundacao}, o Clube Náutico de Santa Cruz das Ribeiras é guardião de quatro botes baleeiros classificados como Património Regional dos Açores.`,
  alternates: { canonical: "/o-clube" },
};

const nomes = botesConhecidos.map((e) => e.nome);
const nomesDosBotes =
  nomes.length > 1
    ? `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}`
    : nomes.join("");

/** Junta numa linha só os membros que partilham o cargo (os vogais). */
function agrupar(membros: readonly { cargo: string; nome: string }[]) {
  const plurais: Record<string, string> = {
    Vogal: "Vogais",
    "Vice-presidente": "Vice-presidentes",
    Secretário: "Secretários",
  };
  const grupos: { cargo: string; plural: string; nomes: string[] }[] = [];
  for (const m of membros) {
    const existente = grupos.find((g) => g.cargo === m.cargo);
    if (existente) existente.nomes.push(m.nome);
    else
      grupos.push({
        cargo: m.cargo,
        plural: plurais[m.cargo] ?? m.cargo,
        nomes: [m.nome],
      });
  }
  return grupos;
}

const preenchidos = orgaosSociais.filter((o) =>
  o.membros.every((m) => m.nome !== "A CONFIRMAR"),
);

export default function OClube() {
  return (
    <>
      <PageHeader
        sobretitulo="O Clube"
        titulo="Fundado em 2001, nas Ribeiras"
        descricao={missao}
        foto="frotaDianteDaVila"
      />

      {/* Quem somos */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionTitle rotulo="Quem somos">
            Uma casa de mar numa freguesia de baleeiros
          </SectionTitle>

          <div className="space-y-6 text-lg leading-relaxed text-tinta-700">
            <p>
              O Clube Náutico de Santa Cruz das Ribeiras foi fundado a{" "}
              <strong className="font-medium text-tinta-950">
                {clube.fundacao}
              </strong>
              , com sede no {clube.morada.linha1}, em {clube.localidade}.
            </p>
            <p>
              É guardião de quatro botes baleeiros classificados como Património
              Regional dos Açores. Não são peças de museu: são armados, mantidos
              e levados ao mar pelos sócios, que asseguram a carpintaria, a
              pintura e o aparelho.
            </p>
            <p>
              A atividade divide-se entre a competição, a formação e o apoio a
              quem quer usar a costa das Ribeiras. Tudo é feito por voluntários,
              com uma direção eleita em Assembleia Geral e sujeita a prestação
              de contas.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {[
            fotos.botesNaRampa,
            fotos.igrejaEOsBotes,
            fotos.velaDaAve,
            fotos.companhaAoRemoNoPorto,
          ].map((f) => (
            <div key={f.src.src}>
              <Foto
                foto={f}
                proporcao="cartao"
                sizes="(min-width: 640px) 24rem, 100vw"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* Valores */}
      <Section className="border-t border-tinta-200 !pt-16">
        <SectionTitle rotulo="Valores">O que nos orienta</SectionTitle>
        <dl className="mt-12 grid gap-px bg-tinta-200 sm:grid-cols-2 lg:grid-cols-3">
          {valores.map((v, i) => (
            <div key={v.titulo} className="bg-papel p-7">
              <span className="numeral">{String(i + 1).padStart(2, "0")}</span>
              <dt className="mt-5 text-xl font-medium tracking-tight text-tinta-950">
                {v.titulo}
              </dt>
              <dd className="mt-2 leading-relaxed text-tinta-500">{v.texto}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Cronologia — faixa escura, sobre a casa dos botes (não é a sede:
          a sede é no Largo do Ramal) */}
      <section className="relative isolate overflow-hidden bg-noite-950 text-white">
        <Image
          src={fotos.casaDosBotes.src}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="absolute inset-0 -z-20 object-cover object-[40%_38%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-noite-950/62 via-noite-950/86 to-noite-950/93"
        />
        <div className="container-page py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionTitle rotulo="Cronologia" claro>
              A nossa história
            </SectionTitle>

            <ol className="divide-y divide-white/15 border-y border-white/15">
              {cronologia.map((m) => (
                <li
                  key={m.titulo}
                  className="grid gap-2 py-7 sm:grid-cols-[9rem_1fr] sm:gap-8"
                >
                  <span className="rotulo pt-1.5 !text-white/55">{m.ano}</span>
                  <div>
                    <h3 className="text-xl text-white">{m.titulo}</h3>
                    <p className="mt-2 leading-relaxed text-white/75">
                      {m.texto}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Os botes — secção normal, como as outras da página: a faixa de
          fundo fica para a cronologia, que vem logo acima. */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionTitle rotulo="Património">
            Quatro botes baleeiros
          </SectionTitle>

          <div>
            <p className="text-xl leading-relaxed text-tinta-950">
              Preservar os botes é a razão pela qual o clube existe — e a razão
              pela qual a quota anual importa.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-tinta-700">
              Saíram da época em que a baleação era trabalho e hoje continuam a
              sair ao mar, à vela e a remo, nas provas do circuito regional. A
              manutenção é contínua e depende das quotas e dos apoios que o
              clube consegue angariar.
            </p>
            <div className="mt-10">
              <ButtonLink href="/socios/adesao">Apoiar o clube</ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* A frota tem página própria, com as fotografias de cada bote */}
      <Section className="border-t border-tinta-200 !pt-16">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-20">
          <SectionTitle rotulo="A frota">Os quatro botes</SectionTitle>
          <div>
            <p className="leading-relaxed text-tinta-700">
              {nomesDosBotes}, todos classificados como Património Regional dos
              Açores, e a lancha{" "}
              {lanchasConhecidas.map((e) => e.nome).join(", ")}. Cada bote tem a
              sua ficha, com os resultados da época e as obras feitas.
            </p>
            <div className="mt-6">
              <ButtonLink href="/competicao/botes" variante="secundario">
                Conhecer os botes
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Órgãos sociais */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionTitle rotulo="Governação">Órgãos sociais</SectionTitle>
            <p className="mt-6 leading-relaxed text-tinta-700">
              Eleitos em Assembleia Geral. Os estatutos, o regulamento interno e
              os relatórios de atividades podem ser consultados na sede ou
              pedidos por email.
            </p>
            <div className="mt-8">
              <ButtonLink
                href={`mailto:${clube.contactos.email}?subject=Pedido%20de%20documentos`}
                variante="secundario"
              >
                Pedir documentos
              </ButtonLink>
            </div>
          </div>

          <div>
            <div className="space-y-10">
              {preenchidos.map((orgao) => (
                <div key={orgao.nome}>
                  <h3 className="rotulo">{orgao.nome}</h3>
                  <dl className="mt-4 divide-y divide-tinta-200 border-y border-tinta-200">
                    {agrupar(orgao.membros).map((g) => (
                      <div
                        key={g.cargo}
                        className="flex items-baseline justify-between gap-6 py-3"
                      >
                        <dt className="shrink-0 text-[0.9375rem] text-tinta-500">
                          {g.nomes.length > 1 ? g.plural : g.cargo}
                        </dt>
                        <dd
                          className={`text-[0.9375rem] text-tinta-900 ${
                            g.nomes.length > 6
                              ? "flex-1 gap-x-8 sm:columns-2"
                              : "text-right"
                          }`}
                        >
                          {g.nomes.map((n) => (
                            <span key={n} className="block break-inside-avoid">
                              {n}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
