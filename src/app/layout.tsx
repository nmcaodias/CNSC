import type { Metadata } from "next";
import { Barlow, Oswald, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { clube, SITE_URL } from "@/content/clube";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-oswald",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${clube.nome} — ${clube.localidade}, ilha do ${clube.ilha}`,
    template: `%s · ${clube.nomeCurto}`,
  },
  description:
    "Clube Náutico de Santa Cruz das Ribeiras: vela e remo de botes baleeiros, canoagem, natação em mar aberto e formação náutica nas Lajes do Pico, Açores. Torne-se sócio e pague as quotas online.",
  keywords: [
    "clube náutico",
    "Santa Cruz das Ribeiras",
    "Lajes do Pico",
    "botes baleeiros",
    "Açores",
    "vela latina",
    "remo",
    "canoagem",
  ],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: clube.nome,
    title: `${clube.nome} — ${clube.localidade}`,
    description:
      "Vela e remo de botes baleeiros, canoagem e formação náutica na ilha do Pico. Torne-se sócio online.",
    url: SITE_URL,
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-PT"
      className={`${barlow.variable} ${oswald.variable} ${playfair.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-mar-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
