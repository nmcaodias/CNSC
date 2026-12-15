"use client";

import Link from "@/components/ligacao";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  clube,
  ligacoesMenu,
  navegacao,
  type LigacaoMenu,
} from "@/content/clube";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);
  // Submenu aberto no ecrã largo (pelo nome do item).
  const [submenu, setSubmenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const sobRato = useRef(false);
  const fechar = () => setAberto(false);

  // Ao mudar de página, os menus fecham.
  const [paginaAnterior, setPaginaAnterior] = useState(pathname);
  if (pathname !== paginaAnterior) {
    setPaginaAnterior(pathname);
    setAberto(false);
    setSubmenu(null);
  }

  useEffect(() => {
    if (!aberto && !submenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        setSubmenu(null);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setSubmenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [aberto, submenu]);

  const dentroDe = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  // Uma página dentro de outra (História, dentro de O Clube) só acende a
  // sua própria ligação, não a da página de cima.
  const ativo = (href: string) =>
    dentroDe(href) &&
    !ligacoesMenu.some(
      (l) => l.href.startsWith(`${href}/`) && dentroDe(l.href),
    );
  const grupoAtivo = (filhos: readonly LigacaoMenu[]) =>
    filhos.some((f) => ativo(f.href));

  const corLigacao = (atual: boolean) =>
    atual ? "text-tinta-950" : "text-tinta-500 hover:text-tinta-950";

  return (
    <header className="sticky top-0 z-50 border-b border-tinta-200 bg-papel/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-6 sm:h-20">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label={`${clube.nome}, página inicial`}
        >
          <Logo className="h-9 w-9 shrink-0 sm:h-11 sm:w-11" />
          <span className="text-[0.9375rem] leading-none font-medium tracking-tight text-tinta-950">
            Clube Náutico
            <span className="mt-1 block text-[0.6875rem] font-normal tracking-wide text-tinta-500">
              Santa Cruz das Ribeiras
            </span>
          </span>
        </Link>

        <nav
          ref={navRef}
          aria-label="Navegação principal"
          className="hidden lg:block"
        >
          <ul className="flex items-center gap-7">
            {navegacao.map((item) =>
              "filhos" in item ? (
                <li
                  key={item.label}
                  className="relative"
                  // Com rato abre ao passar; o clique não o fecha, senão
                  // fechava logo a seguir a abrir. No toque e no teclado
                  // o clique abre e fecha.
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    sobRato.current = true;
                    setSubmenu(item.label);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== "mouse") return;
                    sobRato.current = false;
                    setSubmenu(null);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={submenu === item.label}
                    aria-controls={`submenu-${item.label}`}
                    onClick={() => {
                      if (sobRato.current) return setSubmenu(item.label);
                      setSubmenu((s) => (s === item.label ? null : item.label));
                    }}
                    className={`inline-flex items-center gap-1 text-[0.9375rem] transition-colors ${corLigacao(grupoAtivo(item.filhos))}`}
                  >
                    {item.label}
                    <svg
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                      className={`h-3 w-3 transition-transform ${submenu === item.label ? "rotate-180" : ""}`}
                    >
                      <path
                        d="M3 4.5 6 7.5 9 4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  {/* O padding de cima cobre o espaço até ao menu, para o
                      rato não o fechar no caminho. */}
                  <div
                    id={`submenu-${item.label}`}
                    hidden={submenu !== item.label}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
                  >
                    <ul className="min-w-44 rounded-xl border border-tinta-200 bg-papel p-2 shadow-lg">
                      {item.filhos.map((f) => (
                        <li key={f.href}>
                          <Link
                            href={f.href}
                            aria-current={ativo(f.href) ? "page" : undefined}
                            className={`block rounded-lg px-3 py-2 text-[0.9375rem] transition-colors hover:bg-tinta-100 ${corLigacao(ativo(f.href))}`}
                          >
                            {f.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={ativo(item.href) ? "page" : undefined}
                    className={`text-[0.9375rem] transition-colors ${corLigacao(ativo(item.href))}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/socios/adesao"
            className="hidden min-h-10 items-center rounded-full bg-tinta-950 px-5 text-[0.9375rem] font-medium text-papel transition-colors hover:bg-tinta-900 sm:inline-flex"
          >
            Ser sócio
          </Link>

          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-movel"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-tinta-950 hover:bg-tinta-100 lg:hidden"
          >
            <span className="sr-only">
              {aberto ? "Fechar menu" : "Abrir menu"}
            </span>
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              aria-hidden="true"
              fill="none"
            >
              {aberto ? (
                <path
                  d="M6 6l12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 7h18M3 17h18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {aberto && (
        <nav
          id="menu-movel"
          aria-label="Navegação principal"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-tinta-200 bg-papel lg:hidden"
        >
          <ul className="container-page flex flex-col py-3">
            {navegacao.map((item) =>
              "filhos" in item ? (
                <li key={item.label} className="py-3">
                  <p className="rotulo">{item.label}</p>
                  <ul className="mt-1 border-l border-tinta-200 pl-4">
                    {item.filhos.map((f) => (
                      <li key={f.href}>
                        <Link
                          href={f.href}
                          onClick={fechar}
                          aria-current={ativo(f.href) ? "page" : undefined}
                          className={`block py-2.5 text-lg ${ativo(f.href) ? "text-tinta-950" : "text-tinta-500"}`}
                        >
                          {f.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={fechar}
                    aria-current={ativo(item.href) ? "page" : undefined}
                    className={`block py-3 text-lg ${
                      ativo(item.href) ? "text-tinta-950" : "text-tinta-500"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li className="mt-3 mb-2">
              <Link
                href="/socios/adesao"
                onClick={fechar}
                className="flex min-h-12 items-center justify-center rounded-full bg-tinta-950 px-5 text-base font-medium text-papel"
              >
                Ser sócio
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
