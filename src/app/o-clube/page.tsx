import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { cronologia, missao, orgaosSociais, valores } from "@/content/orgaos";
import Image from "next/image";
import { Aviso, ButtonLink, PageHeader, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";

export const metadata: Metadata = {
  title: "O Clube",
  description: `Fundado em ${clube.fundacao}, o Clube Náutico de Santa Cruz das Ribeiras é guardião de quatro botes baleeiros classificados como Património Regional dos Açores.`,
  alternates: { canonical: "/o-clube" },
};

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
const porConfirmar = orgaosSociais
  .filter((o) => o.membros.some((m) => m.nome === "A CONFIRMAR"))
  .map((o) =>
    o.nome === "Conselho Fiscal"
      ? "o Conselho Fiscal"
      : "a Mesa da Assembleia Geral",
  );

export default function OClube() {
  return (
    <>
      <PageHeader
        sobretitulo="O Clube"
        titulo="Fundado em 2001, nas Ribeiras"
        descricao={missao}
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
              É guardião de quatro botes baleeiros classificados como
              Património Regional dos Açores. Não são peças de museu: são
              armados, mantidos e levados ao mar pelos sócios, que asseguram a
              carpintaria, a pintura e o aparelho.
            </p>
            <p>
              A atividade divide-se entre a competição, a formação e o apoio a
              quem quer usar a costa das Ribeiras. Tudo é feito por
              voluntários, com uma direção eleita em Assembleia Geral e sujeita
              a prestação de contas.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {[
            fotos.sedeDoClube,
            fotos.botesNoCais,
            fotos.boteAVela2026,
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
              <span className="numeral">
                {String(i + 1).padStart(2, "0")}
              </span>
              <dt className="mt-5 text-xl font-medium tracking-tight text-tinta-950">
                {v.titulo}
              </dt>
              <dd className="mt-2 leading-relaxed text-tinta-500">{v.texto}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Cronologia */}
      <Section className="border-t border-tinta-200 !pt-16">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionTitle rotulo="Cronologia">A nossa história</SectionTitle>

          <div>
          <ol className="divide-y divide-tinta-200 border-y border-tinta-200">
            {cronologia.map((m) => (
              <li key={m.titulo} className="grid gap-2 py-7 sm:grid-cols-[9rem_1fr] sm:gap-8">
                <span className="rotulo pt-1.5">{m.ano}</span>
                <div>
                  <h3 className="text-xl">{m.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-tinta-700">
                    {m.texto}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <figure className="mt-10 grid gap-5 sm:grid-cols-[18rem_1fr] sm:items-center sm:gap-8">
            <Foto
              foto={fotos.remoPico}
              proporcao="paisagem"
              sizes="(min-width: 640px) 18rem, 100vw"
            />
            <figcaption className="text-[0.9375rem] leading-relaxed text-tinta-500">
              Os mesmos botes que saíam à baleia saem hoje a remos e à vela,
              com companhas do clube. Mudou o motivo; o barco e o gesto são os
              mesmos.
            </figcaption>
          </figure>
          </div>
        </div>
      </Section>

      {/* Mosaico: a casa e o porto */}
      <Section className="border-t border-tinta-200 !pt-16">
        <SectionTitle rotulo="Imagens">A casa, o porto e a companha</SectionTitle>
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            fotos.aMeterNaAgua,
            fotos.aArrumarOsRemos,
            fotos.guindasteDoCais,
            fotos.telhadosDaVila,
            fotos.boteJuntoARocha,
            fotos.vilaEIgreja,
            fotos.marGrossoNoMolhe,
            fotos.portoVistoDeCima,
          ].map((f) => (
            <li key={f.src.src}>
              <Foto
                foto={f}
                proporcao="quadrada"
                sizes="(min-width: 1024px) 18rem, 45vw"
              />
            </li>
          ))}
        </ul>
      </Section>

      {/* Os botes */}
      <section className="relative isolate overflow-hidden bg-noite-950 text-white">
        <Image
          src={fotos.velaAncora.src}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="absolute inset-0 -z-20 object-cover object-[55%_40%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-noite-950/95 via-noite-950/85 to-noite-950/65"
        />
        <div className="container-page py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionTitle rotulo="Património" claro>
              Quatro botes baleeiros
            </SectionTitle>

            <div>
              <p className="text-xl leading-relaxed text-white">
                Preservar os botes é a razão pela qual o clube existe — e a
                razão pela qual a quota anual importa.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-tinta-300">
                Saíram da época em que a baleação era trabalho e hoje
                continuam a sair ao mar, à vela e a remo, nas provas do
                circuito regional. A manutenção é contínua e depende das
                quotas e dos apoios que o clube consegue angariar.
              </p>
              <div className="mt-10">
                <ButtonLink
                  href="/socios/adesao"
                  variante="secundario"
                  className="!border-white !bg-white !text-noite-950 hover:!bg-white/85"
                >
                  Apoiar o clube
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Órgãos sociais */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionTitle rotulo="Governação">Órgãos sociais</SectionTitle>
            <p className="mt-6 leading-relaxed text-tinta-700">
              Eleitos em Assembleia Geral. Os estatutos, o regulamento interno
              e os relatórios de atividades podem ser consultados na sede ou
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
            {porConfirmar.length > 0 && (
              <div className="mb-8">
                <Aviso tom="atencao" titulo="A preencher">
                  Faltam os nomes d{porConfirmar.join(" e d")}. Enquanto não
                  chegarem, esses órgãos não aparecem aqui.
                </Aviso>
              </div>
            )}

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

      {/* Valores */}
      <Section className="border-t border-tinta-200 !pt-16">
        <SectionTitle rotulo="Valores">O que nos orienta</SectionTitle>
        <dl className="mt-12 grid gap-px bg-tinta-200 sm:grid-cols-2 lg:grid-cols-3">
          {valores.map((v, i) => (
            <div key={v.titulo} className="bg-papel p-7">
              <span className="numeral">
                {String(i + 1).padStart(2, "0")}
              </span>
              <dt className="mt-5 text-xl font-medium tracking-tight text-tinta-950">
                {v.titulo}
              </dt>
              <dd className="mt-2 leading-relaxed text-tinta-500">{v.texto}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Cronologia */}
      <Section className="border-t border-tinta-200 !pt-16">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionTitle rotulo="Cronologia">A nossa história</SectionTitle>

          <div>
          <ol className="divide-y divide-tinta-200 border-y border-tinta-200">
            {cronologia.map((m) => (
              <li key={m.titulo} className="grid gap-2 py-7 sm:grid-cols-[9rem_1fr] sm:gap-8">
                <span className="rotulo pt-1.5">{m.ano}</span>
                <div>
                  <h3 className="text-xl">{m.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-tinta-700">
                    {m.texto}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <figure className="mt-10 grid gap-5 sm:grid-cols-[18rem_1fr] sm:items-center sm:gap-8">
            <Foto
              foto={fotos.remoPico}
              proporcao="paisagem"
              sizes="(min-width: 640px) 18rem, 100vw"
            />
            <figcaption className="text-[0.9375rem] leading-relaxed text-tinta-500">
              Os mesmos botes que saíam à baleia saem hoje a remos e à vela,
              com companhas do clube. Mudou o motivo; o barco e o gesto são os
              mesmos.
            </figcaption>
          </figure>
          </div>
        </div>
      </Section>

      {/* Mosaico: a casa e o porto */}
      <Section className="border-t border-tinta-200 !pt-16">
        <SectionTitle rotulo="Imagens">A casa, o porto e a companha</SectionTitle>
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            fotos.aMeterNaAgua,
            fotos.aArrumarOsRemos,
            fotos.guindasteDoCais,
            fotos.telhadosDaVila,
            fotos.boteJuntoARocha,
            fotos.vilaEIgreja,
            fotos.marGrossoNoMolhe,
            fotos.portoVistoDeCima,
          ].map((f) => (
            <li key={f.src.src}>
              <Foto
                foto={f}
                proporcao="quadrada"
                sizes="(min-width: 1024px) 18rem, 45vw"
              />
            </li>
          ))}
        </ul>
      </Section>

      {/* Os botes */}
      <section className="relative isolate overflow-hidden bg-noite-950 text-white">
        <Image
          src={fotos.velaAncora.src}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="absolute inset-0 -z-20 object-cover object-[55%_40%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-noite-950/95 via-noite-950/85 to-noite-950/65"
        />
        <div className="container-page py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionTitle rotulo="Património" claro>
              Quatro botes baleeiros
            </SectionTitle>

            <div>
              <p className="text-xl leading-relaxed text-white">
                Preservar os botes é a razão pela qual o clube existe — e a
                razão pela qual a quota anual importa.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-tinta-300">
                Saíram da época em que a baleação era trabalho e hoje
                continuam a sair ao mar, à vela e a remo, nas provas do
                circuito regional. A manutenção é contínua e depende das
                quotas e dos apoios que o clube consegue angariar.
              </p>
              <div className="mt-10">
                <ButtonLink
                  href="/socios/adesao"
                  variante="secundario"
                  className="!border-white !bg-white !text-noite-950 hover:!bg-white/85"
                >
                  Apoiar o clube
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Órgãos sociais */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionTitle rotulo="Governação">Órgãos sociais</SectionTitle>
            <p className="mt-6 leading-relaxed text-tinta-700">
              Eleitos em Assembleia Geral. Os estatutos, o regulamento interno
              e os relatórios de atividades podem ser consultados na sede ou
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
            <div className="mb-8">
              <Aviso tom="atencao" titulo="A preencher">
                Os nomes abaixo estão por confirmar. Atualize-os em{" "}
                <code className="font-mono text-xs">src/content/orgaos.ts</code>{" "}
                com o resultado do último ato eleitoral.
              </Aviso>
            </div>

            <div className="space-y-10">
              {orgaosSociais.map((orgao) => (
                <div key={orgao.nome}>
                  <h3 className="rotulo">{orgao.nome}</h3>
                  <dl className="mt-4 divide-y divide-tinta-200 border-y border-tinta-200">
                    {orgao.membros.map((m, i) => (
                      <div
                        key={`${m.cargo}-${i}`}
                        className="flex items-baseline justify-between gap-6 py-3"
                      >
                        <dt className="text-[0.9375rem] text-tinta-500">
                          {m.cargo}
                        </dt>
                        <dd className="text-[0.9375rem] text-tinta-900">
                          {m.nome}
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
