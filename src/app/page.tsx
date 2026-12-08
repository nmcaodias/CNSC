import { clube } from "@/content/clube";
import { atividades } from "@/content/atividades";
import { noticiasOrdenadas } from "@/content/noticias";
import { categoriaPadrao } from "@/content/quotas";
import { formatarData, formatarEuros } from "@/lib/format";
import { ButtonLink, Section, SectionTitle, Seta } from "@/components/ui";

const numeros = [
  { valor: "04", rotulo: "botes baleeiros classificados" },
  { valor: String(new Date().getFullYear() - clube.anoFundacao).padStart(2, "0"), rotulo: `anos de clube, desde ${clube.anoFundacao}` },
  { valor: "02", rotulo: "títulos na Rota dos Baleeiros 2026" },
];

export default function Home() {
  const destaques = noticiasOrdenadas.slice(0, 3);

  return (
    <>
      {/* Herói */}
      <section className="border-b border-tinta-200">
        <div className="container-page pt-20 pb-16 sm:pt-32 sm:pb-24">
          <p className="rotulo">
            {clube.localidade} · Ilha do {clube.ilha} · Açores
          </p>
          <h1 className="mt-6 max-w-[16ch] text-[2.75rem] leading-[1.02] sm:text-7xl lg:text-[5.25rem]">
            O mar, trabalhado todos os dias
          </h1>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="max-w-xl text-lg leading-relaxed text-tinta-700 sm:text-xl">
              Clube náutico fundado em {clube.anoFundacao}, guardião de quatro
              botes baleeiros classificados como Património Regional dos
              Açores. Vela, remo, formação e pesca desportiva, para todas as
              idades.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/socios/adesao">Tornar-me sócio</ButtonLink>
              <ButtonLink href="/socios/quotas" variante="secundario">
                Pagar quota
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Números */}
      <div className="border-b border-tinta-200">
        <dl className="container-page grid divide-y divide-tinta-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {numeros.map((n, i) => (
            <div
              key={n.rotulo}
              className={`py-8 ${i > 0 ? "sm:pl-8" : ""} ${i < 2 ? "sm:pr-8" : ""}`}
            >
              <dt className="sr-only">{n.rotulo}</dt>
              <dd>
                <span className="block text-4xl font-medium tracking-tight tabular-nums">
                  {n.valor}
                </span>
                <span className="mt-2 block text-[0.9375rem] leading-snug text-tinta-500">
                  {n.rotulo}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* O clube */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionTitle rotulo="O Clube">
            Não guardamos os botes. Levamo-los ao mar.
          </SectionTitle>

          <div>
            <div className="space-y-6 text-lg leading-relaxed text-tinta-700">
              <p>
                O Clube Náutico de Santa Cruz das Ribeiras nasceu a{" "}
                {clube.fundacao}, para preservar o património baleeiro e
                náutico da ilha do Pico, promover a formação náutica e abrir o
                mar à participação comunitária.
              </p>
              <p>
                Os quatro botes estão classificados como Património Regional
                dos Açores — e continuam a sair ao mar, à vela e a remo, nas
                provas do circuito regional. A manutenção é feita pelos
                sócios: carpintaria, pintura, cabos e aparelho.
              </p>
            </div>
            <div className="mt-9">
              <Seta href="/o-clube">Conhecer a história</Seta>
            </div>
          </div>
        </div>
      </Section>

      {/* Atividades */}
      <Section className="border-t border-tinta-200">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle rotulo="Atividades">O que fazemos</SectionTitle>
          <Seta href="/atividades">Todas as atividades</Seta>
        </div>

        <ul className="mt-14 grid gap-px bg-tinta-200 sm:grid-cols-2 lg:grid-cols-3">
          {atividades.map((a, i) => (
            <li key={a.slug} className="bg-white">
              <a
                href={`/atividades#${a.slug}`}
                className="group flex h-full flex-col p-7 transition-colors hover:bg-tinta-50"
              >
                <span className="numeral">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-xl">{a.nome}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-tinta-500">
                  {a.resumo}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* Sócios — o único bloco escuro da página */}
      <section className="bg-tinta-950 text-white">
        <div className="container-page py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <p className="rotulo text-tinta-400">Sócios</p>
              <p className="mt-6 text-6xl font-medium tracking-tight tabular-nums sm:text-7xl">
                {formatarEuros(categoriaPadrao.quotaAnualCentimos)}
              </p>
              <p className="mt-3 text-[0.9375rem] text-tinta-400">
                por ano, sem joia de inscrição
              </p>
            </div>

            <div>
              <h2 className="text-3xl leading-[1.15] text-white sm:text-4xl">
                O clube vive dos seus sócios
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-tinta-300">
                Ser sócio é mais do que pagar uma quota — é fazer parte de uma
                comunidade com raízes no mar. A quota sustenta a frota e a
                formação dos mais novos, e dá acesso preferencial a todas as
                atividades.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink
                  href="/socios/adesao"
                  variante="secundario"
                  className="!border-white !bg-white !text-tinta-950 hover:!bg-tinta-100"
                >
                  Tornar-me sócio
                </ButtonLink>
                <ButtonLink href="/socios" variante="contorno">
                  Ver benefícios
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notícias */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle rotulo="Notícias">Últimas do clube</SectionTitle>
          <Seta href="/noticias">Arquivo completo</Seta>
        </div>

        <ul className="mt-14 divide-y divide-tinta-200 border-t border-tinta-200">
          {destaques.map((n) => (
            <li key={n.slug}>
              <a
                href={`/noticias/${n.slug}`}
                className="group grid gap-3 py-7 transition-colors hover:bg-tinta-50 sm:grid-cols-[10rem_1fr] sm:gap-8"
              >
                <div className="flex items-baseline gap-3 sm:flex-col sm:gap-1.5">
                  <time dateTime={n.data} className="rotulo">
                    {formatarData(n.data)}
                  </time>
                  <span className="rotulo text-tinta-400">{n.categoria}</span>
                </div>
                <div>
                  <h3 className="text-xl group-hover:text-mar-700 sm:text-2xl">
                    {n.titulo}
                  </h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-tinta-500">
                    {n.resumo}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* Fecho */}
      <section className="border-t border-tinta-200">
        <div className="container-page py-20 text-center sm:py-28">
          <h2 className="mx-auto max-w-[18ch] text-3xl leading-[1.1] sm:text-5xl">
            Há sempre lugar para mais um na companha
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-tinta-700">
            A adesão faz-se online em poucos minutos, com pagamento por MB WAY,
            Multibanco ou cartão.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/socios/adesao">Pedido de adesão</ButtonLink>
            <ButtonLink href="/contactos" variante="secundario">
              Falar connosco
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
