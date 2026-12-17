import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";

const pedido = (caminho = "/o-clube", cookie?: string) =>
  new NextRequest(`https://exemplo.pt${caminho}`, {
    headers: cookie ? { cookie } : {},
  });

describe("site em breve (SITE_EM_BREVE)", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("sem a variável, o site é público", () => {
    const r = proxy(pedido());
    expect(r.headers.get("x-middleware-next")).toBe("1");
    expect(r.headers.get("x-robots-tag")).toBeNull();
  });

  it("com a variável, mostra a página Em breve e não deixa indexar", async () => {
    vi.stubEnv("SITE_EM_BREVE", "chave-secreta");
    const r = proxy(pedido());
    expect(r.status).toBe(503);
    expect(r.headers.get("x-robots-tag")).toMatch(/noindex/);
    expect(r.headers.get("www-authenticate")).toBeNull();
    const html = await r.text();
    expect(html).toContain("Em breve");
    expect(html).toContain("geral@clubenauticosantacruz.pt");
  });

  it("o link para espreitar guarda o cookie e tira a chave do endereço", () => {
    vi.stubEnv("SITE_EM_BREVE", "chave-secreta");
    const r = proxy(pedido("/noticias?espreitar=chave-secreta"));
    expect(r.status).toBe(307);
    expect(r.headers.get("location")).toBe("https://exemplo.pt/noticias");
    const cookie = r.cookies.get("cnsc-espreitar");
    expect(cookie?.value).toBe("chave-secreta");
    expect(cookie?.httpOnly).toBe(true);
  });

  it("com o cookie certo, vê o site; com outro, vê Em breve", () => {
    vi.stubEnv("SITE_EM_BREVE", "chave-secreta");
    const certo = proxy(pedido("/", "cnsc-espreitar=chave-secreta"));
    expect(certo.headers.get("x-middleware-next")).toBe("1");
    expect(certo.headers.get("x-robots-tag")).toMatch(/noindex/);
    expect(proxy(pedido("/", "cnsc-espreitar=outra")).status).toBe(503);
  });

  it("a chave errada no link não dá acesso", () => {
    vi.stubEnv("SITE_EM_BREVE", "chave-secreta");
    const r = proxy(pedido("/?espreitar=outra"));
    expect(r.status).toBe(503);
    expect(r.cookies.get("cnsc-espreitar")).toBeUndefined();
  });
});
