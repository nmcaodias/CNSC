import Image from "next/image";
import Link from "@/components/ligacao";
import { clube } from "@/content/clube";
import { atividades } from "@/content/atividades";
import { IconeAtividade } from "@/components/icones";
import { obterNoticias } from "@/lib/noticias";
import { categoriaPadrao } from "@/content/quotas";
import { formatarData, formatarEuros } from "@/lib/format";
import { ButtonLink, Section, SectionTitle, Seta } from "@/components/ui";
import { Capa } from "@/components/capa";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";

// O terceiro é da época de 2026 (relatório de atividades da Direção):
// atualize-o no fim de cada época. O quarto lugar da faixa é o convite
// "Junta-te ao clube", mais abaixo: é um convite a ser atleta e a participar
// nas atividades, não a pagar quota (isso é na página dos sócios).
const numeros = [
  { valor: "04", rotulo: "botes baleeiros classificados" },
  {
    valor: String(new Date().getFullYear() - clube.anoFundacao).padStart(
      2,
      "0",
    ),
    rotulo: `anos de clube, desde ${clube.anoFundacao}`,
  },
  { valor: "02", rotulo: "títulos da Rota dos Baleeiros em 2026" },
];

// Linhas entre os números: uma coluna no telemóvel, duas no tablet,
// quatro no ecrã largo.
const separadores = [
  "sm:pr-8",
  "border-t sm:border-t-0 sm:border-l sm:pl-8 lg:pr-8",
  "border-t sm:pr-8 lg:border-t-0 lg:border-l lg:pl-8",
  "border-t sm:border-l sm:pl-8 lg:border-t-0",
];

const galeria = [
  fotos.costa,
  fotos.boteRosa,
  fotos.piscina,
  fotos.proaDoBoteEaMontanha,
  fotos.remosAoAlto,
  fotos.muralDoCais,
  fotos.acoreanaCompleta,
  fotos.ondasNaVila,
];

// As últimas notícias vêm do Drive: a página volta a lê-lo de hora a hora.
/** O que se encontra no Portal da transparência. */
const transparencia = [
  {
    href: "/transparencia#contas",
    titulo: "Contas à vista",
    texto: "Receitas e despesas do ano, por categoria, em gráficos.",
  },
  {
    href: "/transparencia#relatorios",
    titulo: "Relatórios",
    texto: "O relatório de atividades e contas de cada ano.",
  },
  {
    href: "/transparencia#documentos",
    titulo: "Documentos",
    texto: "Os estatutos e os regulamentos que regem o clube.",
  },
] as const;

export const revalidate = 3600;

export default async function Home() {
  const { noticias } = await obterNoticias();
  const destaques = noticias.slice(0, 3);

  return (
    <>
      {/* Capa */}
      <Capa>
        <p className="rotulo !text-white/70">
          {clube.localidade} · Ilha do {clube.ilha} · Açores
        </p>
        <h1 className="mt-5 max-w-[20ch] text-[2.5rem] leading-[1.05] text-white sm:text-6xl lg:text-[4.25rem]">
          {clube.lema}
        </h1>
      </Capa>

      {/* Introdução */}
      <Section className="!pb-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <p className="max-w-2xl text-xl leading-relaxed text-tinta-900 sm:text-2xl sm:leading-[1.45]">
            Clube náutico fundado em {clube.anoFundacao}, guardião de quatro
            botes baleeiros classificados como Património Regional dos Açores.
            Vela, remo, formação e pesca desportiva, para todas as idades.
          </p>
          <p className="text-[0.9375rem] leading-relaxed text-tinta-500 lg:pt-2">
            Na capa: {fotos.capaRegata.legenda}. Sobre a autoria das fotografias
            deste site, veja os{" "}
            <Link
              href="/creditos"
              className="underline decoration-tinta-300 underline-offset-4 hover:text-tinta-950"
            >
              créditos
            </Link>
            .
          </p>
        </div>
      </Section>

      {/* Números */}
      <div className="border-y border-tinta-200">
        <dl className="container-page grid sm:grid-cols-2 lg:grid-cols-4">
          {numeros.map((n, i) => (
            <div
              key={n.rotulo}
              className={`border-tinta-200 py-8 ${separadores[i]}`}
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
          {/* O quarto lugar: o convite */}
          <div className={`border-tinta-200 py-8 ${separadores[3]}`}>
            <dt className="sr-only">Ser atleta do clube</dt>
            <dd>
              <Link
                href="/atividades#participar"
                className="group block rounded-lg focus-visible:outline-offset-4"
              >
                <span className="flex h-10 items-center gap-2.5 text-[1.75rem] font-medium tracking-tight whitespace-nowrap text-tinta-950 transition-colors group-hover:text-mar-600">
                  Junta-te ao clube
                  <span
                    aria-hidden="true"
                    className="text-2xl transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
                <span className="mt-2 block text-[0.9375rem] leading-snug text-tinta-500">
                  Sê nosso atleta: vela, remo e pesca desportiva
                </span>
              </Link>
            </dd>
          </div>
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
                {clube.fundacao}, para preservar o património baleeiro e náutico
                da ilha do Pico, promover a formação náutica e abrir o mar à
                participação comunitária.
              </p>
              <p>
                Os quatro botes estão classificados como Património Regional dos
                Açores e continuam a sair ao mar, à vela e a remo, nas provas do
                circuito regional. A manutenção é feita por mestres
                carpinteiros, com a ajuda dos sócios e de voluntários.
              </p>
            </div>
            <div className="mt-9">
              <Seta href="/o-clube/historia">Conhecer a história</Seta>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-[1.4fr_1fr] sm:gap-8">
          <div>
            <Foto
              foto={fotos.vistaRibeiras}
              proporcao="paisagem"
              sizes="(min-width: 1024px) 44rem, (min-width: 640px) 60vw, 100vw"
            />
          </div>
          <div>
            <Foto
              foto={fotos.aMeterNaAgua}
              proporcao="paisagem"
              sizes="(min-width: 1024px) 30rem, (min-width: 640px) 40vw, 100vw"
            />
          </div>
        </div>
      </Section>

      {/* Faixa: regata */}
      <div className="relative isolate">
        <div className="relative aspect-[16/7] w-full sm:aspect-[32/9]">
          <Image
            src={fotos.aBordo.src}
            alt={fotos.aBordo.alt}
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-cover object-[45%_72%]"
          />
        </div>
      </div>

      {/* Atividades */}
      <Section className="border-t border-tinta-200">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle rotulo="Atividades">O que fazemos</SectionTitle>
          <Seta href="/atividades">Todas as atividades</Seta>
        </div>

        <ul className="mt-14 grid gap-px bg-tinta-200 sm:grid-cols-2 lg:grid-cols-3">
          {atividades.map((a, i) => (
            <li key={a.slug} className="bg-papel">
              <a
                href={`/atividades#${a.slug}`}
                className="group flex h-full flex-col p-7 transition-colors hover:bg-tinta-50"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="numeral">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <IconeAtividade
                    slug={a.slug}
                    className="w-12 text-tinta-400 transition-colors group-hover:text-mar-500"
                  />
                </div>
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
      <section className="relative isolate overflow-hidden bg-noite-950 text-white">
        <Image
          src={fotos.caisCheioDeBotes.src}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="absolute inset-0 -z-20 object-cover object-[70%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-noite-950/95 via-noite-950/88 to-noite-950/82"
        />
        <div className="container-page py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <p className="rotulo !text-white/55">Sócios</p>
              <p className="mt-6 text-6xl font-medium tracking-tight tabular-nums sm:text-7xl">
                {formatarEuros(categoriaPadrao.quotaAnualCentimos)}
              </p>
              <p className="mt-3 text-[0.9375rem] text-white/60">
                por ano, com inscrição gratuita
              </p>
            </div>

            <div>
              <h2 className="text-3xl leading-[1.15] text-white sm:text-4xl">
                O clube vive dos seus sócios
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/80">
                Ser sócio é fazer parte de uma comunidade com raízes no mar. A
                quota sustenta os nossos botes e a formação dos mais novos, e dá
                acesso a todas as atividades.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink
                  href="/socios/adesao"
                  variante="secundario"
                  className="!border-white !bg-white !text-noite-950 hover:!bg-white/85"
                >
                  Tornar-me sócio
                </ButtonLink>
                <ButtonLink href="/socios#beneficios" variante="contorno">
                  Ver benefícios
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notícias — sem nenhuma publicada, a secção não aparece. */}
      {destaques.length > 0 && (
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
      )}

      {/* Transparência: também está no menu; aqui mostra-se o que há no
          portal, com atalhos para cada parte. */}
      <Section className="border-t border-tinta-200">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionTitle rotulo="Transparência">
              As contas do clube, à vista de todos
            </SectionTitle>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-tinta-700">
              O clube vive das quotas, dos apoios públicos, das receitas das
              suas atividades e do trabalho e empenho dos sócios e de toda a
              comunidade. Quem contribui tem direito a saber de onde vem cada
              euro e para onde vai.
            </p>
            <div className="mt-9">
              <ButtonLink href="/transparencia">
                Portal da transparência
              </ButtonLink>
            </div>
          </div>

          <ul className="divide-y divide-tinta-200 self-start border-y border-tinta-200">
            {transparencia.map((t) => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  className="group grid gap-2 py-6 transition-colors hover:bg-tinta-50 sm:grid-cols-[12rem_1fr] sm:gap-8"
                >
                  <span className="text-xl group-hover:text-mar-700">
                    {t.titulo}
                  </span>
                  <span className="leading-relaxed text-tinta-500">
                    {t.texto}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Galeria */}
      <Section className="border-t border-tinta-200">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle rotulo="Imagens">
            A casa, a costa e a companha
          </SectionTitle>
          <Seta href="/galeria">Ver a galeria</Seta>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {galeria.map((f) => (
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

      {/* Fecho */}
      <section className="border-t border-tinta-200">
        <div className="container-page py-20 text-center sm:py-28">
          <h2 className="mx-auto max-w-[18ch] text-3xl leading-[1.1] sm:text-5xl">
            Há sempre lugar para mais um na companha
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-tinta-700">
            O pedido de adesão faz-se online em poucos minutos. A quota paga-se
            por transferência bancária.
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
