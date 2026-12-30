import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { obterRelatorios } from "@/lib/relatorios";
import { RelatoriosPorAno } from "@/components/relatorios-por-ano";
import { obterContas } from "@/lib/contas";
import { obterContasEmPormenor } from "@/lib/contas-em-pormenor";
import { PainelContas } from "@/components/painel-contas";
import { PainelEmPormenor } from "@/components/contas-em-pormenor";
import {
  Aviso,
  ButtonLink,
  PageHeader,
  Section,
  SectionTitle,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Portal da transparência",
  description:
    "As contas do Clube Náutico de Santa Cruz das Ribeiras em números, os relatórios de atividades e contas de cada ano e os documentos que regem o clube.",
  alternates: { canonical: "/transparencia" },
};

// As contas e os documentos vêm do Drive: a página volta a lê-lo de
// hora a hora.
export const revalidate = 3600;

export default async function Transparencia() {
  const [{ relatorios, institucionais, doDrive }, contas] = await Promise.all([
    obterRelatorios(),
    obterContas(),
  ]);
  // As contas em pormenor (livro, balanço, caixa) vêm de uma pasta do Drive.
  // O estado de cada ano, provisório ou aprovado, continua a ser o da folha.
  const pormenor = await obterContasEmPormenor(
    new Map(contas.anos.map((a) => [a.ano, a.estado])),
  );
  // Um ano com contas em pormenor não repete os totais da folha: são duas
  // contas diferentes (a folha só tem o que entrou e saiu) e, lado a lado,
  // pareceriam um erro.
  const soNaFolha = contas.anos.filter(
    (a) => !pormenor.some((p) => p.ano === a.ano),
  );
  const haRelatorios = relatorios.length > 0;
  const algumPorPublicar = institucionais.some(
    (d) => !d.ficheiro && !d.emPreparacao,
  );

  return (
    <>
      <PageHeader
        sobretitulo="Transparência"
        titulo="Portal da transparência"
        descricao="O clube vive das quotas, dos apoios públicos, das receitas das suas atividades e do trabalho e empenho dos sócios e de toda a comunidade. Quem contribui tem direito a saber de onde vem cada euro e para onde vai."
      />

      {/* As contas em números: em pormenor, da pasta do Drive; nos outros
          anos, os totais da folha "Contas do clube" */}
      <Section id="contas" className="scroll-mt-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle rotulo="As contas">Contas à vista</SectionTitle>
          {contas.folha && soNaFolha.length > 0 && (
            <a
              href={contas.folha}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.9375rem] text-tinta-700 underline decoration-tinta-300 underline-offset-4 hover:text-tinta-950 hover:decoration-tinta-950"
            >
              Ver a folha de cálculo
              <span className="sr-only"> (abre noutro separador)</span>
            </a>
          )}
        </div>

        <div className="mt-12">
          {pormenor.length > 0 ? (
            <>
              <PainelEmPormenor anos={pormenor} />
              {soNaFolha.length > 0 && (
                <div className="mt-16 border-t border-tinta-200 pt-12">
                  <h3 className="text-2xl sm:text-[1.75rem]">
                    Outros anos, por categoria
                  </h3>
                  <div className="mt-10">
                    <PainelContas anos={soNaFolha} />
                  </div>
                </div>
              )}
            </>
          ) : contas.anos.length > 0 ? (
            <PainelContas anos={contas.anos} />
          ) : (
            <p className="max-w-2xl text-lg leading-relaxed text-tinta-500">
              As contas em números aparecem aqui assim que a Direção as lançar.
              Até lá, estão nos relatórios de cada ano, mais abaixo, e podem ser
              pedidas à Direção.
            </p>
          )}
        </div>
      </Section>

      {/* Relatórios por ano */}
      <Section
        id="relatorios"
        className="scroll-mt-16 border-t border-tinta-200 !pt-16"
      >
        <SectionTitle rotulo="Por ano">
          Relatórios de atividades e contas
        </SectionTitle>

        {haRelatorios ? (
          <RelatoriosPorAno documentos={relatorios} />
        ) : (
          <div className="mt-10 max-w-2xl">
            {doDrive ? (
              <p className="text-lg leading-relaxed text-tinta-500">
                Ainda não há relatórios publicados. Enquanto não estiverem aqui,
                podem ser consultados na sede ou pedidos por email à Direção.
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
      <Section
        id="documentos"
        className="scroll-mt-16 border-t border-tinta-200 !pt-16"
      >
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
                  <span className="numeral mt-1 block">
                    {d.emPreparacao?.estado ?? "por publicar"}
                  </span>
                )}
              </dt>
              <dd className="leading-relaxed text-tinta-700">
                {(!d.ficheiro && d.emPreparacao?.descricao) || d.descricao}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <p className="text-tinta-700">
            {algumPorPublicar
              ? "Enquanto não estiverem aqui, estes documentos podem ser consultados na sede ou pedidos por email à Direção."
              : "Os documentos abrem no Google Drive, só para consulta. Para outro documento do clube, peça-o à Direção."}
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
