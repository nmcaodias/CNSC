import Image from "next/image";
import { logoFicheiro } from "@/content/clube";

/**
 * O emblema do clube: sempre o ficheiro original (`public/logo.png`), em
 * todas as páginas. Não há desenho de recurso: um redesenho a aparecer no
 * lugar do original é pior do que o emblema demorar a chegar.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    // O original tem 512 px e 190 KB; no cabeçalho aparece com 44 px no
    // máximo. O next/image serve-o reduzido a esse tamanho (uns 5 KB), a
    // partir do mesmo ficheiro: o desenho é sempre o do emblema original.
    <Image
      src={logoFicheiro}
      alt=""
      aria-hidden="true"
      width={44}
      height={44}
      priority
      className={className}
    />
  );
}
