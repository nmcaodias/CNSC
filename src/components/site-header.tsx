"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { clube, navegacao } from "@/content/clube";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);

  // Fecha o menu com Escape.
  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [aberto]);

  const fechar = () => setAberto(false);

  const ativo = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-mar-900/10 bg-white/90 backdrop-blur-md">
      <div className="container-page flex h-18 items-center justify-between gap-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-md"
          aria-label={`${clube.nome} — página inicial`}
        >
          <Logo className="h-11 w-11 shrink-0" />
          <span className="leading-tight">
            <span className="block font-cond text-base font-semibold text-mar-900 sm:text-lg">
              Clube Náutico
            </span>
            <span className="block text-[0.72rem] font-medium tracking-wide text-basalto-600 uppercase">
              Santa Cruz das Ribeiras
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navegacao.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={ativo(item.href) ? "page" : undefined}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    ativo(item.href)
                      ? "bg-mar-50 text-mar-800"
                      : "text-basalto-800 hover:bg-areia-100 hover:text-mar-800"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/socios/adesao"
            className="hidden bg-ouro-500 px-5 py-2.5 font-cond text-sm font-medium tracking-[0.12em] text-mar-950 uppercase transition-colors hover:bg-ouro-400 sm:inline-block"
          >
            Tornar-me sócio
          </Link>

          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-movel"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-mar-900 hover:bg-areia-100 lg:hidden"
          >
            <span className="sr-only">
              {aberto ? "Fechar menu" : "Abrir menu"}
            </span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none">
              {aberto ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {aberto && (
        <nav
          id="menu-movel"
          aria-label="Navegação principal"
          className="border-t border-mar-900/10 bg-white lg:hidden"
        >
          <ul className="container-page flex flex-col py-2">
            {navegacao.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={fechar}
                  aria-current={ativo(item.href) ? "page" : undefined}
                  className={`block rounded-md px-3 py-3 text-base font-medium ${
                    ativo(item.href)
                      ? "bg-mar-50 text-mar-800"
                      : "text-basalto-800 hover:bg-areia-100"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 mb-1 px-3">
              <Link
                href="/socios/adesao"
                onClick={fechar}
                className="block bg-ouro-500 px-4 py-3 text-center font-cond text-base font-medium tracking-[0.12em] text-mar-950 uppercase hover:bg-ouro-400"
              >
                Tornar-me sócio
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
