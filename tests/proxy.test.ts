import { afterEach, describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";

const pedido = (autorizacao?: string) =>
  new NextRequest("https://exemplo.pt/o-clube", {
    headers: autorizacao ? { authorization: autorizacao } : {},
  });
const basic = (u: string, p: string) =>
  `Basic ${Buffer.from(`${u}:${p}`).toString("base64")}`;

describe("site privado (SENHA_DO_SITE)", () => {
  afterEach(() => {
    delete process.env.SENHA_DO_SITE;
  });

  it("sem a variável, o site é público", () => {
    const r = proxy(pedido());
    expect(r.status).toBe(200);
    expect(r.headers.get("x-middleware-next")).toBe("1");
  });

  it("com a variável, pede palavra-passe e não deixa indexar", () => {
    process.env.SENHA_DO_SITE = "teste:123";
    const r = proxy(pedido());
    expect(r.status).toBe(401);
    expect(r.headers.get("www-authenticate")).toMatch(/^Basic /);
    expect(r.headers.get("x-robots-tag")).toMatch(/noindex/);
  });

  it("recusa a palavra-passe errada", () => {
    process.env.SENHA_DO_SITE = "teste:123";
    expect(proxy(pedido(basic("clube", "outra"))).status).toBe(401);
    expect(proxy(pedido(basic("outro", "teste:123"))).status).toBe(401);
    expect(proxy(pedido("Basic %%%")).status).toBe(401);
  });

  it("deixa passar com o utilizador e a palavra-passe certos", () => {
    process.env.SENHA_DO_SITE = "teste:123";
    const r = proxy(pedido(basic("clube", "teste:123")));
    expect(r.headers.get("x-middleware-next")).toBe("1");
    expect(r.headers.get("x-robots-tag")).toMatch(/noindex/);
  });
});
