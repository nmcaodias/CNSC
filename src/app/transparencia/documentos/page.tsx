import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { obterRelatorios } from "@/lib/relatorios";
import { ButtonLink, Section, SectionTitle } from "@/components/ui";
import { CabecalhoTransparencia } from "@/components/portal-transparencia";

export const metadata: Metadata = {
  title: "Documentos · Portal da transparência",
  description:
    "Os estatutos, o regulamento interno e os outros documentos que regem o Clube Náutico de Santa Cruz das Ribeiras.",
  alternates: { canonical: "/transparencia/documentos" },
};

// Os documentos vêm do Drive: a página volta a lê-lo de hora a hora.
export const revalidate = 3600;

export default async function Documentos() {
  const { institucionais } = await obterRelatorios();
  const algumPorPublicar = institucionais.some((d) => !d.ficheiro);

  return (
    <>
      <CabecalhoTransparencia atual="/transparencia/documentos" />

      {/* Documentos institucionais */}
      <Section id="documentos" className="scroll-mt-16">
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
