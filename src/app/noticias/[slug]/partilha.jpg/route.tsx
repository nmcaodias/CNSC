/* eslint-disable @next/next/no-img-element -- é um desenho, não uma página. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { GET as lerFoto } from "@/app/api/drive/foto/[id]/[versao]/route";
import { GET as lerImagem } from "@/app/api/drive/imagem/[id]/[versao]/[n]/route";
import { clube, SITE_URL } from "@/content/clube";
import { fotoReduzida } from "@/lib/fotos-reduzidas";
import { obterNoticia } from "@/lib/noticias";
import {
  ALTURA_PARTILHA as ALTURA,
  disposicao,
  fotoDeCapa,
  LARGURA_PARTILHA as LARGURA,
  versaoDaPartilha,
} from "@/lib/partilha";

/**
 * A imagem que as redes mostram quando alguém partilha uma notícia: 1200×630,
 * em JPEG (o PNG passava de 1 MB, demais para o WhatsApp). Ver
 * `src/lib/partilha.ts`. Faz-se uma vez por notícia e fica guardada no disco.
 *
 * Se alguma coisa falhar, responde com a imagem geral do site, para a
 * partilha nunca sair sem imagem.
 */

const dataUrl = (ficheiro: Buffer, tipo: string) =>
  `data:${tipo};base64,${ficheiro.toString("base64")}`;

/** Os bytes da fotografia de capa, sem dar a volta pela rede. */
async function lerCapa(src: string): Promise<Buffer> {
  const pedido = new Request(new URL(src, SITE_URL));
  const foto = /^\/api\/drive\/foto\/([\w-]+)\/(\w+)$/.exec(src);
  const imagem = /^\/api\/drive\/imagem\/([\w-]+)\/(\w+)\/(\d+)$/.exec(src);

  let resposta: Response;
  if (foto) {
    const [, id, versao] = foto;
    resposta = await lerFoto(pedido, {
      params: Promise.resolve({ id, versao }),
    });
  } else if (imagem) {
    const [, id, versao, n] = imagem;
    resposta = await lerImagem(pedido, {
      params: Promise.resolve({ id, versao, n }),
    });
  } else {
    // Uma fotografia do próprio site: está no disco, na pasta do build. Se o
    // alojamento a tiver noutro sítio, lê-se pelo endereço público.
    const nome = /^\/_next\/static\/media\/([\w.~-]+)$/.exec(src)?.[1];
    const noDisco = nome
      ? await readFile(
          join(process.cwd(), ".next", "static", "media", nome),
        ).catch(() => null)
      : null;
    if (noDisco) return noDisco;
    resposta = await fetch(pedido, { signal: AbortSignal.timeout(8_000) });
  }
  if (!resposta.ok) throw new Error(`Capa ${src}: ${resposta.status}`);
  return Buffer.from(await resposta.arrayBuffer());
}

function Marca({ logo, tamanho = 64 }: { logo: string; tamanho?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <img src={logo} alt="" width={tamanho} height={tamanho} />
      <div style={{ display: "flex", flexDirection: "column", marginLeft: 18 }}>
        <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: -0.6 }}>
          Clube Náutico
        </div>
        <div style={{ fontSize: 20, opacity: 0.85 }}>{clube.localidade}</div>
      </div>
    </div>
  );
}

async function desenhar(slug: string): Promise<Buffer | null> {
  const { noticia } = await obterNoticia(slug);
  if (!noticia) return null;

  const capa = fotoDeCapa(noticia);
  const modo = disposicao(capa);
  // O caminho vai por extenso para o build levar o ficheiro consigo.
  const logo = dataUrl(
    await readFile(join(process.cwd(), "public/logo.png")),
    "image/png",
  );

  // A fotografia já na medida certa. Ao lado, ocupa no máximo 60% da largura.
  const larguraFoto =
    modo === "cheia"
      ? LARGURA
      : capa
        ? Math.round(
            Math.min(720, Math.max(440, (ALTURA * capa.largura) / capa.altura)),
          )
        : 0;
  const foto = capa
    ? dataUrl(
        await sharp(await lerCapa(capa.src), { failOn: "none" })
          .rotate()
          .resize(larguraFoto, ALTURA, { fit: "cover", position: "centre" })
          .jpeg({ quality: 90 })
          .toBuffer(),
        "image/jpeg",
      )
    : null;

  const letra =
    noticia.titulo.length > 90 ? 40 : noticia.titulo.length > 60 ? 46 : 54;

  const png = await new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: "#10305f",
        color: "#ffffff",
      }}
    >
      {modo !== "cheia" && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: LARGURA - larguraFoto,
            height: ALTURA,
            padding: "52px 48px 52px 56px",
          }}
        >
          <Marca logo={logo} />
          <div
            style={{
              display: "flex",
              fontSize: modo === "sem-foto" ? 68 : letra,
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: modo === "sem-foto" ? -2.2 : -1.3,
            }}
          >
            {noticia.titulo}
          </div>
        </div>
      )}
      {foto && (
        <img
          src={foto}
          alt=""
          width={larguraFoto}
          height={ALTURA}
          style={{ position: "absolute", top: 0, right: 0 }}
        />
      )}
      {modo === "cheia" && (
        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: LARGURA,
            height: 250,
            display: "flex",
            alignItems: "flex-end",
            padding: "0 48px 40px",
            backgroundImage:
              "linear-gradient(to top, rgba(8,20,44,0.82), rgba(8,20,44,0))",
          }}
        >
          <Marca logo={logo} tamanho={72} />
        </div>
      )}
    </div>,
    { width: LARGURA, height: ALTURA },
  ).arrayBuffer();

  return sharp(Buffer.from(png))
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();
}

export async function GET(
  _pedido: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const { noticia } = await obterNoticia(slug);
  if (!noticia) return new Response("Não encontrada", { status: 404 });

  try {
    const imagem = await fotoReduzida(
      `partilha-${versaoDaPartilha(noticia)}`,
      async () => {
        const feita = await desenhar(slug);
        if (!feita) throw new Error("A notícia deixou de existir");
        return feita;
      },
    );
    return new Response(new Uint8Array(imagem), {
      headers: {
        "Content-Type": "image/jpeg",
        // O endereço leva a versão: pode guardar-se muito tempo.
        "Cache-Control": "public, max-age=604800, s-maxage=604800",
      },
    });
  } catch (erro) {
    console.error("[partilha] imagem da notícia", slug, erro);
    return new Response(null, {
      status: 302,
      headers: { Location: "/opengraph-image", "Cache-Control": "no-store" },
    });
  }
}
