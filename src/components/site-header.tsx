"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { clube, navegacao } from "@/content/clube";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [aberto]);

  const ativo = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-tinta-200 bg-papel/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-6 sm:h-20">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label={`${clube.nome} — página inicial`}
        >
          <Logo className="h-9 w-9 shrink-0 sm:h-11 sm:w-11" />
          <span className="text-[0.9375rem] leading-none font-medium tracking-tight text-tinta-950">
            Clube Náutico
            <span className="mt-1 block text-[0.6875rem] font-normal tracking-wide text-tinta-500">
              Santa Cruz das Ribeiras
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navegacao.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={ativo(item.href) ? "page" : undefined}
                  className={`text-[0.9375rem] transition-colors ${
                    ativo(item.href)
                      ? "text-tinta-950"
                      : "text-tinta-500 hover:text-tinta-950"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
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
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
              {aberto ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M3 7h18M3 17h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {aberto && (
        <nav
          id="menu-movel"
          aria-label="Navegação principal"
          className="border-t border-tinta-200 bg-papel lg:hidden"
        >
          <ul className="container-page flex flex-col py-3">
            {navegacao.map((item) => (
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
            ))}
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
