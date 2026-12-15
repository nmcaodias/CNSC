import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { clube } from "@/content/clube";

/**
 * A imagem que aparece quando alguém partilha o site no WhatsApp, no
 * Facebook ou numa mensagem: a fotografia da capa, o emblema e o lema.
 * Vale para todas as páginas; as notícias com fotografia de capa usam a
 * sua (ver `src/app/noticias/[slug]/page.tsx`).
 *
 * O fundo é `og-fundo.jpg`, um recorte de 1200×630 da fotografia da capa.
 * Se a capa do site mudar, recorte-o outra vez.
 */

export const alt = `${clube.nome} — botes baleeiros à vela, à vista das Ribeiras`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

const dataUrl = (ficheiro: Buffer, tipo: string) =>
  `data:${tipo};base64,${ficheiro.toString("base64")}`;

export default async function Imagem() {
  // Caminhos escritos por extenso: é assim que o build sabe que ficheiros
  // tem de levar consigo.
  const [fundo, logo] = await Promise.all([
    readFile(join(process.cwd(), "src/app/og-fundo.jpg")).then((f) =>
      dataUrl(f, "image/jpeg"),
    ),
    readFile(join(process.cwd(), "public/logo.png")).then((f) =>
      dataUrl(f, "image/png"),
    ),
  ]);

  const png = await new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0b0b0a",
          color: "#ffffff",
        }}
      >
        <img
          src={fundo}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0 }}
        />
        {/* O mesmo véu da capa: escuro em baixo, onde está o texto. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            backgroundImage:
              "linear-gradient(to top, rgba(11,11,10,0.94) 4%, rgba(11,11,10,0.5) 52%, rgba(11,11,10,0.18) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "56px 64px 60px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
                <img src={logo} alt="" width={84} height={84} />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginLeft: 22,
              }}
            >
              <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: -0.8 }}>
                Clube Náutico
              </div>
              <div style={{ fontSize: 24, opacity: 0.82 }}>
                {clube.localidade}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 20,
                letterSpacing: 4.5,
                textTransform: "uppercase",
                opacity: 0.78,
              }}
            >
              {`Ilha do ${clube.ilha} · ${clube.regiao} · desde ${clube.anoFundacao}`}
            </div>
            <div
              style={{
                marginTop: 18,
                maxWidth: 940,
                fontSize: 70,
                fontWeight: 600,
                lineHeight: 1.04,
                letterSpacing: -2.4,
              }}
            >
              {clube.lema}
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  ).arrayBuffer();

  // O desenho sai em PNG, que com uma fotografia passa de 1 MB — demais
  // para a pré-visualização do WhatsApp. Em JPEG fica à volta de 100 KB.
  const jpeg = await sharp(Buffer.from(png))
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": contentType },
  });
}
