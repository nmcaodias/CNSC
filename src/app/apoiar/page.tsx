import type { Metadata } from "next";
import Image from "next/image";
import { clube } from "@/content/clube";
import { categoriaPadrao } from "@/content/quotas";
import {
  descritivoDonativo,
  oQueSePatrocina,
  patrocinadores,
} from "@/content/apoiar";
import { formatarEuros } from "@/lib/format";
import {
  ButtonLink,
  PageHeader,
  Section,
  SectionTitle,
  Seta,
} from "@/components/ui";
import { DadosTransferencia } from "@/components/dados-transferencia";
import { PatrocinioBone } from "@/components/patrocinio-bone";

export const metadata: Metadata = {
  title: "Apoiar o clube",
  description:
    "Como ajudar o Clube Náutico de Santa Cruz das Ribeiras: ser sócio, fazer um donativo ou patrocinar uma prova, uma companha ou um bote.",
  alternates: { canonical: "/apoiar" },
};

const ligacao =
  "text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950";

export default function Apoiar() {
  const assunto = encodeURIComponent("Patrocínio");

  return (
    <>
      <PageHeader
        sobretitulo="Apoiar"
        titulo="Três maneiras de ajudar"
        descricao="O clube é uma associação sem fins lucrativos, feita por voluntários. O que entra vai para os botes, para a formação e para as provas, e as contas são públicas."
        foto="aArrumarOsRemos"
      />

      {/* Ser sócio e donativo */}
      <Section>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="numeral">01</p>
            <h2 className="mt-4 text-3xl leading-[1.1] sm:text-[2.5rem]">
              Ser sócio
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-tinta-700">
              É a forma mais simples e a que mais conta:{" "}
              {formatarEuros(categoriaPadrao.quotaAnualCentimos)} por ano, com
              inscrição gratuita. Cada sócio é mais uma voz na Assembleia Geral
              e mais um ano garantido para os botes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/socios/adesao">Tornar-me sócio</ButtonLink>
              <ButtonLink href="/socios" variante="secundario">
                Ver benefícios
              </ButtonLink>
            </div>
          </div>

          <div id="donativos" className="scroll-mt-24">
            <p className="numeral">02</p>
            <h2 className="mt-4 text-3xl leading-[1.1] sm:text-[2.5rem]">
              Fazer um donativo
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-tinta-700">
              De qualquer valor, uma vez ou todos os anos, por transferência
              bancária. Não é preciso ser sócio nem dizer mais nada a ninguém.
            </p>
            <div className="mt-8">
              <DadosTransferencia
                titulo="Dados para o donativo"
                descritivo={descritivoDonativo}
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Patrocinadores */}
      <Section
        id="patrocinadores"
        className="scroll-mt-16 border-t border-tinta-200"
      >
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="numeral">03</p>
            <div className="mt-4">
              <SectionTitle>Patrocinar</SectionTitle>
            </div>
            <p className="mt-6 leading-relaxed text-tinta-700">
              Para empresas e para quem quer ligar o seu nome a uma parte
              concreta do clube. O patrocinador aparece nesta página e naquilo
              que patrocina.
            </p>
            <div className="mt-8">
              <ButtonLink
                href={`mailto:${clube.contactos.email}?subject=${assunto}`}
              >
                Falar sobre um patrocínio
              </ButtonLink>
            </div>
          </div>

          <dl className="divide-y divide-tinta-200 border-y border-tinta-200">
            {oQueSePatrocina.map((p) => (
              <div
                key={p.titulo}
                className="grid gap-2 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8"
              >
                <dt className="text-lg font-medium tracking-tight text-tinta-950">
                  {p.titulo}
                </dt>
                <dd className="leading-relaxed text-tinta-700">{p.texto}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* O Boné Companha: a empresa experimenta o logótipo e pede as condições. */}
        <div
          id="bone-companha"
          className="mt-16 scroll-mt-24 border-t border-tinta-200 pt-14"
        >
          <p className="rotulo">Boné Companha</p>
          <PatrocinioBone />
          <p className="mt-10 text-tinta-500">
            O boné e a T-shirt do clube, sem marcas de empresas, estão na{" "}
            <a href="/loja" className={ligacao}>
              loja do clube
            </a>
            .
          </p>
        </div>

        {/* A lista só aparece quando houver alguém nela. */}
        {patrocinadores.length > 0 && (
          <div className="mt-16 border-t border-tinta-200 pt-10">
            <p className="rotulo">Patrocinadores</p>
            <ul className="mt-8 grid gap-px bg-tinta-200 sm:grid-cols-2 lg:grid-cols-3">
              {patrocinadores.map((p) => {
                const conteudo = (
                  <>
                    {p.logo ? (
                      <Image
                        src={p.logo.escuro}
                        alt={p.nome}
                        width={p.logo.largura}
                        height={p.logo.altura}
                        className="h-14 w-auto"
                      />
                    ) : (
                      <span className="text-xl font-medium tracking-tight text-tinta-950">
                        {p.nome}
                      </span>
                    )}
                    {p.apoia && (
                      <span className="mt-3 block text-[0.9375rem] text-tinta-500">
                        {p.apoia}
                      </span>
                    )}
                  </>
                );
                return (
                  <li key={p.nome} className="bg-papel p-7">
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        {conteudo}
                        <span className="sr-only">
                          {" "}
                          (abre noutro separador)
                        </span>
                      </a>
                    ) : (
                      conteudo
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </Section>

      {/* Para onde vai */}
      <section className="border-t border-tinta-200 bg-tinta-50">
        <div className="container-page py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionTitle rotulo="Contas">
              Para onde vai o dinheiro
            </SectionTitle>
            <div>
              <p className="text-lg leading-relaxed text-tinta-700">
                As receitas e as despesas do clube estão publicadas, ano a ano e
                rubrica a rubrica, no Portal da transparência. O que os sócios,
                os donativos e os patrocínios pagam fica à vista de todos.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
                <Seta href="/transparencia">Ver as contas</Seta>
                <a href="/contactos#sugestoes" className={ligacao}>
                  Deixar uma sugestão
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
