import Link from "next/link";
import { clube } from "@/content/clube";
import { atividades } from "@/content/atividades";
import { noticiasOrdenadas } from "@/content/noticias";
import { categorias } from "@/content/quotas";
import { formatarData, formatarEuros } from "@/lib/format";
import { HeroArt } from "@/components/hero-art";
import { icones } from "@/components/icons";
import {
  ButtonLink,
  Card,
  Section,
  SectionTitle,
} from "@/components/ui";

const numeros = [
  { valor: "6", rotulo: "modalidades no mar e em terra" },
  { valor: "2", rotulo: "botes baleeiros na frota" },
  { valor: "1", rotulo: "Casa dos Botes, no coração da freguesia" },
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
          <p className="text-sm font-semibold tracking-[0.18em] text-coral-300 uppercase">
            {clube.localidade} · {clube.concelho} · Ilha do {clube.ilha}
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            O mar à nossa porta, desde sempre
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mar-100 sm:text-xl">
            Somos um clube de mar numa freguesia de baleeiros. Levamos os botes
            à regata, ensinamos os mais novos a ler a ondulação e abrimos a
            costa das Ribeiras a quem quer conhecê-la de perto.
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
      <div className="border-b border-mar-900/10 bg-areia-50">
        <dl className="container-page grid gap-8 py-10 sm:grid-cols-3">
          {numeros.map((n) => (
            <div key={n.rotulo}>
              <dt className="sr-only">{n.rotulo}</dt>
              <dd>
                <span className="block font-display text-4xl font-semibold text-mar-800">
                  {n.valor}
                </span>
                <span className="mt-1 block text-sm text-basalto-600">
                  {n.rotulo}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Quem somos, em breve */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionTitle>Um clube feito de tripulações</SectionTitle>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-basalto-800">
              <p>
                Em Santa Cruz das Ribeiras, o mar nunca foi paisagem: foi
                trabalho. Os botes que hoje levamos à regata são os mesmos
                modelos que saíam daqui atrás das baleias, e há famílias na
                freguesia que contam essa história em primeira pessoa.
              </p>
              <p>
                O clube existe para manter esse saber vivo e para o passar
                adiante — com treinos regulares, uma frota cuidada e uma escola
                de mar aberta às crianças do concelho. Não somos um clube de
                espetáculo. Somos pessoas que armam o bote ao sábado de manhã.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/o-clube" variante="secundario">
                Conhecer o clube
              </ButtonLink>
              <ButtonLink href="/contactos" variante="claro">
                Falar connosco
              </ButtonLink>
            </div>
          </div>

          <Card className="bg-areia-50">
            <h3 className="font-display text-xl font-semibold text-mar-900">
              Quotas a partir de {formatarEuros(
                Math.min(...categorias.map((c) => c.quotaAnualCentimos)),
              )}{" "}
              por ano
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-basalto-700">
              Ser sócio dá acesso às atividades, ao varadouro e ao material do
              clube — e sustenta a frota e a formação dos mais novos.
            </p>
            <ul className="mt-6 divide-y divide-mar-900/10 border-y border-mar-900/10">
              {categorias.map((c) => (
                <li
                  key={c.id}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <span className="text-sm font-medium text-basalto-900">
                    {c.nome}
                  </span>
                  <span className="text-sm font-semibold whitespace-nowrap text-mar-800">
                    {formatarEuros(c.quotaAnualCentimos)}
                    <span className="font-normal text-basalto-600">/ano</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/socios"
              className="mt-5 inline-block text-sm font-semibold text-coral-700 underline-offset-4 hover:underline"
            >
              Ver direitos, deveres e como aderir →
            </Link>
          </Card>
        </div>
      </Section>

      {/* Atividades */}
      <div className="bg-areia-50">
        <Section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle>O que fazemos no mar</SectionTitle>
            <Link
              href="/atividades"
              className="text-sm font-semibold text-coral-700 underline-offset-4 hover:underline"
            >
              Todas as atividades →
            </Link>
          </div>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {atividades.map((a) => {
              const Icone = icones[a.icone];
              return (
                <li key={a.slug}>
                  <Card className="h-full transition-shadow hover:shadow-md">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-mar-50 text-mar-700">
                      <Icone className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-mar-900">
                      {a.nome}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-basalto-700">
                      {a.resumo}
                    </p>
                    <p className="mt-4 text-xs font-medium tracking-wide text-basalto-600 uppercase">
                      {a.epoca}
                    </p>
                  </Card>
                </li>
              );
            })}
          </ul>
        </Section>
      </div>

      {/* Notícias */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle>Últimas notícias</SectionTitle>
          <Link
            href="/noticias"
            className="text-sm font-semibold text-coral-700 underline-offset-4 hover:underline"
          >
            Arquivo completo →
          </Link>
        </div>

        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {destaques.map((n) => (
            <li key={n.slug}>
              <article className="flex h-full flex-col">
                <div className="flex items-center gap-3 text-xs">
                  <span className="rounded-full bg-mar-50 px-2.5 py-1 font-semibold text-mar-800">
                    {n.categoria}
                  </span>
                  <time dateTime={n.data} className="text-basalto-600">
                    {formatarData(n.data)}
                  </time>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-mar-900">
                  <Link
                    href={`/noticias/${n.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {n.titulo}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-basalto-700">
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
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold text-white sm:text-4xl">
            Há sempre lugar para mais um a bordo
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-mar-100">
            A adesão faz-se online em poucos minutos. Pode pagar a joia e a
            primeira quota por MB WAY, Multibanco ou cartão.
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
