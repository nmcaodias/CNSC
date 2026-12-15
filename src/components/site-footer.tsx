import Image from "next/image";
import Link from "next/link";
import { apoios, clube, ligacoesMenu } from "@/content/clube";

// A Galeria saiu do menu do cabeçalho e fica só aqui, a seguir às Notícias.
// No rodapé não há submenus: "Quem somos" volta a chamar-se "O Clube".
const navegacaoRodape = ligacoesMenu.flatMap((l) =>
  l.href === "/noticias"
    ? [l, { href: "/galeria", label: "Galeria" }]
    : l.href === "/o-clube"
      ? [{ ...l, label: "O Clube" }]
      : [l],
);

const socios = [
  { href: "/socios/adesao", label: "Pedido de adesão" },
  { href: "/socios/quotas", label: "Pagar quotas" },
  { href: "/socios", label: "Benefícios" },
  { href: "/apoiar", label: "Donativos e patrocínios" },
];

const documentos = [
  { href: "/transparencia#estatutos", label: "Estatutos" },
  {
    href: "/transparencia#regulamento-interno",
    label: "Regulamento interno",
  },
  { href: "/transparencia", label: "Portal da transparência" },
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
            {navegacaoRodape.map((item) => (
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
              <Link
                href="/contactos#sugestoes"
                className="transition-colors hover:text-tinta-950"
              >
                Caixa de sugestões
              </Link>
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

      {/* Com o apoio de: no fundo do rodapé, com os logótipos na versão
          de cada tema */}
      <section
        aria-labelledby="rodape-apoios"
        className="border-t border-tinta-200"
      >
        <div className="container-page flex flex-col items-center gap-8 py-10 sm:flex-row sm:justify-center sm:gap-14">
          <h2 id="rodape-apoios" className="rotulo">
            Com o apoio de
          </h2>
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {apoios.map((a) => (
              <li key={a.nome}>
                {a.logo ? (
                  <>
                    <Image
                      src={a.logo.claro}
                      alt={a.detalhe ? `${a.nome}, ${a.detalhe}` : a.nome}
                      width={a.logo.largura}
                      height={a.logo.altura}
                      className="h-14 w-auto sm:h-16 dark:hidden"
                    />
                    <Image
                      src={a.logo.escuro}
                      alt={a.detalhe ? `${a.nome}, ${a.detalhe}` : a.nome}
                      width={a.logo.largura}
                      height={a.logo.altura}
                      className="hidden h-14 w-auto sm:h-16 dark:block"
                    />
                  </>
                ) : (
                  <p className="max-w-48 text-center sm:text-left">
                    <span className="block text-lg leading-tight font-medium text-tinta-950">
                      {a.nome}
                    </span>
                    {a.detalhe && (
                      <span className="mt-1 block text-sm leading-snug text-tinta-500">
                        {a.detalhe}
                      </span>
                    )}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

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
