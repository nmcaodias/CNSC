import Link from "next/link";
import { clube } from "@/content/clube";
import { atividades, resumoAtividades } from "@/content/atividades";
import { noticiasOrdenadas } from "@/content/noticias";
import { categoriaPadrao, introSocios } from "@/content/quotas";
import { missao } from "@/content/orgaos";
import { formatarData, formatarEuros } from "@/lib/format";
import { HeroArt } from "@/components/hero-art";
import { iconesAtividades } from "@/components/icons";
import { ButtonLink, Card, Section, SectionTitle } from "@/components/ui";

const numeros = [
  { valor: "4", rotulo: "botes baleeiros classificados como Património Regional" },
  { valor: String(new Date().getFullYear() - clube.anoFundacao), rotulo: `anos de clube, desde ${clube.anoFundacao}` },
  { valor: "2", rotulo: "companhas campeãs da Rota dos Baleeiros 2026" },
];

export default function Home() {
  const destaques = noticiasOrdenadas.slice(0, 3);

  return (
    <>
      {/* Herói */}
      <section className="relative isolate overflow-hidden bg-mar-950">
        <div className="absolute inset-0 -z-10">
          <HeroArt className="h-full w-full" />
        </div>
        {/* Véu só do lado do texto, para o contraste não depender da ilustração */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-mar-950 from-10% via-mar-950/70 via-45% to-mar-950/0 to-80%" />

        <div className="container-page flex min-h-[32rem] flex-col justify-center py-20 sm:min-h-[36rem] sm:py-28">
          <p className="rotulo text-ouro-300">
            {clube.localidade} · {clube.concelho} · Ilha do {clube.ilha}
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-normal text-white italic sm:text-5xl lg:text-6xl">
            Guardiões do mar e da tradição baleeira
          </h1>
          <span aria-hidden="true" className="mt-6 block h-0.5 w-16 bg-ouro-400" />
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-mar-100 sm:text-xl">
            {resumoAtividades}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/socios/adesao" variante="primario">
              Tornar-me sócio
            </ButtonLink>
            <ButtonLink href="/socios/quotas" variante="contorno">
              Pagar a minha quota
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Números */}
      <div className="border-b border-mar-900/10 bg-areia-100">
        <dl className="container-page grid gap-8 py-10 sm:grid-cols-3">
          {numeros.map((n) => (
            <div key={n.rotulo}>
              <dt className="sr-only">{n.rotulo}</dt>
              <dd>
                <span className="block font-cond text-4xl font-medium text-mar-800">
                  {n.valor}
                </span>
                <span className="mt-1 block text-sm leading-snug text-basalto-600">
                  {n.rotulo}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* O clube */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionTitle rotulo="O Clube">
              Fundado em {clube.anoFundacao}, nas Ribeiras
            </SectionTitle>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-basalto-800">
              <p>
                O Clube Náutico de Santa Cruz das Ribeiras nasceu a{" "}
                {clube.fundacao} com uma missão clara: {missao.charAt(0).toLowerCase() + missao.slice(1)}
              </p>
              <p>
                Os quatro botes baleeiros que guardamos estão classificados
                como Património Regional dos Açores. Não são peças de museu:
                são armados e levados ao mar pelos sócios, à vela e a remo, nas
                provas do circuito regional.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/o-clube" variante="secundario">
                Conhecer o clube
              </ButtonLink>
              <ButtonLink href="/contactos" variante="claro">
                Falar connosco
              </ButtonLink>
            </div>
          </div>

          <Card className="border-mar-200 bg-mar-50">
            <p className="rotulo text-ouro-600">Sócios</p>
            <h3 className="mt-2 text-2xl font-medium text-mar-900">
              Quota anual de {formatarEuros(categoriaPadrao.quotaAnualCentimos)}
            </h3>
            <p className="mt-4 leading-relaxed text-basalto-700">{introSocios}</p>
            <ul className="mt-6 space-y-2.5 border-t border-mar-900/10 pt-5 text-sm text-basalto-800">
              {[
                "Acesso preferencial a todas as atividades",
                "Prioridade em provas, regatas e campeonatos",
                "Escola de vela e remo com condições especiais",
                "Voto em assembleias e acesso a documentação",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-ouro-500"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/socios"
              className="mt-6 inline-block font-cond text-sm tracking-[0.12em] text-ouro-700 uppercase underline-offset-4 hover:underline"
            >
              Ver benefícios e como aderir →
            </Link>
          </Card>
        </div>
      </Section>

      {/* Atividades */}
      <div className="bg-mar-950">
        <Section>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle rotulo="Atividades" claro>
              O que fazemos no clube
            </SectionTitle>
            <Link
              href="/atividades"
              className="font-cond text-sm tracking-[0.12em] text-ouro-300 uppercase underline-offset-4 hover:underline"
            >
              Ver todas →
            </Link>
          </div>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {atividades.map((a) => {
              const Icone = iconesAtividades[a.icone];
              return (
                <li key={a.slug}>
                  <Link
                    href={`/atividades#${a.slug}`}
                    className="flex h-full flex-col items-center border border-white/15 bg-white/5 p-8 text-center transition-colors hover:border-ouro-400/60 hover:bg-white/10"
                  >
                    <Icone className="h-9 w-9 text-ouro-300" />
                    <h3 className="mt-5 text-xl font-medium text-white">
                      {a.nome}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-mar-200">
                      {a.resumo}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Section>
      </div>

      {/* Notícias */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle rotulo="Notícias">Últimas do clube</SectionTitle>
          <Link
            href="/noticias"
            className="font-cond text-sm tracking-[0.12em] text-ouro-700 uppercase underline-offset-4 hover:underline"
          >
            Arquivo completo →
          </Link>
        </div>

        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {destaques.map((n) => (
            <li key={n.slug}>
              <article className="flex h-full flex-col">
                <div className="flex items-center gap-3 text-xs">
                  <span className="bg-mar-50 px-2.5 py-1 font-cond font-medium tracking-wide text-mar-800 uppercase">
                    {n.categoria}
                  </span>
                  <time dateTime={n.data} className="text-basalto-600">
                    {formatarData(n.data)}
                  </time>
                </div>
                <h3 className="mt-4 text-xl font-medium text-mar-900">
                  <Link
                    href={`/noticias/${n.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {n.titulo}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-basalto-700">
                  {n.resumo}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      {/* Chamada final */}
      <section className="bg-mar-900">
        <div className="container-page py-16 text-center sm:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl font-normal text-white italic sm:text-4xl">
            Há sempre lugar para mais um na companha
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-mar-100">
            A adesão faz-se online em poucos minutos. A quota anual é de{" "}
            {formatarEuros(categoriaPadrao.quotaAnualCentimos)} e pode ser paga
            por MB WAY, Multibanco ou cartão.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/socios/adesao" variante="primario">
              Preencher o pedido de adesão
            </ButtonLink>
            <ButtonLink href="/socios/quotas" variante="contorno">
              Já sou sócio: pagar quota
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
