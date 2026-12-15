import { logoFicheiro } from "@/content/clube";

/**
 * O emblema do clube: sempre o ficheiro original (`public/logo.png`), em
 * todas as páginas. Não há desenho de recurso: um redesenho a aparecer no
 * lugar do original é pior do que o emblema demorar a chegar.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    // Sem next/image: o ficheiro é pequeno, de tamanho fixo e aparece em
    // todas as páginas — não há nada a otimizar e evita-se um pedido extra.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logoFicheiro}
      alt=""
      aria-hidden="true"
      width={512}
      height={512}
      className={className}
    />
  );
}
