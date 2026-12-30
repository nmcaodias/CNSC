import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createVerify, generateKeyPairSync } from "node:crypto";
import {
  adesaoSchema,
  anosDeQuota,
  eMenor,
  errosPorCampo,
  pagamentoQuotaSchema,
} from "@/lib/schemas";
import {
  assinarPedidoDeToken,
  chavePem,
  esquecerToken,
} from "@/lib/google-conta-servico";
import {
  COLUNAS_ADESOES,
  COLUNAS_PAGAMENTOS,
  SEPARADOR_PAGAMENTOS,
  acrescentarLinha,
  agoraNosAcores,
} from "@/lib/folha-socios";
import { linhaAdesao, linhaPagamento, valorQuotas } from "@/lib/pedidos";

const { privateKey, publicKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  privateKeyEncoding: { type: "pkcs8", format: "pem" },
  publicKeyEncoding: { type: "spki", format: "pem" },
});
/** A chave como vem do ficheiro JSON da Google: numa linha, com \n. */
const chaveNumaLinha = privateKey.replace(/\n/g, "\\n");

const ano = new Date().getFullYear();

const aviso = {
  nome: "Maria da Silva",
  email: "Maria@Exemplo.pt",
  telefone: "",
  nif: "",
  numeroSocio: "",
  anos: [String(ano)],
  dataPagamento: "2026-01-15",
  mensagem: "",
  rgpd: true,
};

describe("aviso de quota paga", () => {
  it("aceita um aviso mínimo e converte os anos em números", () => {
    const r = pagamentoQuotaSchema.safeParse(aviso);
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.anos).toEqual([ano]);
      expect(r.data.email).toBe("maria@exemplo.pt");
    }
  });

  it("junta anos repetidos e ordena-os", () => {
    const r = pagamentoQuotaSchema.safeParse({
      ...aviso,
      anos: [String(ano), String(ano - 1), String(ano)],
    });
    expect(r.success && r.data.anos).toEqual([ano - 1, ano]);
  });

  it("recusa anos fora da lista e avisos sem anos", () => {
    for (const anos of [[], ["1999"], [String(ano + 5)]]) {
      const r = pagamentoQuotaSchema.safeParse({ ...aviso, anos });
      expect(r.success).toBe(false);
      if (!r.success) expect(errosPorCampo(r.error).anos).toMatch(/ano/);
    }
  });

  it("recusa transferências no futuro e falta de consentimento", () => {
    const r = pagamentoQuotaSchema.safeParse({
      ...aviso,
      dataPagamento: "2999-01-01",
      rgpd: false,
    });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(Object.keys(errosPorCampo(r.error))).toEqual(
        expect.arrayContaining(["dataPagamento", "rgpd"]),
      );
    }
  });

  it("mostra os quatro anos anteriores, o corrente e o seguinte", () => {
    expect(anosDeQuota(new Date("2026-12-16"))).toEqual([
      2022, 2023, 2024, 2025, 2026, 2027,
    ]);
  });
});

describe("pedido de adesão de menores", () => {
  const pedido = {
    nome: "Maria da Silva",
    dataNascimento: "1990-05-12",
    email: "maria@exemplo.pt",
    telefone: "912 345 678",
    morada: "Rua de Baixo, 1",
    codigoPostal: "9930-309",
    localidade: "Lajes do Pico",
    categoria: "socio",
    responsavel: "",
    rgpd: true,
    estatutos: true,
  };
  const erros = (mudanca: object) => {
    const r = adesaoSchema.safeParse({ ...pedido, ...mudanca });
    return r.success ? [] : r.error.issues.map((i) => i.path[0]);
  };
  const nascidoHa = (anos: number) =>
    `${new Date().getFullYear() - anos}-01-01`;

  it("faz 18 anos no próprio dia", () => {
    const hoje = new Date("2026-12-30T12:00:00Z");
    expect(eMenor("2008-12-30", hoje)).toBe(false);
    expect(eMenor("2008-12-31", hoje)).toBe(true);
  });

  it("um menor precisa do encarregado de educação, um adulto não", () => {
    expect(erros({})).toEqual([]);
    expect(erros({ dataNascimento: nascidoHa(10) })).toEqual(["responsavel"]);
    expect(
      erros({ dataNascimento: nascidoHa(10), responsavel: "Ana da Silva" }),
    ).toEqual([]);
  });

  it("mostra a falta do encarregado junto com os outros erros", () => {
    expect(
      erros({ dataNascimento: nascidoHa(10), localidade: "" }).sort(),
    ).toEqual(["localidade", "responsavel"]);
  });

  it("recusa anos de nascimento e telefones impossíveis", () => {
    expect(erros({ dataNascimento: "1800-01-01" })).toEqual(["dataNascimento"]);
    expect(erros({ telefone: "(((((())))))" })).toEqual(["telefone"]);
  });
});

describe("linhas da folha dos sócios", () => {
  it("o pedido de adesão segue as colunas da folha «Importação Website»", () => {
    const linha = linhaAdesao(
      {
        referencia: "AD-261216-ABCD",
        nome: "Maria da Silva",
        dataNascimento: "1990-05-12",
        email: "maria@exemplo.pt",
        telefone: "+351 912 345 678",
        nif: "012345678",
        morada: "Rua de Baixo, 1",
        codigoPostal: "9930-309",
        localidade: "Lajes do Pico",
        categoria: "socio",
        modalidades: ["Vela", "Remo"],
        responsavel: "",
        mensagem: '=HYPERLINK("x")',
        rgpd: true,
        estatutos: true,
      },
      "16/12/2026 14:05",
    );
    expect(linha).toHaveLength(COLUNAS_ADESOES.length);
    const porColuna = Object.fromEntries(
      COLUNAS_ADESOES.map((c, i) => [c, linha[i]]),
    );
    expect(porColuna["ID Website"]).toBe("AD-261216-ABCD");
    expect(porColuna["NIF"]).toBe("012345678");
    expect(porColuna["Data Registo"]).toBe("16/12/2026 14:05");
    expect(porColuna["Categoria"]).toBe("Sócio");
    expect(porColuna["Modalidades"]).toBe("Vela, Remo");
    expect(porColuna["Estado"]).toBe("Por validar");
  });

  it("o aviso de quota diz os anos, o valor e se há comprovativo", () => {
    const linha = linhaPagamento(
      {
        referencia: "QT-261216-ABCD",
        nome: "Maria da Silva",
        email: "maria@exemplo.pt",
        anos: [2025, 2026],
        dataPagamento: "2026-12-10",
        rgpd: true,
        comprovativo: "comprovativo-QT-261216-ABCD.pdf",
      },
      "16/12/2026 14:05",
    );
    expect(linha).toHaveLength(COLUNAS_PAGAMENTOS.length);
    const porColuna = Object.fromEntries(
      COLUNAS_PAGAMENTOS.map((c, i) => [c, linha[i]]),
    );
    expect(porColuna["Anos"]).toBe("2025, 2026");
    expect(porColuna["Valor (€)"]).toBe("20,00");
    expect(porColuna["Comprovativo"]).toMatch(/^Sim/);
    expect(porColuna["Telefone"]).toBe("");
  });

  it("o valor é a quota vezes o número de anos", () => {
    expect(valorQuotas([2025, 2026, 2027])).toBe(3000);
  });

  it("a data de registo está na hora dos Açores", () => {
    // 12:00 em Lisboa (UTC no inverno) são 11:00 nos Açores.
    expect(agoraNosAcores(new Date("2026-12-16T12:00:00Z"))).toBe(
      "16/12/2026 11:00",
    );
  });
});

describe("conta de serviço da Google", () => {
  it("assina o pedido de token com a chave do ficheiro JSON", () => {
    expect(chavePem(chaveNumaLinha)).toBe(privateKey);

    const jwt = assinarPedidoDeToken({
      email: "site@projeto.iam.gserviceaccount.com",
      chave: chaveNumaLinha,
      ambito: "https://www.googleapis.com/auth/spreadsheets",
      agora: 1_800_000_000,
    });
    const [cabecalho, corpo, assinatura] = jwt.split(".");
    expect(JSON.parse(Buffer.from(cabecalho, "base64url").toString())).toEqual({
      alg: "RS256",
      typ: "JWT",
    });
    expect(JSON.parse(Buffer.from(corpo, "base64url").toString())).toEqual({
      iss: "site@projeto.iam.gserviceaccount.com",
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      iat: 1_800_000_000,
      exp: 1_800_003_600,
    });
    const valida = createVerify("RSA-SHA256")
      .update(`${cabecalho}.${corpo}`)
      .verify(publicKey, Buffer.from(assinatura, "base64url"));
    expect(valida).toBe(true);
  });
});

describe("acrescentarLinha", () => {
  const pedidos: { url: string; corpo: unknown }[] = [];
  let respostasDoAppend: number[];

  beforeEach(() => {
    pedidos.length = 0;
    respostasDoAppend = [200];
    esquecerToken();
    vi.stubEnv("FOLHA_SOCIOS_ID", "folha123");
    vi.stubEnv("GOOGLE_CONTA_SERVICO_EMAIL", "site@p.iam.gserviceaccount.com");
    vi.stubEnv("GOOGLE_CONTA_SERVICO_CHAVE", chaveNumaLinha);
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string, init?: RequestInit) => {
        const corpo =
          typeof init?.body === "string" && init.body.startsWith("{")
            ? JSON.parse(init.body)
            : String(init?.body);
        pedidos.push({ url, corpo });
        if (url.includes("oauth2")) {
          return Response.json({ access_token: "tok", expires_in: 3600 });
        }
        if (url.includes(":append")) {
          const estado = respostasDoAppend.shift() ?? 200;
          return new Response("{}", { status: estado });
        }
        return new Response("{}", { status: 200 });
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("acrescenta a linha como texto, sem a interpretar", async () => {
    const ok = await acrescentarLinha(
      SEPARADOR_PAGAMENTOS,
      COLUNAS_PAGAMENTOS,
      ["QT-1", "=1+1"],
    );
    expect(ok).toBe(true);
    const append = pedidos.find((p) => p.url.includes(":append"))!;
    expect(append.url).toContain("/folha123/values/");
    expect(append.url).toContain(encodeURIComponent("'Pagamentos Website'!A1"));
    expect(append.url).toContain("valueInputOption=RAW");
    expect(append.corpo).toEqual({ values: [["QT-1", "=1+1"]] });
  });

  it("cria o separador com o cabeçalho quando não existe", async () => {
    respostasDoAppend = [400, 200];
    const ok = await acrescentarLinha(
      SEPARADOR_PAGAMENTOS,
      ["A", "B"],
      ["1", "2"],
    );
    expect(ok).toBe(true);
    const criar = pedidos.find((p) => p.url.endsWith(":batchUpdate"))!;
    expect(criar.corpo).toEqual({
      requests: [{ addSheet: { properties: { title: "Pagamentos Website" } } }],
    });
    const appends = pedidos.filter((p) => p.url.includes(":append"));
    expect(appends.at(-1)!.corpo).toEqual({
      values: [
        ["A", "B"],
        ["1", "2"],
      ],
    });
  });

  it("devolve false, sem lançar, quando a Google recusa", async () => {
    respostasDoAppend = [403];
    expect(await acrescentarLinha(SEPARADOR_PAGAMENTOS, [], ["x"])).toBe(false);
  });

  it("não faz nada sem a folha configurada", async () => {
    vi.stubEnv("FOLHA_SOCIOS_ID", "");
    expect(await acrescentarLinha(SEPARADOR_PAGAMENTOS, [], ["x"])).toBe(false);
    expect(pedidos).toHaveLength(0);
  });
});
