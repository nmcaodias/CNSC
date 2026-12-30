import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { textoDosVinteECincoAnos } from "@/content/historia";
import { cronologia } from "@/content/orgaos";
import { formatarData } from "@/lib/format";
import { ButtonLink, PageHeader, Section, SectionTitle } from "@/components/ui";
import { CorpoNoticia } from "@/components/noticia";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";

export const metadata: Metadata = {
  title: "História",
  description: `A história do ${clube.nome}, contada por um sócio fundador: dos homens das armações baleeiras aos 25 anos do clube.`,
  alternates: { canonical: "/o-clube/historia" },
};

/** O email já aberto com o que o arquivo precisa de saber. */
const mensagemArquivo = `Olá,

Quero partilhar com o arquivo do clube (fotografia, documento ou memória, em anexo ou contada aqui):

O que é:
Quem aparece:
Onde foi:
Ano, mesmo que aproximado:

O meu nome:
Podem publicar no site do clube? Sim / Não
`;

export default function Historia() {
  const artigo = textoDosVinteECincoAnos;

  return (
    <>
      <PageHeader
        sobretitulo="História"
        titulo="Um legado de mar, memória e futuro"
        descricao={`O clube nasceu a ${clube.fundacao}, pela mão de quem vinha do tempo das armações baleeiras e não quis deixar perder o que sabia.`}
        foto="botesNaRampaAlinhados"
      />

      {/* O texto dos 25 anos */}
      <Section>
        <article className="mx-auto max-w-[42rem]">
          <p className="rotulo">
            {artigo.autor}
            <span className="mx-2 text-tinta-300" aria-hidden="true">
              ·
            </span>
            <time dateTime={artigo.data}>{formatarData(artigo.data)}</time>
          </p>
          <p className="mt-8 mb-10 text-[1.375rem] leading-[1.6] text-tinta-950 sm:text-2xl">
            {artigo.resumo}
          </p>
          <CorpoNoticia corpo={artigo.corpo} />
        </article>
      </Section>

      {/* Fotografias */}
      <div className="container-page">
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {[
            fotos.companhaAoRemo,
            fotos.oficialAoRemoDeEsparrela,
            fotos.remoEGaivotas,
          ].map((f) => (
            <Foto
              key={f.src.src}
              foto={f}
              proporcao="cartao"
              sizes="(min-width: 640px) 24rem, 100vw"
            />
          ))}
        </div>
      </div>

      {/* Os marcos */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionTitle rotulo="Cronologia">Os marcos</SectionTitle>
            <p className="mt-6 leading-relaxed text-tinta-700">
              Tem em casa fotografias, documentos ou memórias do clube e das
              armações baleeiras das Ribeiras? Partilhe-os connosco. Cada um
              fica guardado no arquivo do clube e fortalece a história que é de
              todos.
            </p>
            <p className="mt-4 leading-relaxed text-tinta-700">
              Basta uma fotografia tirada com o telemóvel. Se souber, diga-nos
              quem aparece, onde foi e em que ano. O original fica sempre
              consigo.
            </p>
            <div className="mt-8">
              <ButtonLink
                href={`mailto:${clube.contactos.email}?subject=${encodeURIComponent("Para o arquivo do clube")}&body=${encodeURIComponent(mensagemArquivo)}`}
                variante="secundario"
              >
                Enviar para o arquivo
              </ButtonLink>
            </div>
          </div>

          <ol className="divide-y divide-tinta-200 border-y border-tinta-200">
            {cronologia.map((m) => (
              <li
                key={m.titulo}
                className="grid gap-2 py-7 sm:grid-cols-[9rem_1fr] sm:gap-8"
              >
                <span className="rotulo pt-1.5">{m.ano}</span>
                <div>
                  <h3 className="text-xl">{m.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-tinta-700">
                    {m.texto}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </>
  );
}
