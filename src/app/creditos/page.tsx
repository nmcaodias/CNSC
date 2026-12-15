import type { Metadata } from "next";
import { fotosComCredito } from "@/content/fotos";
import { PageHeader, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";

export const metadata: Metadata = {
  title: "Créditos das imagens",
  description:
    "Autoria das fotografias usadas no site do Clube Náutico de Santa Cruz das Ribeiras, instituição sem fins lucrativos, e como pedir um crédito ou a remoção de uma imagem.",
  alternates: { canonical: "/creditos" },
};

export default function Creditos() {
  return (
    <>
      <PageHeader
        sobretitulo="Créditos"
        titulo="As imagens deste site"
        descricao="O clube é uma instituição sem fins lucrativos. As imagens estão aqui para preservar a memória e promover a cultura baleeira de Santa Cruz das Ribeiras, e muitas pertencem a outros autores."
      />

      <Section>
        <div className="max-w-2xl space-y-6 leading-relaxed text-tinta-700">
          <p>
            O Clube Náutico de Santa Cruz das Ribeiras é uma instituição sem
            fins lucrativos. As fotografias deste site são usadas sem qualquer
            fim comercial, apenas para preservar a memória dos botes baleeiros e
            das gentes das Ribeiras e para promover a nossa cultura.
          </p>
          <p>
            Muitas destas fotografias foram recolhidas na internet, nas redes
            sociais e nos arquivos de sócios e amigos, e pertencem a outros
            autores ou proprietários. Procuramos identificar, tanto quanto
            conseguimos, quem fez cada imagem ou a quem ela pertence, e
            indicamos o nome sempre que o conhecemos. Os autores já
            identificados estão no fim desta página, e as fotografias podem ser
            vistas reunidas na{" "}
            <a
              href="/galeria"
              className="text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
            >
              galeria
            </a>
            .
          </p>
          <p>
            Se é autor ou proprietário de uma fotografia aqui publicada e quer
            que o seu nome seja indicado, que o crédito seja corrigido ou que a
            imagem seja retirada, fale connosco pelos{" "}
            <a
              href="/contactos"
              className="text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
            >
              contactos
            </a>
            . Tratamos do pedido logo que o recebermos.
          </p>
          <p>O emblema e os textos do site são do clube.</p>
        </div>
      </Section>

      {fotosComCredito.length > 0 && (
        <Section className="border-t border-tinta-200">
          <SectionTitle rotulo="Autores identificados">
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
