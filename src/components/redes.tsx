import { clube } from "@/content/clube";

/**
 * As redes do clube, pelo símbolo de cada uma em vez do nome escrito.
 * O nome fica para quem usa leitor de ecrã. Uma rede sem endereço em
 * `clube.redes` não aparece.
 */

const simbolos = {
  instagram: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-[1.375rem]"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  ),
  facebook: (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className="size-[1.375rem]"
    >
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
    </svg>
  ),
} as const;

const nomes = { instagram: "Instagram", facebook: "Facebook" } as const;

export function Redes({ className = "" }: { className?: string }) {
  const redes = (["instagram", "facebook"] as const).filter(
    (r) => clube.redes[r],
  );
  if (redes.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {redes.map((r) => (
        <li key={r}>
          <a
            href={clube.redes[r]}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-11 items-center justify-center rounded-full border border-tinta-200 text-tinta-700 transition-colors hover:border-tinta-400 hover:text-tinta-950"
          >
            {simbolos[r]}
            <span className="sr-only">
              {nomes[r]} do clube (abre noutro separador)
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
