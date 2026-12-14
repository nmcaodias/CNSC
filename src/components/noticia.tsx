import Image from "next/image";
import type { Bloco, Noticia, Trecho } from "@/content/noticias";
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

/** O corpo de uma notícia, bloco a bloco. */
export function CorpoNoticia({ corpo }: { corpo: readonly Bloco[] }) {
  return (
    <div className="space-y-6 text-lg leading-relaxed text-tinta-700">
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
                className="!mt-12 text-2xl leading-snug tracking-tight text-tinta-950"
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
            return (
              <figure key={i} className="!my-10">
                <Image
                  src={b.imagem.src}
                  alt={b.imagem.alt}
                  width={b.imagem.largura}
                  height={b.imagem.altura}
                  sizes="(min-width: 768px) 40rem, 100vw"
                  className="h-auto w-full bg-tinta-100"
                />
              </figure>
            );
        }
      })}
    </div>
  );
}
