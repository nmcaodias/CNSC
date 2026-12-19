import type { Metadata } from "next";
import Link from "@/components/ligacao";
import { obterContas } from "@/lib/contas";
import { obterContasEmPormenor } from "@/lib/contas-em-pormenor";
import { PainelContas } from "@/components/painel-contas";
import { PainelEmPormenor } from "@/components/contas-em-pormenor";
import { Section, SectionTitle } from "@/components/ui";
import { CabecalhoTransparencia } from "@/components/portal-transparencia";

export const metadata: Metadata = {
  title: "Portal da transparência",
  description:
    "As contas do Clube Náutico de Santa Cruz das Ribeiras em números: de onde vem cada euro e para onde vai.",
  alternates: { canonical: "/transparencia" },
};

// As contas vêm do Drive: a página volta a lê-lo de
// hora a hora.
export const revalidate = 3600;

export default async function Transparencia() {
  const contas = await obterContas();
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

  return (
    <>
      <CabecalhoTransparencia atual="/transparencia" />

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
              Até lá, estão nos{" "}
              <Link
                href="/transparencia/relatorios"
                className="text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
              >
                relatórios de cada ano
              </Link>{" "}
              e podem ser pedidas à Direção.
            </p>
          )}
        </div>
      </Section>
    </>
  );
}
