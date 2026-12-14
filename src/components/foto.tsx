import Image from "next/image";
import type { Foto as TipoFoto } from "@/content/fotos";

export const proporcoes = {
  larga: "aspect-[16/7]",
  paisagem: "aspect-[3/2]",
  quadrada: "aspect-square",
  retrato: "aspect-[4/5]",
  cartao: "aspect-[4/3]",
} as const;

export type Proporcao = keyof typeof proporcoes;

/**
 * Fotografia recortada numa proporção fixa. O `sizes` é obrigatório na
 * prática: sem ele o Next serve sempre a imagem maior.
 */
export function Foto({
  foto,
  proporcao = "paisagem",
  sizes,
  priority,
  className = "",
  posicao,
}: {
  foto: TipoFoto;
  proporcao?: Proporcao;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** `object-position`, para quando o motivo não está ao centro. */
  posicao?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-tinta-100 ${proporcoes[proporcao]} ${className}`}
    >
      <Image
        src={foto.src}
        alt={foto.alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        className="object-cover"
        style={posicao ? { objectPosition: posicao } : undefined}
      />
    </div>
  );
}
