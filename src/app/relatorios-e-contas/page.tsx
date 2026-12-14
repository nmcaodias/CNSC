import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { anosDe, obterRelatorios } from "@/lib/relatorios";
import { formatarData } from "@/lib/format";
import {
  Aviso,
  ButtonLink,
  PageHeader,
  Section,
  SectionTitle,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Relatórios e contas",
  description:
    "Relatórios de atividades e contas do Clube Náutico de Santa Cruz das Ribeiras, organizados por ano, e os documentos que regem o clube.",
  alternates: { canonical: "/relatorios-e-contas" },
};

// Os documentos vêm do Drive: a página volta a lê-lo de 10 em 10 minutos.
export const revalidate = 600;

export default async function RelatoriosEContas() {
  const { relatorios, institucionais, doDrive } = await obterRelatorios();
  const haRelatorios = relatorios.length > 0;
  const doAno = (ano: number) => relatorios.filter((d) => d.ano === ano);
  const algumPorPublicar = institucionais.some((d) => !d.ficheiro);

  return (
    <>
      <PageHeader
        sobretitulo="Transparência"
        titulo="Relatórios e contas"
        descricao="O clube publica aqui os relatórios de atividades e as contas de cada ano, para os sócios, para os parceiros e para quem quiser acompanhar o trabalho feito."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionTitle rotulo="Porquê">
            Contas à vista de quem paga a quota
          </SectionTitle>

          <div className="space-y-6 text-lg leading-relaxed text-tinta-700">
            <p>
              O clube vive de quotas, de apoios públicos e do trabalho dos
              sócios. Quem contribui tem direito a saber onde foi parar cada
              euro — e a conferir se o que foi prometido em Assembleia Geral foi
              feito.
            </p>
            <p>Os documentos desta página mostram, de cada época:</p>
            <ul className="space-y-3 text-base">
              {[
                "as iniciativas desportivas e os eventos náuticos realizados",
                "a participação em competições e as atividades de formação",
                "a gestão dos recursos financeiros e os investimentos feitos",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-4 border-b border-tinta-200 pb-3"
                >
                  <span aria-hidden="true" className="text-tinta-300">
                    —
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Relatórios por ano */}
      <Section className="border-t border-tinta-200 !pt-16">
        <SectionTitle rotulo="Por ano">
          Relatórios de atividades e contas
        </SectionTitle>

        {haRelatorios ? (
          <div className="mt-12 divide-y divide-tinta-200 border-y border-tinta-200">
            {anosDe(relatorios).map((ano, i) => (
              <details key={ano} open={i === 0} className="group py-6">
                <summary className="flex cursor-pointer list-none items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="text-tinta-400 transition-transform group-open:rotate-90"
                  >
                    ▸
                  </span>
                  <span className="text-2xl font-medium tracking-tight tabular-nums text-tinta-950">
                    {ano}
                  </span>
                  <span className="numeral">
                    {doAno(ano).length}{" "}
                    {doAno(ano).length === 1 ? "documento" : "documentos"}
                  </span>
                </summary>

                <ul className="mt-5 ml-8 divide-y divide-tinta-200 border-t border-tinta-200">
                  {doAno(ano).map((d) => (
                    <li
                      key={d.titulo}
                      className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-4"
                    >
                      <div className="max-w-xl">
                        {d.ficheiro ? (
                          <a
                            href={d.ficheiro}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-lg font-medium tracking-tight text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
                          >
                            {d.titulo}
                            <span className="sr-only">
                              {" "}
                              ({d.tipo ?? "PDF"}, abre noutro separador)
                            </span>
                          </a>
                        ) : (
                          <span className="text-lg font-medium tracking-tight text-tinta-500">
                            {d.titulo}
                          </span>
                        )}
                        {d.descricao && (
                          <p className="mt-1 text-[0.9375rem] leading-relaxed text-tinta-500">
                            {d.descricao}
                          </p>
                        )}
                      </div>

                      <span className="numeral shrink-0">
                        {d.ficheiro
                          ? (d.tipo ?? (d.data ? formatarData(d.data) : "PDF"))
                          : "por publicar"}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        ) : (
          <div className="mt-10 max-w-2xl">
            {doDrive ? (
              <p className="text-lg leading-relaxed text-tinta-500">
                Ainda não há relatórios publicados. Enquanto não estiverem aqui,
                podem ser consultados na sede ou pedidos por email à secretaria.
              </p>
            ) : (
              <Aviso tom="atencao" titulo="Ainda não há documentos publicados">
                Esta página está pronta a receber os relatórios: assim que
                estiver ligada à pasta do Google Drive do clube, cada PDF que lá
                se puser aparece aqui, arrumado por ano.
              </Aviso>
            )}
          </div>
        )}
      </Section>

      {/* Documentos institucionais */}
      <Section className="border-t border-tinta-200 !pt-16">
        <SectionTitle rotulo="Documentos">As regras do clube</SectionTitle>

        <dl className="mt-12 divide-y divide-tinta-200 border-y border-tinta-200">
          {institucionais.map((d) => (
            <div
              key={d.slug}
              id={d.slug}
              className="grid scroll-mt-24 gap-3 py-7 sm:grid-cols-[18rem_1fr] sm:gap-10"
            >
              <dt>
                {d.ficheiro ? (
                  <a
                    href={d.ficheiro}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-medium tracking-tight text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
                  >
                    {d.titulo}
                    <span className="sr-only">
                      {" "}
                      ({d.tipo ?? "PDF"}, abre noutro separador)
                    </span>
                  </a>
                ) : (
                  <span className="text-lg font-medium tracking-tight text-tinta-500">
                    {d.titulo}
                  </span>
                )}
                {!d.ficheiro && (
                  <span className="numeral mt-1 block">por publicar</span>
                )}
              </dt>
              <dd className="leading-relaxed text-tinta-700">{d.descricao}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <p className="text-tinta-700">
            {algumPorPublicar
              ? "Enquanto não estiverem aqui, estes documentos podem ser consultados na sede ou pedidos por email à secretaria."
              : "Os documentos abrem no Google Drive, só para consulta. Para outro documento do clube, peça-o à secretaria."}
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              href={`mailto:${clube.contactos.email}?subject=Pedido%20de%20documentos`}
              variante="secundario"
            >
              Pedir documentos
            </ButtonLink>
            <ButtonLink href="/contactos" variante="secundario">
              Contactos
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
