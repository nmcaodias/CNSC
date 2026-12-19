import Link from "@/components/ligacao";
import { PageHeader } from "@/components/ui";

/**
 * Cabeçalho comum às três páginas do Portal da transparência: o mesmo
 * título e, por baixo, os separadores Contas, Relatórios e Documentos.
 * Cada separador é uma página própria, para nenhuma ficar enorme.
 */
const separadores = [
  { href: "/transparencia", nome: "Contas" },
  { href: "/transparencia/relatorios", nome: "Relatórios" },
  { href: "/transparencia/documentos", nome: "Documentos" },
] as const;

export type SeparadorTransparencia = (typeof separadores)[number]["href"];

export function CabecalhoTransparencia({
  atual,
}: {
  atual: SeparadorTransparencia;
}) {
  return (
    <>
      <PageHeader
        sobretitulo="Transparência"
        titulo="Portal da transparência"
        descricao="O clube vive de quotas, de apoios públicos e do trabalho dos sócios. Quem contribui tem direito a saber de onde vem cada euro e para onde vai."
      />
      <nav
        aria-label="Partes do Portal da transparência"
        className="container-page"
      >
        <ul className="flex gap-8 border-b border-tinta-200">
          {separadores.map((s) => {
            const ativo = s.href === atual;
            return (
              <li key={s.href}>
                <Link
                  href={s.href}
                  aria-current={ativo ? "page" : undefined}
                  className={`-mb-px inline-block border-b-2 py-4 text-[0.9375rem] transition-colors ${
                    ativo
                      ? "border-tinta-950 text-tinta-950"
                      : "border-transparent text-tinta-500 hover:text-tinta-950"
                  }`}
                >
                  {s.nome}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
