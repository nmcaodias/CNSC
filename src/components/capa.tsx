import Image from "next/image";
import type { ReactNode } from "react";
import { fotos, videoCapa } from "@/content/fotos";

/**
 * Capa da página inicial: fotografia (ou vídeo, se estiver configurado em
 * `src/content/fotos.ts`) a toda a largura, com o título por cima.
 *
 * O véu escuro é o que garante o contraste do texto branco; se trocar a
 * fotografia por uma mais clara, verifique que o título continua legível.
 */
export function Capa({ children }: { children: ReactNode }) {
  const foto = videoCapa?.poster ?? fotos.vistaRibeiras;

  return (
    <section className="relative isolate flex min-h-[32rem] items-end overflow-hidden bg-tinta-950 sm:min-h-[80vh] sm:max-h-[48rem]">
      {videoCapa ? (
        <video
          // O vídeo é decoração: a informação está no texto por cima.
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          poster={foto.src.src}
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-0 [animation:aparecer_1.2s_ease-out_forwards] motion-reduce:hidden"
        >
          <source src={videoCapa.src} type="video/mp4" />
        </video>
      ) : null}

      <Image
        src={foto.src}
        alt={foto.alt}
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        className={`absolute inset-0 -z-20 object-cover object-[62%_62%] ${videoCapa ? "" : "aproximacao-lenta"}`}
      />

      {/* Véu: escuro em baixo, onde está o texto; quase limpo em cima. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-tinta-950/95 from-5% via-tinta-950/55 via-55% to-tinta-950/20"
      />

      <div className="container-page w-full pt-28 pb-14 sm:pb-20">{children}</div>
    </section>
  );
}
