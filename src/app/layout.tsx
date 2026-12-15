import type { Metadata, Viewport } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLdClube } from "@/components/json-ld";
import { clube, SITE_URL } from "@/content/clube";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${clube.nome} · ${clube.localidade}, ilha do ${clube.ilha}`,
    template: `%s · ${clube.nomeCurto}`,
  },
  description:
    "Clube Náutico de Santa Cruz das Ribeiras: vela e remo de botes baleeiros, formação náutica e pesca desportiva nas Lajes do Pico, Açores. Peça a adesão online.",
  keywords: [
    "clube náutico",
    "Santa Cruz das Ribeiras",
    "Lajes do Pico",
    "botes baleeiros",
    "Açores",
    "vela latina",
    "remo",
    "pesca desportiva",
  ],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: clube.nome,
    title: `${clube.nome} · ${clube.localidade}`,
    description:
      "Vela e remo de botes baleeiros, formação náutica e pesca desportiva na ilha do Pico. Torne-se sócio online.",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

// A cor da barra do browser no telemóvel acompanha o tema do site.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0d" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT" className={`${interTight.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:bg-tinta-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-papel"
        >
          Saltar para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <JsonLdClube />
      </body>
    </html>
  );
}
