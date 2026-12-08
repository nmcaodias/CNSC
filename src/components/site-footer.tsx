import Link from "next/link";
import { clube, navegacao } from "@/content/clube";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-coral-600 bg-mar-950 text-mar-100">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <Logo className="h-12 w-12" />
            <span className="font-display text-lg font-semibold text-white">
              {clube.nomeCurto}
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mar-200">
            {clube.nome}. {clube.localidade}, {clube.concelho}, ilha do{" "}
            {clube.ilha}.
          </p>
        </div>

        <nav aria-labelledby="rodape-navegacao">
          <h2
            id="rodape-navegacao"
            className="font-display text-sm font-semibold tracking-wide text-white uppercase"
          >
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navegacao.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-mar-200 underline-offset-4 hover:text-white hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="rodape-socios">
          <h2
            id="rodape-socios"
            className="font-display text-sm font-semibold tracking-wide text-white uppercase"
          >
            Sócios
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link
                href="/socios/adesao"
                className="text-mar-200 underline-offset-4 hover:text-white hover:underline"
              >
                Pedido de adesão
              </Link>
            </li>
            <li>
              <Link
                href="/socios/quotas"
                className="text-mar-200 underline-offset-4 hover:text-white hover:underline"
              >
                Pagar quotas
              </Link>
            </li>
            <li>
              <Link
                href="/socios#direitos"
                className="text-mar-200 underline-offset-4 hover:text-white hover:underline"
              >
                Direitos e deveres
              </Link>
            </li>
            <li>
              <Link
                href="/privacidade"
                className="text-mar-200 underline-offset-4 hover:text-white hover:underline"
              >
                Privacidade
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
            Contactos
          </h2>
          <address className="mt-4 space-y-2.5 text-sm not-italic text-mar-200">
            <p>
              {clube.morada.linha1}
              <br />
              {clube.morada.codigoPostal} {clube.morada.localidade}
            </p>
            <p>
              <a
                href={`mailto:${clube.contactos.email}`}
                className="underline-offset-4 hover:text-white hover:underline"
              >
                {clube.contactos.email}
              </a>
            </p>
            <p>
              <a
                href={`tel:${clube.contactos.telefone.replace(/\s/g, "")}`}
                className="underline-offset-4 hover:text-white hover:underline"
              >
                {clube.contactos.telefoneFormatado}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-mar-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {clube.nome}. Todos os direitos
            reservados.
          </p>
          <p>
            NIF {clube.identificacao.nif} · Associação sem fins lucrativos
          </p>
        </div>
      </div>
    </footer>
  );
}
