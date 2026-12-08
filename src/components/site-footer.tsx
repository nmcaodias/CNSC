import Link from "next/link";
import { clube, navegacao } from "@/content/clube";

const socios = [
  { href: "/socios/adesao", label: "Pedido de adesão" },
  { href: "/socios/quotas", label: "Pagar quotas" },
  { href: "/socios", label: "Benefícios" },
];

const documentos = [
  { href: "/relatorios-e-contas#estatutos", label: "Estatutos" },
  { href: "/relatorios-e-contas#regulamento-interno", label: "Regulamento interno" },
  { href: "/relatorios-e-contas", label: "Relatórios e contas" },
  { href: "/privacidade", label: "Política de privacidade" },
  { href: "/creditos", label: "Créditos das imagens" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-tinta-200 bg-tinta-50">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.85fr_0.85fr_1.1fr_1.25fr] lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="max-w-xs text-[0.9375rem] leading-relaxed text-tinta-700">
            {clube.nome}. Fundado em {clube.anoFundacao}, guardião de quatro
            botes baleeiros classificados como Património Regional dos Açores.
          </p>
        </div>

        <nav aria-labelledby="rodape-navegacao">
          <h2 id="rodape-navegacao" className="rotulo">
            Navegação
          </h2>
          <ul className="mt-5 space-y-2.5">
            {navegacao.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[0.9375rem] text-tinta-700 transition-colors hover:text-tinta-950"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="rodape-socios">
          <h2 id="rodape-socios" className="rotulo">
            Sócios
          </h2>
          <ul className="mt-5 space-y-2.5">
            {socios.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[0.9375rem] text-tinta-700 transition-colors hover:text-tinta-950"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="rodape-documentos">
          <h2 id="rodape-documentos" className="rotulo">
            Documentos
          </h2>
          <ul className="mt-5 space-y-2.5">
            {documentos.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[0.9375rem] text-tinta-700 transition-colors hover:text-tinta-950"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="rotulo">Contactos</h2>
          <address className="mt-5 space-y-2.5 text-[0.9375rem] text-tinta-700 not-italic">
            <p className="leading-relaxed">
              {clube.morada.linha1}
              <br />
              {clube.morada.codigoPostal} {clube.morada.localidade}
            </p>
            <p>
              <a
                href={`mailto:${clube.contactos.email}`}
                className="break-all transition-colors hover:text-tinta-950"
              >
                {clube.contactos.email}
              </a>
            </p>
            <p>
              <a
                href={clube.redes.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-tinta-950"
              >
                Instagram
                <span className="sr-only"> (abre noutro separador)</span>
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-tinta-200">
        <div className="container-page flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="rotulo">
            © {new Date().getFullYear()} {clube.nomeCurto}
          </p>
          <p className="rotulo">Associação sem fins lucrativos</p>
        </div>
      </div>
    </footer>
  );
}
