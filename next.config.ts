import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // O alojamento do Hostinger não deixa os processos da construção falarem
    // entre si por TCP local, e o Turbopack falhava a processar o CSS
    // ("Node.js worker processes could not connect to Turbopack"). Com
    // worker threads tudo corre dentro do mesmo processo.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  // Não anunciar a tecnologia do servidor a quem anda à procura de alvos.
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // O browser não adivinha tipos de ficheiro.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // O site não pode ser metido dentro de outra página (clickjacking).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Uma vez visto em HTTPS, o browser não volta a tentar HTTP.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          // O site não usa câmara, microfone nem localização.
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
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
      {
        source: "/o-clube/botes",
        destination: "/o-clube#botes",
        permanent: false,
      },
    ];
  },
  images: {
    // Menos larguras que as do Next (que vão até 3840): cada largura a mais
    // é mais uma versão de cada fotografia para o servidor reduzir e
    // guardar. Com menos, a primeira visita depois de publicar encontra mais
    // depressa as versões já feitas. 2560 chega para a capa num ecrã grande.
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
    // 75 é o normal; 60 só nas miniaturas da galeria, que são muitas e
    // pequenas: um terço mais leves sem diferença que se veja.
    qualities: [60, 75],
    // As imagens das notícias escritas no Google Docs vêm daqui.
    remotePatterns: [
      { protocol: "https", hostname: "**.googleusercontent.com" },
    ],
  },
};

export default nextConfig;
