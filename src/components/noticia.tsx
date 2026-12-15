import Image from "next/image";
import type { Bloco, ImagemRemota, Noticia, Trecho } from "@/content/noticias";
import { fotos } from "@/content/fotos";
import { Foto, proporcoes, type Proporcao } from "./foto";

/**
 * A fotografia de abertura de uma notícia, venha ela das fotografias do
 * site (notícias de exemplo) ou do Documento Google (notícias do Drive).
 */
export function CapaNoticia({
  noticia,
  proporcao,
  sizes,
  priority,
  className = "",
}: {
  noticia: Pick<Noticia, "imagem" | "capa" | "titulo">;
  proporcao: Proporcao;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (noticia.imagem) {
    return (
      <Foto
        foto={fotos[noticia.imagem]}
        proporcao={proporcao}
        sizes={sizes}
        priority={priority}
        className={className}
      />
    );
  }
  if (!noticia.capa) return null;
  return (
    <div
      className={`relative overflow-hidden bg-tinta-100 ${proporcoes[proporcao]} ${className}`}
    >
      <Image
        src={noticia.capa.src}
        alt={noticia.capa.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}

export const temCapa = (n: Pick<Noticia, "imagem" | "capa">) =>
  Boolean(n.imagem || n.capa);

/**
 * A fotografia de capa a encher o elemento onde está (que tem de ter
 * `position: relative`): para a abertura da página da notícia.
 */
export function CapaDeFundo({
  noticia,
  sizes,
}: {
  noticia: Pick<Noticia, "imagem" | "capa">;
  sizes: string;
}) {
  if (noticia.imagem) {
    const foto = fotos[noticia.imagem];
    return (
      <Image
        src={foto.src}
        alt={foto.alt}
        fill
        sizes={sizes}
        priority
        placeholder="blur"
        className="object-cover"
      />
    );
  }
  if (!noticia.capa) return null;
  return (
    <Image
      src={noticia.capa.src}
      alt={noticia.capa.alt}
      fill
      sizes={sizes}
      priority
      className="object-cover"
    />
  );
}

function Trechos({ trechos }: { trechos: readonly Trecho[] }) {
  return trechos.map((t, i) => {
    // As quebras de linha do documento (Shift+Enter) mantêm-se.
    let conteudo: React.ReactNode = t.texto
      .split("\n")
      .flatMap((linha, j) => (j ? [<br key={j} />, linha] : [linha]));
    if (t.italico) conteudo = <em>{conteudo}</em>;
    if (t.negrito)
      conteudo = (
        <strong className="font-medium text-tinta-950">{conteudo}</strong>
      );
    if (t.href) {
      const externo = /^https?:/.test(t.href);
      conteudo = (
        <a
          href={t.href}
          {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="text-tinta-950 underline decoration-tinta-300 underline-offset-4 transition-colors hover:decoration-tinta-950"
        >
          {conteudo}
        </a>
      );
    }
    return <span key={i}>{conteudo}</span>;
  });
}

/** O que se lê por baixo de uma fotografia: a legenda ou, sem ela, o `alt`. */
function Legenda({
  imagem,
  className = "",
}: {
  imagem: ImagemRemota;
  className?: string;
}) {
  const texto = imagem.legenda ?? imagem.alt;
  if (!texto) return null;
  return (
    <figcaption
      // Sem legenda própria, repetiria o `alt` a quem ouve a página.
      aria-hidden={imagem.legenda ? undefined : true}
      className={`text-[0.9375rem] leading-relaxed text-tinta-500 ${className}`}
    >
      {texto}
    </figcaption>
  );
}

/** Numa tabela de classificações, o 1.º lugar destaca-se. */
function Celula({ valor }: { valor: string }) {
  if (valor === "1.º")
    return (
      <span className="inline-flex items-center rounded-full bg-tinta-950 px-2.5 py-0.5 text-[0.9375rem] font-medium text-papel">
        {valor}
      </span>
    );
  if (valor === "·")
    return (
      <span className="text-tinta-400">
        <span aria-hidden="true">·</span>
        <span className="sr-only">não participou</span>
      </span>
    );
  return valor;
}

/** O corpo de uma notícia, bloco a bloco. */
export function CorpoNoticia({ corpo }: { corpo: readonly Bloco[] }) {
  return (
    <div className="space-y-7 text-[1.1875rem] leading-[1.75] text-tinta-900">
      {corpo.map((b, i) => {
        if (typeof b === "string") return <p key={i}>{b}</p>;
        switch (b.tipo) {
          case "paragrafo":
            return (
              <p key={i}>
                <Trechos trechos={b.trechos} />
              </p>
            );
          case "titulo":
            return (
              <h2
                key={i}
                className="!mt-14 text-[1.75rem] leading-snug tracking-tight text-tinta-950"
              >
                {b.texto}
              </h2>
            );
          case "lista": {
            const Lista = b.ordenada ? "ol" : "ul";
            return (
              <Lista
                key={i}
                className={`space-y-2 pl-6 ${b.ordenada ? "list-decimal" : "list-disc"} marker:text-tinta-400`}
              >
                {b.itens.map((item, j) => (
                  <li key={j} className="pl-1">
                    <Trechos trechos={item} />
                  </li>
                ))}
              </Lista>
            );
          }
          case "imagem":
            // As fotografias saem da coluna do texto para ganhar largura.
            return (
              <figure key={i} className="!my-12 lg:-mx-24">
                <Image
                  src={b.imagem.src}
                  alt={b.imagem.alt}
                  width={b.imagem.largura}
                  height={b.imagem.altura}
                  sizes="(min-width: 1024px) 54rem, 100vw"
                  className="h-auto w-full bg-tinta-100"
                />
                <Legenda imagem={b.imagem} className="mt-3 lg:mx-24" />
              </figure>
            );
          case "citacao":
            return (
              <blockquote
                key={i}
                className="!my-12 border-l-2 border-mar-600 pl-6 sm:pl-8"
              >
                <p className="text-[1.5rem] leading-[1.45] tracking-tight text-tinta-950 sm:text-[1.75rem]">
                  {b.texto}
                </p>
                {b.origem && (
                  <footer className="mt-4 text-[0.9375rem] leading-relaxed text-tinta-500">
                    {b.origem}
                  </footer>
                )}
              </blockquote>
            );
          case "tabela":
            return (
              <figure key={i} className="!my-10">
                <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
                  <table className="w-full border-collapse text-left text-[1.0625rem] leading-snug">
                    {b.legenda && (
                      <caption className="rotulo mb-4 text-left">
                        {b.legenda}
                      </caption>
                    )}
                    <thead>
                      <tr className="border-b border-tinta-950 text-[0.875rem] text-tinta-500">
                        {b.cabecalho.map((c, j) => (
                          <th
                            key={j}
                            scope="col"
                            className={`py-3 font-normal ${j ? "pl-5" : "pr-5"}`}
                          >
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.linhas.map((linha, j) => (
                        <tr key={j} className="border-b border-tinta-200">
                          {linha.map((celula, k) =>
                            k === 0 ? (
                              <th
                                key={k}
                                scope="row"
                                className="py-3.5 pr-5 align-top font-medium whitespace-nowrap text-tinta-950 tabular-nums"
                              >
                                {celula}
                              </th>
                            ) : (
                              <td
                                key={k}
                                className="py-3.5 pl-5 align-top text-tinta-700 tabular-nums"
                              >
                                <Celula valor={celula} />
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.nota && (
                  <figcaption className="mt-4 text-[0.9375rem] leading-relaxed text-tinta-500">
                    {b.nota}
                  </figcaption>
                )}
              </figure>
            );
          case "galeria":
            // Duas a duas; três ficam lado a lado em ecrãs largos.
            return (
              <div
                key={i}
                className={`!my-12 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:-mx-24 ${b.imagens.length === 3 ? "lg:grid-cols-3" : ""}`}
              >
                {b.imagens.map((imagem) => (
                  <figure key={imagem.src}>
                    <div
                      className={`relative overflow-hidden bg-tinta-100 ${imagem.altura > imagem.largura ? "aspect-[3/4]" : "aspect-[3/2]"}`}
                    >
                      <Image
                        src={imagem.src}
                        alt={imagem.alt}
                        fill
                        sizes="(min-width: 1024px) 27rem, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <Legenda imagem={imagem} className="mt-3" />
                  </figure>
                ))}
              </div>
            );
        }
      })}
    </div>
  );
}
