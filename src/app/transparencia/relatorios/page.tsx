import type { Metadata } from "next";
import { obterRelatorios } from "@/lib/relatorios";
import { RelatoriosPorAno } from "@/components/relatorios-por-ano";
import { Aviso, Section, SectionTitle } from "@/components/ui";
import { CabecalhoTransparencia } from "@/components/portal-transparencia";

export const metadata: Metadata = {
  title: "Relatórios · Portal da transparência",
  description:
    "Os relatórios de atividades e contas de cada ano do Clube Náutico de Santa Cruz das Ribeiras.",
  alternates: { canonical: "/transparencia/relatorios" },
};

// Os relatórios vêm do Drive: a página volta a lê-lo de hora a hora.
export const revalidate = 3600;

export default async function Relatorios() {
  const { relatorios, doDrive } = await obterRelatorios();
  const haRelatorios = relatorios.length > 0;

  return (
    <>
      <CabecalhoTransparencia atual="/transparencia/relatorios" />

      {/* Relatórios por ano */}
      <Section id="relatorios" className="scroll-mt-16">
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
    </>
  );
}
