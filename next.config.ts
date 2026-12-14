import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // A página dos relatórios passou a ser o Portal da transparência.
  async redirects() {
    return [
      {
        source: "/relatorios-e-contas",
        destination: "/transparencia",
        permanent: true,
      },
      // Os botes passaram de Competição para dentro da página O Clube.
      {
        source: "/competicao/botes",
        destination: "/o-clube#botes",
        permanent: true,
      },
    ];
  },
  images: {
    // As imagens das notícias escritas no Google Docs vêm daqui.
    remotePatterns: [
      { protocol: "https", hostname: "**.googleusercontent.com" },
    ],
  },
};

export default nextConfig;
