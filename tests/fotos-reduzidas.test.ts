import { mkdtempSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { beforeAll, describe, expect, it, vi } from "vitest";

const pasta = mkdtempSync(path.join(tmpdir(), "cnsc-fotos-"));
process.env.FOTOS_CACHE = pasta;

let fotos: typeof import("@/lib/fotos-reduzidas");
beforeAll(async () => {
  fotos = await import("@/lib/fotos-reduzidas");
});

/** Uma "fotografia de telemóvel": 4000 × 3000, como as que vão para o Drive. */
const grande = () =>
  sharp({
    create: { width: 4000, height: 3000, channels: 3, background: "#2a6" },
  })
    .jpeg()
    .toBuffer();

describe("fotoReduzida", () => {
  it("reduz um original grande ao lado máximo, em JPEG", async () => {
    const reduzida = await fotos.reduzir(await grande());
    const meta = await sharp(reduzida).metadata();
    expect(meta.format).toBe("jpeg");
    expect(meta.width).toBe(fotos.LADO_MAXIMO);
    expect(meta.height).toBe(1536);
  });

  it("uma imagem já pequena (a miniatura do Google) fica tal como vem", async () => {
    const pequena = await sharp({
      create: { width: 1600, height: 1200, channels: 3, background: "#000" },
    })
      .png()
      .toBuffer();
    expect(await fotos.reduzir(pequena)).toBe(pequena);
  });

  it("uma pequena mas deitada pelo EXIF é posta direita", async () => {
    const deitada = await sharp({
      create: { width: 300, height: 200, channels: 3, background: "#000" },
    })
      .jpeg()
      .withMetadata({ orientation: 6 })
      .toBuffer();
    const direita = await sharp(await fotos.reduzir(deitada)).metadata();
    expect([direita.width, direita.height]).toEqual([200, 300]);
  });

  it("reconhece o tipo pelos primeiros bytes", async () => {
    const em = (f: "jpeg" | "png" | "webp") =>
      sharp({
        create: { width: 8, height: 8, channels: 3, background: "#fff" },
      })
        .toFormat(f)
        .toBuffer();
    expect(fotos.tipoDe(await em("jpeg"))).toBe("image/jpeg");
    expect(fotos.tipoDe(await em("png"))).toBe("image/png");
    expect(fotos.tipoDe(await em("webp"))).toBe("image/webp");
    expect(fotos.tipoDe(Buffer.from("<html>"))).toBeUndefined();
  });

  it("lê o original uma vez: pedidos ao mesmo tempo e depois vêm do disco", async () => {
    const original = await grande();
    const obter = vi.fn(async () => original);

    const [a, b] = await Promise.all([
      fotos.fotoReduzida("abc-1", obter),
      fotos.fotoReduzida("abc-1", obter),
    ]);
    expect(obter).toHaveBeenCalledTimes(1);
    expect(a.equals(b)).toBe(true);
    expect(readdirSync(pasta)).toContain("abc-1.img");

    const outraVez = await fotos.fotoReduzida("abc-1", obter);
    expect(obter).toHaveBeenCalledTimes(1);
    expect(outraVez.equals(a)).toBe(true);
  });

  it("uma versão nova da fotografia é lida outra vez", async () => {
    const obter = vi.fn(grande);
    await fotos.fotoReduzida("abc-2", obter);
    expect(obter).toHaveBeenCalledTimes(1);
  });

  it("recusa chaves que sairiam da pasta", () => {
    expect(() => fotos.fotoReduzida("../fora", grande)).toThrow();
  });

  it("uma falha não fica guardada: o pedido seguinte tenta outra vez", async () => {
    const obter = vi
      .fn<() => Promise<Buffer>>()
      .mockRejectedValueOnce(new Error("Drive em baixo"))
      .mockImplementation(grande);
    await expect(fotos.fotoReduzida("abc-3", obter)).rejects.toThrow();
    await expect(fotos.fotoReduzida("abc-3", obter)).resolves.toBeInstanceOf(
      Buffer,
    );
  });
});
