import type { Metadata } from "next";
import { fotosComCredito } from "@/content/fotos";
import { PageHeader, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";

export const metadata: Metadata = {
  title: "Créditos das imagens",
  description:
    "Origem e direitos das fotografias usadas no site do Clube Náutico de Santa Cruz das Ribeiras.",
  alternates: { canonical: "/creditos" },
};

export default function Creditos() {
  return (
    <>
      <PageHeader
        sobretitulo="Créditos"
        titulo="As imagens deste site"
        descricao="Quase todas as fotografias do site são do clube e dos seus sócios, tiradas nas Ribeiras e ao largo da costa sul do Pico. As que são de outros autores estão identificadas."
      />

      <Section>
        <div className="max-w-2xl space-y-6 leading-relaxed text-tinta-700">
          <p>
            As fotografias publicadas neste site pertencem ao Clube Náutico de
            Santa Cruz das Ribeiras, salvo as que têm o nome do autor, listadas
            no fim desta página. Foram tiradas em regatas, na Semana dos
            Baleeiros e no dia a dia do porto, e cedidas ao clube por sócios e
            amigos. Podem ser vistas reunidas na{" "}
            <a
              href="/galeria"
              className="text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
            >
              galeria
            </a>
            , organizadas por ano.
          </p>
          <p>
            Para usar alguma destas imagens fora do site, peça autorização ao
            clube. Se for autor de uma fotografia aqui publicada e quiser ser
            creditado ou que a retiremos, diga-nos pelos{" "}
            <a
              href="/contactos"
              className="text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
            >
              contactos
            </a>
            .
          </p>
          <p>
            O emblema do clube é propriedade do clube. Os textos do site são do
            clube.
          </p>
        </div>
      </Section>

      {fotosComCredito.length > 0 && (
        <Section className="border-t border-tinta-200">
          <SectionTitle rotulo="Imagens de terceiros">
            Autoria, licença e origem
          </SectionTitle>

          <ul className="mt-12 divide-y divide-tinta-200 border-y border-tinta-200">
            {fotosComCredito.map((f) => (
              <li
                key={f.src.src}
                className="grid gap-5 py-8 sm:grid-cols-[14rem_1fr] sm:gap-10"
              >
                <Foto foto={f} proporcao="cartao" sizes="14rem" />

                <div>
                  <p className="text-lg font-medium tracking-tight text-tinta-950">
                    {f.legenda ?? f.alt}
                  </p>
                  <dl className="mt-4 space-y-1.5 text-[0.9375rem]">
                    <div className="flex gap-3">
                      <dt className="w-20 shrink-0 text-tinta-500">Autor</dt>
                      <dd className="text-tinta-900">{f.credito.autor}</dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-20 shrink-0 text-tinta-500">Licença</dt>
                      <dd className="text-tinta-900">{f.credito.licenca}</dd>
                    </div>
                    {f.credito.url && (
                      <div className="flex gap-3">
                        <dt className="w-20 shrink-0 text-tinta-500">Origem</dt>
                        <dd>
                          <a
                            href={f.credito.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-all text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
                          >
                            Ver origem
                          </a>
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
