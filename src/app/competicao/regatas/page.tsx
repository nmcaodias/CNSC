import type { Metadata } from "next";
import Link from "@/components/ligacao";
import { ButtonLink, PageHeader, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";
import {
  calendario,
  epocaAtual,
  provasDoClube,
  type Classificacao,
} from "@/content/competicao";
import { clube, SITE_URL } from "@/content/clube";

export const metadata: Metadata = {
  title: "Regatas",
  description: `As companhas do clube na Rota dos Baleeiros: classificações de ${epocaAtual.ano}, a Regata João Baptista Medina, a CNSC Open Regatta e o calendário.`,
  alternates: { canonical: "/competicao/regatas" },
};

// Mesmas linhas entre números que a faixa da página inicial.
const separadores = [
  "sm:pr-8",
  "border-t sm:border-t-0 sm:border-l sm:pl-8 lg:pr-8",
  "border-t sm:pr-8 lg:border-t-0 lg:border-l lg:pl-8",
  "border-t sm:border-l sm:pl-8 lg:border-t-0",
];

// webcal:// faz o telemóvel propor a subscrição do calendário, em vez de
// descarregar o ficheiro.
const calendarioWebcal = `${SITE_URL.replace(/^https?:/, "webcal:")}/calendario.ics`;
const ligacao =
  "text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950";

const colunas: { chave: keyof Classificacao; titulo: string }[] = [
  { chave: "vela", titulo: "Vela" },
  { chave: "remoMasculino", titulo: "Remo masculino" },
  { chave: "remoFeminino", titulo: "Remo feminino" },
];

/** Os títulos destacam-se; o resto fica em cinzento. */
function Lugar({ valor }: { valor: string }) {
  if (valor === "—")
    return (
      <span className="text-tinta-400">
        <span aria-hidden="true">—</span>
        <span className="sr-only">sem participação</span>
      </span>
    );
  return (
    <span
      className={
        valor === "1.º"
          ? "inline-flex items-center rounded-full bg-tinta-950 px-2.5 py-0.5 font-medium text-papel"
          : "text-tinta-700"
      }
    >
      {valor}
    </span>
  );
}

/** Um lugar numa prova: o ponto é quem não foi, P e DNF explicam-se em baixo. */
function LugarNaProva({ valor }: { valor: string }) {
  if (valor === "·")
    return (
      <span className="text-tinta-400">
        <span aria-hidden="true">·</span>
        <span className="sr-only">não participou</span>
      </span>
    );
  if (valor === "P" || valor === "DNF")
    return <span className="text-tinta-500">{valor}</span>;
  return <Lugar valor={valor} />;
}

export default function Regatas() {
  const epoca = epocaAtual;

  return (
    <>
      <PageHeader
        sobretitulo="Competição"
        titulo="Regatas"
        descricao="As companhas do clube correm a Rota dos Baleeiros à vela e a remos, e o clube organiza a sua regata no Porto das Ribeiras."
        foto="boavista2026APar"
      />

      {/* A época em números */}
      <div className="border-b border-tinta-200">
        <dl className="container-page grid sm:grid-cols-2 lg:grid-cols-4">
          {epoca.numeros.map((n, i) => (
            <div
              key={n.legenda}
              className={`border-tinta-200 py-8 ${separadores[i]}`}
            >
              <dt className="sr-only">{n.legenda}</dt>
              <dd>
                <span className="block text-4xl font-medium tracking-tight tabular-nums">
                  {n.valor}
                </span>
                <span className="mt-2 block text-[0.9375rem] leading-snug text-tinta-500">
                  {n.legenda}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Rota dos Baleeiros */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionTitle rotulo={`Rota dos Baleeiros ${epoca.ano}`}>
              Dois títulos para as Ribeiras
            </SectionTitle>
            <p className="mt-6 leading-relaxed text-tinta-700">
              A Rota dos Baleeiros é o circuito de regatas de botes baleeiros do
              Pico, com provas de vela e de remo de junho a agosto. Em{" "}
              {epoca.ano} foram sete provas de vela e seis de remo, e o clube
              foi o que mais companhas levou às classificações finais.
            </p>
          </div>

          <ul className="divide-y divide-tinta-200 border-y border-tinta-200">
            {epoca.destaques.map((d) => (
              <li
                key={d.titulo}
                className="grid gap-2 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8"
              >
                <h3 className="text-lg font-medium tracking-tight">
                  {d.titulo}
                </h3>
                <p className="leading-relaxed text-tinta-700">{d.texto}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Classificações finais */}
        <div className="mt-16">
          <div className="relative -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[36rem] border-collapse text-left">
              <caption className="rotulo mb-5 text-left">
                Classificações finais {epoca.ano}
              </caption>
              <thead>
                <tr className="border-b border-tinta-950 text-[0.875rem] text-tinta-500">
                  <th scope="col" className="py-3 pr-4 font-normal">
                    Bote
                  </th>
                  {colunas.map((c) => (
                    <th
                      key={c.chave}
                      scope="col"
                      className="px-4 py-3 text-center font-normal"
                    >
                      {c.titulo}
                    </th>
                  ))}
                  <th scope="col" className="py-3 pl-4 text-right font-normal">
                    Participações
                  </th>
                </tr>
              </thead>
              <tbody>
                {epoca.classificacoes.map((c) => (
                  <tr key={c.bote} className="border-b border-tinta-200">
                    <th scope="row" className="py-4 pr-4 font-normal">
                      <span className="block text-[1.0625rem] font-medium tracking-tight text-tinta-950">
                        {c.bote}
                      </span>
                      <span className="block font-mono text-[0.8125rem] text-tinta-500">
                        {c.registo ?? "associado ao clube"}
                      </span>
                    </th>
                    {colunas.map((col) => (
                      <td
                        key={col.chave}
                        className="px-4 py-4 text-center tabular-nums"
                      >
                        <Lugar valor={String(c[col.chave])} />
                      </td>
                    ))}
                    <td className="py-4 pl-4 text-right text-tinta-700 tabular-nums">
                      {c.participacoes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 max-w-2xl text-[0.9375rem] leading-relaxed text-tinta-500">
            O São Joaquim é propriedade privada do senhor José Soares, associado
            ao clube, e corre em representação do clube. Os outros quatro são os
            botes classificados que o clube guarda;{" "}
            <Link
              href="/o-clube#botes"
              className="text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
            >
              conheça-os um a um
            </Link>
            .
          </p>
        </div>

        {/* Prova a prova */}
        <div className="mt-16 border-t border-tinta-200 pt-10">
          <p className="rotulo">Prova a prova</p>
          <div className="mt-8 space-y-14">
            {epoca.provaAProva.map((t) => (
              <div
                key={t.modalidade}
                className="relative -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0"
              >
                <table className="w-full min-w-[46rem] border-collapse text-left">
                  <caption className="mb-4 text-left text-xl font-medium tracking-tight text-tinta-950">
                    {t.modalidade}
                  </caption>
                  <thead>
                    <tr className="border-b border-tinta-950 text-[0.8125rem] leading-tight text-tinta-500">
                      <th scope="col" className="py-3 pr-4 font-normal">
                        Bote
                      </th>
                      {t.provas.map((prova) => (
                        <th
                          key={prova}
                          scope="col"
                          className="px-2 py-3 text-center align-bottom font-normal"
                        >
                          {prova}
                        </th>
                      ))}
                      <th
                        scope="col"
                        className="py-3 pl-4 text-right align-bottom font-normal"
                      >
                        Final
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.linhas.map((l) => (
                      <tr key={l.bote} className="border-b border-tinta-200">
                        <th
                          scope="row"
                          className="py-3.5 pr-4 font-medium tracking-tight whitespace-nowrap text-tinta-950"
                        >
                          {l.bote}
                        </th>
                        {l.lugares.map((lugar, i) => (
                          <td
                            key={t.provas[i]}
                            className="px-2 py-3.5 text-center text-[0.9375rem] tabular-nums"
                          >
                            <LugarNaProva valor={lugar} />
                          </td>
                        ))}
                        <td className="py-3.5 pl-4 text-right tabular-nums">
                          <Lugar valor={l.final} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-tinta-500">
            P: participou, sem classificação na lista oficial. DNF: largou e não
            terminou. Ponto: não participou. A lista oficial de vela pontua
            quatro provas. Classificações oficiais da Rota dos Baleeiros e da
            Semana dos Baleeiros de {epoca.ano}.
          </p>
        </div>

        {epoca.foraDaRota.length > 0 && (
          <div className="mt-16 border-t border-tinta-200 pt-10">
            <p className="rotulo">Fora da Rota</p>
            <dl className="mt-6 divide-y divide-tinta-200">
              {epoca.foraDaRota.map((p) => (
                <div
                  key={p.prova}
                  className="grid gap-2 py-5 first:pt-0 sm:grid-cols-[18rem_1fr] sm:gap-8"
                >
                  <dt>
                    <span className="block text-lg font-medium tracking-tight">
                      {p.prova}
                    </span>
                    <span className="rotulo mt-1 block">
                      {p.quando} · {p.bote}
                    </span>
                  </dt>
                  <dd className="leading-relaxed text-tinta-700">
                    {p.resultado}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </Section>

      {/* As provas do clube */}
      <Section className="border-t border-tinta-200">
        <SectionTitle rotulo="Organizadas pelo clube">
          As nossas regatas
        </SectionTitle>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {provasDoClube.map((p, i) => (
            <article key={p.nome}>
              <Foto
                foto={i === 0 ? fotos.companhaAoLeme : fotos.remosNaAgua}
                proporcao="paisagem"
                sizes="(min-width: 1024px) 34rem, 100vw"
              />
              <h3 className="mt-7 text-2xl tracking-tight sm:text-[1.75rem]">
                {p.nome}
              </h3>
              <p className="rotulo mt-2">{p.quando}</p>
              <p className="mt-4 leading-relaxed text-tinta-700">{p.texto}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Calendário */}
      <Section className="!pt-0">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionTitle rotulo="Calendário 2027">
              Para marcar na agenda
            </SectionTitle>
            <p className="mt-6 leading-relaxed text-tinta-700">
              O calendário de 2027 está por definir: para já, só o festival tem
              fim de semana previsto. Cada prova é anunciada em Notícias, com o
              programa e as inscrições.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/noticias" variante="secundario">
                Ver notícias
              </ButtonLink>
              <ButtonLink
                href={`mailto:${clube.contactos.email}?subject=Regatas`}
                variante="secundario"
              >
                Quero entrar numa companha
              </ButtonLink>
            </div>
            <p className="mt-8 text-[0.9375rem] leading-relaxed text-tinta-500">
              <a href={calendarioWebcal} className={ligacao}>
                Subscreva o calendário
              </a>{" "}
              no telemóvel: as datas acertam-se sozinhas quando forem
              confirmadas. Também pode{" "}
              <a href="/calendario.ics" className={ligacao}>
                descarregar o ficheiro
              </a>
              .
            </p>
          </div>

          <ol className="divide-y divide-tinta-200 border-y border-tinta-200">
            {calendario.map((c) => (
              <li
                key={`${c.quando}-${c.nome}`}
                className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-8"
              >
                <span className="rotulo self-center">{c.quando}</span>
                <span className="text-lg tracking-tight text-tinta-950">
                  {c.nome}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </>
  );
}
