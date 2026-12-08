import type { Metadata } from "next";
import { fotosComCredito } from "@/content/fotos";
import { Aviso, PageHeader, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";

export const metadata: Metadata = {
  title: "Créditos das imagens",
  description:
    "Autoria e licença de cada fotografia usada no site do Clube Náutico de Santa Cruz das Ribeiras.",
  alternates: { canonical: "/creditos" },
};

export default function Creditos() {
  return (
    <>
      <PageHeader
        sobretitulo="Créditos"
        titulo="As imagens deste site"
        descricao="Enquanto não houver fotografias do clube, o site usa imagens das Ribeiras, da costa das Lajes do Pico e de botes baleeiros açorianos publicadas no Wikimedia Commons."
      />

      <Section>
        <div className="max-w-2xl">
          <Aviso tom="atencao" titulo="Fotografias provisórias">
            Nenhuma destas fotografias é do clube nem mostra os botes do
            clube. Estão aqui para o site não ficar vazio e devem ser
            substituídas por fotografias próprias — veja as instruções em{" "}
            <code className="font-mono text-xs">src/content/fotos.ts</code>.
          </Aviso>

          <p className="mt-8 leading-relaxed text-tinta-700">
            As licenças Creative Commons com a sigla BY obrigam a indicar o
            autor e a licença de cada imagem. É o que esta página faz. Se
            retirar uma atribuição, retire também a fotografia.
          </p>
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionTitle rotulo="Fotografias">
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
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 text-tinta-500">Origem</dt>
                    <dd>
                      <a
                        href={f.credito.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
                      >
                        Wikimedia Commons
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-tinta-500">
          O emblema do clube em{" "}
          <code className="font-mono text-xs">src/components/logo.tsx</code> é
          um redesenho do original e pertence ao clube. Os textos do site são
          do clube.
        </p>
      </Section>
    </>
  );
}
