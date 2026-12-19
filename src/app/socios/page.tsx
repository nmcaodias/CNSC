import type { Metadata } from "next";
import {
  beneficios,
  categoriaPadrao,
  deveresSocio,
  introSocios,
  passosAdesao,
} from "@/content/quotas";
import { clube } from "@/content/clube";
import { formatarEuros } from "@/lib/format";
import {
  ButtonLink,
  PageHeader,
  Section,
  SectionTitle,
  Seta,
} from "@/components/ui";
import { Carrossel } from "@/components/carrossel";
import { fotos } from "@/content/fotos";

export const metadata: Metadata = {
  title: "Sócios",
  description: `${introSocios} Quota anual de ${formatarEuros(categoriaPadrao.quotaAnualCentimos)}, com adesão e pagamento online.`,
  alternates: { canonical: "/socios" },
};

// Só as fotografias ao baixo (o carrossel recorta-as todas a 4:3) e só as
// da vida do clube: as vistas da vila ficam para a galeria.
const paraOCarrossel = Object.values(fotos)
  .filter((f) => f.src.width >= f.src.height && f.tema !== "vila")
  .map((f) => ({ src: f.src.src, alt: f.alt }));

const perguntas = [
  {
    q: "Quem pode ser sócio?",
    r: "Qualquer pessoa, independentemente da idade ou da experiência no mar. Menores de 18 anos precisam de autorização do encarregado de educação, indicada no formulário de adesão.",
  },
  {
    q: "É preciso viver em Santa Cruz das Ribeiras?",
    r: "Não. Há sócios noutras freguesias do Pico, noutras ilhas, no continente e emigrados por todo o mundo, que apoiam o clube à distância. E quem viver fora do Pico há mais de um ano pode pedir à Direção, por escrito, a dispensa da quota, como preveem os estatutos.",
  },
  {
    q: "Quanto custa e com que frequência se paga?",
    r: `A quota é de ${formatarEuros(categoriaPadrao.quotaAnualCentimos)} por ano, paga uma vez por ano civil. A inscrição é gratuita.`,
  },
  {
    q: "O que acontece se tiver quotas em atraso?",
    r: "Pode pagar vários anos de uma só vez, numa única transferência. Segundo os estatutos, quem fica mais de um ano sem pagar perde a qualidade de sócio, mas pode pedir à Direção para ser readmitido, sem pagar nova inscrição. Se pagar as quotas em atraso, mantém a antiguidade.",
  },
  {
    q: "Como pago a quota?",
    r: `Por transferência bancária para o IBAN ${clube.identificacao.iban}, com o seu nome e o ano da quota no descritivo. Depois avise-nos no formulário da página «Pagar quota», onde pode juntar o comprovativo. O clube responde com o recibo.`,
  },
  {
    q: "Como cancelo a minha inscrição?",
    r: `Envie um email para ${clube.contactos.email} a pedir a exoneração. Não há fidelização; as quotas já pagas não são reembolsadas.`,
  },
];

export default function Socios() {
  // A grelha de benefícios tem filetes de 1px: sem estas células o fundo
  // cinzento fica à vista no fim da última linha.
  const faltamSm = (2 - (beneficios.length % 2)) % 2;
  const faltamLg = (4 - (beneficios.length % 4)) % 4;

  return (
    <>
      <PageHeader
        sobretitulo="Sócios"
        titulo="O clube vive dos seus sócios"
        descricao={introSocios}
        retrato="baleeiroNationalGeographic"
      />

      {/* Quota e adesão juntas: o preço, os passos e os botões ficam no
          mesmo sítio, para quem decide aderir não ter de andar à procura. */}
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="rotulo">Quota anual</p>
            <p className="mt-5 text-6xl leading-none font-medium tracking-tight text-tinta-950 tabular-nums sm:text-7xl">
              {formatarEuros(categoriaPadrao.quotaAnualCentimos)}
            </p>
            <p className="mt-5 text-tinta-500">
              Por ano civil. A inscrição é gratuita.
            </p>
            <p className="mt-8 text-lg leading-relaxed text-tinta-700">
              É pouco, e é o que mantém vivos os nossos botes, as nossas
              atividades e as tradições da comunidade. A quota paga tinta,
              madeira, cabo e pano, e ajuda quem leva os botes ao mar.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/socios/adesao">Tornar-me sócio</ButtonLink>
              <ButtonLink href="/socios/quotas" variante="secundario">
                Pagar quota
              </ButtonLink>
            </div>
          </div>

          <div>
            <p className="rotulo">Como aderir</p>
            <h2 className="mt-5 text-3xl leading-[1.1] sm:text-4xl">
              Três passos, três minutos
            </h2>
            <ol className="mt-8 divide-y divide-tinta-200 border-t border-tinta-200">
              {passosAdesao.map((p, i) => (
                <li
                  key={p.titulo}
                  className="grid gap-2 py-6 last:pb-0 sm:grid-cols-[3rem_1fr] sm:gap-6"
                >
                  <span className="numeral pt-1.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl">{p.titulo}</h3>
                    <p className="mt-2 leading-relaxed text-tinta-700">
                      {p.texto}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* Benefícios */}
      <Section
        id="beneficios"
        className="scroll-mt-20 border-t border-tinta-200 !pt-16"
      >
        <SectionTitle rotulo="Benefícios">Porquê fazer parte</SectionTitle>
        <dl className="mt-12 grid gap-px bg-tinta-200 sm:grid-cols-2 lg:grid-cols-4">
          {beneficios.map((b, i) => (
            <div key={b.titulo} className="bg-papel p-7">
              <span className="numeral">{String(i + 1).padStart(2, "0")}</span>
              <dt className="mt-5 text-xl font-medium tracking-tight text-tinta-950">
                {b.titulo}
              </dt>
              <dd className="mt-2 leading-relaxed text-tinta-500">{b.texto}</dd>
            </div>
          ))}
          {/* Células vazias: fecham a grelha sem deixar buracos cinzentos. */}
          {Array.from({ length: Math.max(faltamSm, faltamLg) }).map((_, i) => (
            <div
              key={`vazio-${i}`}
              aria-hidden="true"
              className={`hidden bg-papel ${i < faltamSm ? "sm:block" : "sm:hidden"} ${i < faltamLg ? "lg:block" : "lg:hidden"}`}
            />
          ))}
        </dl>
      </Section>

      {/* A vida do clube, em fotografias tiradas à sorte da galeria. */}
      <Section className="border-t border-tinta-200 !pt-16">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div>
            <SectionTitle rotulo="Vida do clube">
              É disto que se faz parte
            </SectionTitle>
            <p className="mt-5 max-w-xl leading-relaxed text-tinta-700">
              Regatas, festas, obras nos botes e dias de cais. As fotografias
              mudam a cada visita.
            </p>
          </div>
          <Seta href="/galeria">Ver a galeria</Seta>
        </div>
        <div className="mt-12">
          <Carrossel fotos={paraOCarrossel} />
        </div>
      </Section>

      {/* Deveres */}
      <section className="bg-tinta-50">
        <div className="container-page py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionTitle rotulo="Compromisso">
              O que se espera de si
            </SectionTitle>
            <ul className="divide-y divide-tinta-200 border-y border-tinta-200">
              {deveresSocio.map((d) => (
                <li key={d} className="py-4 leading-relaxed text-tinta-700">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionTitle rotulo="Dúvidas">Perguntas frequentes</SectionTitle>
            <p className="mt-6 text-tinta-500">Não encontra a resposta?</p>
            <div className="mt-3">
              <Seta href="/contactos">Fale connosco</Seta>
            </div>
          </div>

          <div className="divide-y divide-tinta-200 border-y border-tinta-200">
            {perguntas.map((p) => (
              <details key={p.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium tracking-tight text-tinta-950">
                  {p.q}
                  <span
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-tinta-400 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-tinta-700">
                  {p.r}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* Convite final: quem chega ao fim da página tem os dois caminhos à mão. */}
      <Section className="border-t border-tinta-200 !py-16">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8">
          <div>
            <h2 className="text-3xl leading-[1.1] sm:text-4xl">
              Faça parte do clube
            </h2>
            <p className="mt-4 text-tinta-500">
              {formatarEuros(categoriaPadrao.quotaAnualCentimos)} por ano, com
              inscrição gratuita.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/socios/adesao">Tornar-me sócio</ButtonLink>
            <ButtonLink href="/socios/quotas" variante="secundario">
              Pagar quota
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
