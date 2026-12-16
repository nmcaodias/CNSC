import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import sharp from "sharp";
import {
  conteudoAtivoNoPdf,
  prepararComprovativo,
  tipoPeloConteudo,
} from "@/lib/comprovativo";
import { armazemDeMemoria, usarArmazem } from "@/lib/armazem";
import {
  LIMITES,
  adesaoAnterior,
  avisoAnterior,
  diaNosAcores,
  esquecerSegredo,
  guardarAdesao,
  guardarAviso,
  segredoDoSite,
  varrer,
  verificarAvisosDoEmail,
  verificarTetoDoDia,
  verificarVisitante,
} from "@/lib/limites";
import { emitirToken, mesmaOrigem, verificarToken } from "@/lib/protecao";
import { adesaoSchema, errosPorCampo } from "@/lib/schemas";
import {
  emailConfirmacaoAdesao,
  emailConfirmacaoQuota,
} from "@/lib/confirmacoes";
import * as pedidos from "@/lib/pedidos";
import { clube } from "@/content/clube";

// Os pedidos chegam ao clube (folha e email) sem sair do teste.
vi.mock("@/lib/pedidos", async (original) => ({
  ...(await original<typeof import("@/lib/pedidos")>()),
  registarPedidoAdesao: vi.fn(async () => true),
  registarPagamentoQuota: vi.fn(async () => true),
}));

const { POST: postQuotas } = await import("@/app/api/quotas/route");
const { POST: postAdesao } = await import("@/app/api/adesao/route");

const pdf = (corpo = "") =>
  Buffer.from(`%PDF-1.7\n1 0 obj << /Type /Catalog ${corpo} >> endobj\n%%EOF`);

beforeEach(() => {
  usarArmazem(armazemDeMemoria());
  esquecerSegredo();
  vi.unstubAllEnvs();
});

afterEach(() => {
  vi.useRealTimers();
});

// ---------------------------------------------------------------------------

describe("comprovativo: tipo pelo conteúdo", () => {
  it.each([
    ["PDF", pdf(), "pdf"],
    [
      "PDF com lixo antes do cabeçalho",
      Buffer.concat([Buffer.alloc(300, 0x20), pdf()]),
      "pdf",
    ],
    ["JPG", Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0]), "jpg"],
    [
      "PNG",
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      "png",
    ],
    ["WEBP", Buffer.from("RIFF\0\0\0\0WEBPVP8 "), "webp"],
    [
      "HEIC do iPhone",
      Buffer.from("\0\0\0\x18ftypheic\0\0\0\0mif1heic", "latin1"),
      "heic",
    ],
    [
      "HEIF genérico",
      Buffer.from("\0\0\0\x18ftypmif1\0\0\0\0", "latin1"),
      "heic",
    ],
  ] as const)("reconhece %s", (_, bytes, tipo) => {
    expect(tipoPeloConteudo(bytes)).toBe(tipo);
  });

  it.each([
    ["um executável do Windows", Buffer.from("MZ\x90\0\x03\0\0\0", "latin1")],
    [
      "uma página HTML",
      Buffer.from("<!DOCTYPE html><script>alert(1)</script>"),
    ],
    ["um ZIP (ou .docx)", Buffer.from([0x50, 0x4b, 0x03, 0x04, 0, 0])],
    ["texto", Buffer.from("comprovativo de pagamento")],
    ["um vídeo MP4", Buffer.from("\0\0\0\x18ftypisom\0\0\0\0", "latin1")],
    [
      "%PDF- depois do primeiro KB",
      Buffer.concat([Buffer.alloc(2000, 0x20), pdf()]),
    ],
  ])("recusa %s, seja qual for o nome", (_, bytes) => {
    expect(tipoPeloConteudo(bytes)).toBe(null);
  });
});

describe("comprovativo: PDF com conteúdo ativo", () => {
  it.each([
    ["/JavaScript", "/OpenAction << /S /JavaScript /JS (app.alert(1)) >>"],
    ["/JS", "/AA << /O << /JS (x) >> >>"],
    ["/Launch", "/OpenAction << /S /Launch /F (cmd.exe) >>"],
    ["/EmbeddedFile", "/Names << /EmbeddedFiles 3 0 R >>"],
    ["nomes escritos com códigos", "/S /J#61vaScript"],
  ])("apanha %s", (_, corpo) => {
    expect(conteudoAtivoNoPdf(pdf(corpo))).not.toBe(null);
  });

  it("não confunde /JSON nem um PDF normal de banco", () => {
    expect(conteudoAtivoNoPdf(pdf("/Metadata /JSONData 2 0 R"))).toBe(null);
    expect(
      conteudoAtivoNoPdf(pdf("/Pages 2 0 R /OpenAction [3 0 R /Fit]")),
    ).toBe(null);
  });
});

describe("prepararComprovativo", () => {
  it("aceita um PDF limpo tal como veio", async () => {
    const r = await prepararComprovativo(pdf());
    expect(r).toMatchObject({ ok: true, tipo: "pdf", extensao: "pdf" });
    if (r.ok) expect(r.conteudo.equals(pdf())).toBe(true);
  });

  it("recusa um PDF com JavaScript", async () => {
    const r = await prepararComprovativo(pdf("/S /JavaScript /JS (x)"));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro).toMatch(/conteúdo ativo/);
  });

  it("redesenha uma fotografia como JPG e tira-lhe os metadados", async () => {
    const original = await sharp({
      create: { width: 40, height: 30, channels: 3, background: "#336699" },
    })
      .jpeg()
      .withExif({ IFD0: { Copyright: "localização e telemóvel" } })
      .toBuffer();
    expect((await sharp(original).metadata()).exif).toBeDefined();

    const r = await prepararComprovativo(original);
    expect(r).toMatchObject({ ok: true, tipo: "jpg", extensao: "jpg" });
    if (r.ok) {
      const meta = await sharp(r.conteudo).metadata();
      expect(meta.format).toBe("jpeg");
      expect(meta.exif).toBeUndefined();
      expect([meta.width, meta.height]).toEqual([40, 30]);
    }
  });

  it("converte PNG em JPG e reduz imagens enormes para 3000 px", async () => {
    const png = await sharp({
      create: { width: 4000, height: 1000, channels: 3, background: "#fff" },
    })
      .png()
      .toBuffer();
    const r = await prepararComprovativo(png);
    expect(r).toMatchObject({ ok: true, tipo: "png", extensao: "jpg" });
    if (r.ok) {
      const meta = await sharp(r.conteudo).metadata();
      expect([meta.format, meta.width, meta.height]).toEqual([
        "jpeg",
        3000,
        750,
      ]);
    }
  });

  it("recusa uma imagem com a assinatura certa mas que não abre", async () => {
    const falsa = Buffer.concat([
      Buffer.from([0xff, 0xd8, 0xff, 0xe0]),
      Buffer.from("isto não é uma fotografia".repeat(20)),
    ]);
    const r = await prepararComprovativo(falsa);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro).toMatch(/abrir esta imagem/);
  });

  it("deixa passar HEIC sem o abrir", async () => {
    const heic = Buffer.from("\0\0\0\x18ftypheic\0\0\0\0mif1heic", "latin1");
    const r = await prepararComprovativo(heic);
    expect(r).toMatchObject({ ok: true, tipo: "heic", extensao: "heic" });
  });

  it("recusa ficheiros vazios, grandes demais e de outros tipos", async () => {
    expect((await prepararComprovativo(Buffer.alloc(0))).ok).toBe(false);
    expect(
      (
        await prepararComprovativo(
          Buffer.concat([pdf(), Buffer.alloc(3 * 1024 * 1024)]),
        )
      ).ok,
    ).toBe(false);
    const exe = await prepararComprovativo(Buffer.from("MZ\x90\0", "latin1"));
    expect(exe.ok).toBe(false);
    if (!exe.ok) expect(exe.erro).toMatch(/PDF ou uma fotografia/);
  });
});

// ---------------------------------------------------------------------------

describe("limites", () => {
  const agora = new Date("2026-12-16T12:00:00Z");

  it("5 pedidos do mesmo IP em 10 minutos, por formulário", async () => {
    for (let i = 0; i < 5; i++) {
      expect((await verificarVisitante("1.2.3.4", "quotas", agora)).ok).toBe(
        true,
      );
    }
    const sexto = await verificarVisitante("1.2.3.4", "quotas", agora);
    expect(sexto.ok).toBe(false);
    if (!sexto.ok) expect(sexto.mensagem).toMatch(/Espere uns minutos/);
    // Outro formulário e outro IP contam à parte.
    expect((await verificarVisitante("1.2.3.4", "adesao", agora)).ok).toBe(
      true,
    );
    expect((await verificarVisitante("5.6.7.8", "quotas", agora)).ok).toBe(
      true,
    );
    // Passados 10 minutos, volta a poder.
    const depois = new Date(agora.getTime() + 600_000);
    expect((await verificarVisitante("1.2.3.4", "quotas", depois)).ok).toBe(
      true,
    );
  });

  it(`${LIMITES.porIpPorDia} pedidos do mesmo IP por dia`, async () => {
    let aceites = 0;
    for (let i = 0; i < 40; i++) {
      // Um pedido a cada 10 minutos, para não bater no limite curto.
      const t = new Date(agora.getTime() + i * 600_000 - 6 * 3_600_000);
      if ((await verificarVisitante("9.9.9.9", "adesao", t)).ok) aceites++;
    }
    expect(aceites).toBe(LIMITES.porIpPorDia);
  });

  it("não deixa passar mais do que o limite com pedidos ao mesmo tempo", async () => {
    const vereditos = await Promise.all(
      Array.from({ length: 12 }, () =>
        verificarVisitante("7.7.7.7", "quotas", agora),
      ),
    );
    expect(vereditos.filter((v) => v.ok).length).toBe(LIMITES.porIpEm10Minutos);
  });

  it("3 avisos de quota por email por dia, sem contar maiúsculas", async () => {
    for (const email of ["a@b.pt", "A@B.pt", " a@b.pt "]) {
      expect((await verificarAvisosDoEmail(email, agora)).ok).toBe(true);
    }
    expect((await verificarAvisosDoEmail("a@b.pt", agora)).ok).toBe(false);
    expect((await verificarAvisosDoEmail("outro@b.pt", agora)).ok).toBe(true);
  });

  it(`teto de ${LIMITES.registosPorDia} pedidos registados por dia`, async () => {
    for (let i = 0; i < LIMITES.registosPorDia; i++) {
      await verificarTetoDoDia(agora);
    }
    const r = await verificarTetoDoDia(agora);
    expect(r.ok).toBe(false);
    const amanha = new Date(agora.getTime() + 86_400_000);
    expect((await verificarTetoDoDia(amanha)).ok).toBe(true);
  });

  it("lembra-se de uma adesão durante 30 dias", async () => {
    const t = agora.getTime();
    await guardarAdesao("Maria@Exemplo.pt", "AD-1", t);
    expect(
      await adesaoAnterior("maria@exemplo.pt", t + 29 * 86_400_000),
    ).toMatchObject({ referencia: "AD-1" });
    expect(await adesaoAnterior("maria@exemplo.pt", t + 31 * 86_400_000)).toBe(
      null,
    );
  });

  it("um aviso repetido é o mesmo email, os mesmos anos e o mesmo dia", async () => {
    await guardarAviso("m@e.pt", [2025, 2026], "QT-1", agora);
    expect(await avisoAnterior("m@e.pt", [2025, 2026], agora)).toBe("QT-1");
    expect(await avisoAnterior("m@e.pt", [2026], agora)).toBe(null);
    const amanha = new Date(agora.getTime() + 86_400_000);
    expect(await avisoAnterior("m@e.pt", [2025, 2026], amanha)).toBe(null);
  });

  it("não guarda IPs nem emails, só impressões digitais", async () => {
    const a = armazemDeMemoria();
    usarArmazem(a);
    await verificarVisitante("1.2.3.4", "quotas", agora);
    await guardarAdesao("maria@exemplo.pt", "AD-1", agora.getTime());
    const chaves = (await a.listar()).join(" ");
    expect(chaves).not.toMatch(/1\.2\.3\.4|maria|exemplo/);
  });

  it("apaga os dias antigos e as adesões com mais de 30 dias", async () => {
    const a = armazemDeMemoria();
    usarArmazem(a);
    const dia = (dias: number) =>
      diaNosAcores(new Date(agora.getTime() - dias * 86_400_000));
    for (const d of [0, 1, 2, 10]) {
      await a.escreverSe(`${dia(d)}/ip/quotas/x`, { n: 1 }, null);
    }
    await a.escreverSe(
      "adesao/velha",
      { referencia: "AD-0", em: agora.getTime() - 40 * 86_400_000 },
      null,
    );
    await a.escreverSe(
      "adesao/nova",
      { referencia: "AD-1", em: agora.getTime() },
      null,
    );
    await a.escreverSe("segredo", "abc", null);

    expect(await varrer(agora)).toBe(3);
    expect((await a.listar()).sort()).toEqual(
      [
        `${dia(0)}/ip/quotas/x`,
        `${dia(1)}/ip/quotas/x`,
        "adesao/nova",
        "segredo",
      ].sort(),
    );
  });

  it("cria o segredo uma vez e partilha-o; FORMULARIOS_SEGREDO manda", async () => {
    const a = armazemDeMemoria();
    usarArmazem(a);
    const s1 = await segredoDoSite();
    esquecerSegredo(); // outra cópia da função, com a memória vazia
    expect((await segredoDoSite()).equals(s1)).toBe(true);
    expect(s1.length).toBe(32);

    esquecerSegredo();
    vi.stubEnv("FORMULARIOS_SEGREDO", "um segredo comprido");
    expect((await segredoDoSite()).toString()).toBe("um segredo comprido");
  });

  it("se o armazém falhar, o pedido passa", async () => {
    usarArmazem({
      ler: async () => {
        throw new Error("Blobs em baixo");
      },
      escreverSe: async () => false,
      listar: async () => [],
      apagar: async () => {},
    });
    vi.stubEnv("FORMULARIOS_SEGREDO", "x");
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await verificarVisitante("1.1.1.1", "quotas", agora)).ok).toBe(
      true,
    );
    expect((await verificarTetoDoDia(agora)).ok).toBe(true);
  });
});

// ---------------------------------------------------------------------------

describe("token com a hora", () => {
  const t0 = 1_800_000_000_000;

  it("só aceita entre 3 segundos e 24 horas depois de abrir", async () => {
    const token = await emitirToken("quotas", t0);
    expect(await verificarToken(token, "quotas", t0 + 1_000)).toBe("cedo");
    expect(await verificarToken(token, "quotas", t0 + 5_000)).toBe("ok");
    expect(await verificarToken(token, "quotas", t0 + 25 * 3_600_000)).toBe(
      "expirado",
    );
  });

  it("recusa tokens mexidos, de outro formulário ou que não são tokens", async () => {
    const token = await emitirToken("quotas", t0);
    const [f, , assinatura] = token.split(".");
    expect(
      await verificarToken(`${f}.${t0 - 60_000}.${assinatura}`, "quotas", t0),
    ).toBe("invalido");
    expect(await verificarToken(token, "adesao", t0 + 5_000)).toBe("invalido");
    for (const lixo of ["", "a.b.c", null, 42, "quotas.123"]) {
      expect(await verificarToken(lixo, "quotas", t0)).toBe("invalido");
    }
  });
});

describe("origem", () => {
  const pedido = (
    origin: string | null,
    url = "https://clubenauticosantacruz.pt/api/quotas",
  ) =>
    new Request(url, {
      method: "POST",
      headers: origin ? { origin } : {},
    });

  it("aceita o próprio site e recusa os outros", () => {
    expect(mesmaOrigem(pedido("https://clubenauticosantacruz.pt"))).toBe(true);
    vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(mesmaOrigem(pedido("https://outro-site.com"))).toBe(false);
    expect(mesmaOrigem(pedido(null))).toBe(false);
    expect(mesmaOrigem(pedido("isto não é um endereço"))).toBe(false);
  });

  it("aceita o site com e sem www", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://clubenauticosantacruz.pt");
    expect(
      mesmaOrigem(
        pedido(
          "https://www.clubenauticosantacruz.pt",
          "https://x.netlify.app/api",
        ),
      ),
    ).toBe(true);
  });
});

describe("sem endereços de sites", () => {
  const valido = {
    nome: "Maria da Silva",
    dataNascimento: "1990-05-12",
    email: "maria@exemplo.pt",
    telefone: "912345678",
    nif: "",
    morada: "Rua de Baixo, 1",
    codigoPostal: "9930-309",
    localidade: "Lajes do Pico",
    categoria: "socio",
    modalidades: [],
    rgpd: true,
    estatutos: true,
  };

  it.each([
    "Veja https://spam.example",
    "www.casino.com",
    '<a href="x">aqui</a>',
    "[url=x]y[/url]",
  ])("recusa «%s» na mensagem", (mensagem) => {
    const r = adesaoSchema.safeParse({ ...valido, mensagem });
    expect(r.success).toBe(false);
    if (!r.success)
      expect(errosPorCampo(r.error).mensagem).toMatch(/endereços/);
  });

  it("aceita texto normal, mesmo com pontos e barras", () => {
    const r = adesaoSchema.safeParse({
      ...valido,
      mensagem: "Remei no bote 2/3 anos. Sei o básico: vela, remo, etc.",
    });
    expect(r.success).toBe(true);
  });
});

// ---------------------------------------------------------------------------

describe("rota /api/quotas, de ponta a ponta", () => {
  const formulario = (extra: Record<string, string | Blob> = {}) => {
    const f = new FormData();
    const base: Record<string, string> = {
      nome: "Maria da Silva",
      email: "maria@exemplo.pt",
      anos: String(new Date().getFullYear()),
      dataPagamento: "2026-01-15",
      rgpd: "on",
    };
    for (const [k, v] of Object.entries({ ...base, ...extra })) f.append(k, v);
    return f;
  };
  const enviar = (
    f: FormData,
    ip: string,
    origin: string | null = "http://localhost",
  ) =>
    postQuotas(
      new Request("http://localhost/api/quotas", {
        method: "POST",
        headers: { "x-forwarded-for": ip, ...(origin ? { origin } : {}) },
        body: f,
      }),
    );
  const tokenComTempo = () => emitirToken("quotas", Date.now() - 5_000);

  it("recusa envios de fora do site", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const r = await enviar(formulario(), "10.0.0.1", null);
    expect(r.status).toBe(403);
  });

  it("pede outro token quando falta ou foi rápido demais", async () => {
    const sem = await enviar(formulario(), "10.0.0.2");
    expect(sem.status).toBe(400);
    expect(await sem.json()).toMatchObject({ novoToken: true });

    const rapido = await enviar(
      formulario({ token: await emitirToken("quotas") }),
      "10.0.0.2",
    );
    expect(await rapido.json()).toMatchObject({
      novoToken: true,
      mensagem: expect.stringMatching(/muito rápido/),
    });
  });

  it("recusa um executável com nome de PDF", async () => {
    const exe = new File(
      [Buffer.from("MZ\x90\0\x03", "latin1")],
      "comprovativo.pdf",
      {
        type: "application/pdf",
      },
    );
    const r = await enviar(
      formulario({ token: await tokenComTempo(), comprovativo: exe }),
      "10.0.0.3",
    );
    expect(r.status).toBe(422);
    expect((await r.json()).erros.comprovativo).toMatch(
      /PDF ou uma fotografia/,
    );
  });

  it("aceita um aviso, devolve o mesmo se for repetido, e corta ao 6.º pedido", async () => {
    const ip = "10.0.0.4";
    const primeiro = await (
      await enviar(formulario({ token: await tokenComTempo() }), ip)
    ).json();
    expect(primeiro).toMatchObject({ ok: true, entregue: true });

    const repetido = await (
      await enviar(formulario({ token: await tokenComTempo() }), ip)
    ).json();
    expect(repetido).toMatchObject({
      ok: true,
      repetido: true,
      referencia: primeiro.referencia,
    });

    for (let i = 0; i < 3; i++) {
      await enviar(formulario({ token: await tokenComTempo() }), ip);
    }
    const sexto = await enviar(
      formulario({ token: await tokenComTempo() }),
      ip,
    );
    expect(sexto.status).toBe(429);
  });
});

describe("rota /api/adesao, de ponta a ponta", () => {
  const corpo = {
    nome: "João Goulart",
    dataNascimento: "1980-01-01",
    email: "joao@exemplo.pt",
    telefone: "912345678",
    nif: "",
    morada: "Rua de Cima, 2",
    codigoPostal: "9930-309",
    localidade: "Santa Cruz das Ribeiras",
    categoria: "socio",
    modalidades: [],
    rgpd: true,
    estatutos: true,
    sitio: "",
  };
  const enviar = async (extra: Record<string, unknown> = {}) =>
    postAdesao(
      new Request("http://localhost/api/adesao", {
        method: "POST",
        headers: {
          origin: "http://localhost",
          "content-type": "application/json",
          "x-forwarded-for": "10.1.0.1",
        },
        body: JSON.stringify({
          ...corpo,
          token: await emitirToken("adesao", Date.now() - 5_000),
          ...extra,
        }),
      }),
    );

  it("um segundo pedido com o mesmo email devolve o primeiro", async () => {
    const primeiro = await (await enviar()).json();
    expect(primeiro).toMatchObject({ ok: true, entregue: true });
    const segundo = await (
      await enviar({ email: "JOAO@exemplo.pt", nome: "João G." })
    ).json();
    expect(segundo).toMatchObject({
      ok: true,
      repetido: true,
      referencia: primeiro.referencia,
    });
  });

  it("recusa links na mensagem e o campo-armadilha preenchido", async () => {
    const link = await enviar({ mensagem: "visite https://spam.example" });
    expect(link.status).toBe(422);
    const armadilha = await enviar({ sitio: "http://spam" });
    expect(armadilha.status).toBe(400);
  });
});

// ---------------------------------------------------------------------------

describe("email de confirmação", () => {
  it("o da adesão diz o que falta fazer, com o IBAN e a referência", () => {
    const { assunto, texto } = emailConfirmacaoAdesao(
      {
        nome: "Maria da Silva",
        dataNascimento: "1990-05-12",
        email: "maria@exemplo.pt",
        telefone: "912345678",
        nif: "",
        morada: "Rua de Baixo, 1",
        codigoPostal: "9930-309",
        localidade: "Lajes do Pico",
        categoria: "socio",
        modalidades: [],
        rgpd: true,
        estatutos: true,
      },
      "AD-261216-ABCD",
      1000,
    );
    expect(assunto).toBe("Recebemos o seu pedido de adesão (AD-261216-ABCD)");
    expect(texto).toMatch(/^Olá Maria,/);
    expect(texto).toContain(clube.identificacao.iban);
    expect(texto).toMatch(/Descritivo: AD-261216-ABCD/);
    expect(texto).toMatch(/10,00\s€/);
    expect(texto).toMatch(/A Direção confere o pagamento/);
  });

  it("o da quota diz os anos, o valor e que ainda não é o recibo", () => {
    const { texto } = emailConfirmacaoQuota(
      {
        nome: "João Goulart",
        email: "joao@exemplo.pt",
        anos: [2025, 2026],
        dataPagamento: "2026-12-10",
        rgpd: true,
      },
      "QT-1",
      2000,
      false,
    );
    expect(texto).toMatch(/as quotas de 2025 e 2026, 20,00\s€/);
    expect(texto).toContain("ainda não é o recibo");
    expect(texto).toMatch(/Não juntou o comprovativo/);
  });

  it("vai para quem preencheu, só quando o pedido chegou e nunca repetido", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_teste");
    vi.stubEnv("EMAIL_REMETENTE", "Site <site@clubenauticosantacruz.pt>");
    const enviados: { to: string[]; subject: string; reply_to?: string }[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_url: string, init?: RequestInit) => {
        enviados.push(JSON.parse(String(init?.body)));
        return new Response("{}", { status: 200 });
      }),
    );
    const enviar = async (email: string) =>
      (
        await postAdesao(
          new Request("http://localhost/api/adesao", {
            method: "POST",
            headers: {
              origin: "http://localhost",
              "content-type": "application/json",
              "x-forwarded-for": "10.2.0.1",
            },
            body: JSON.stringify({
              nome: "Rita Costa",
              dataNascimento: "1995-03-03",
              email,
              telefone: "912345678",
              morada: "Rua do Porto, 3",
              codigoPostal: "9930-309",
              localidade: "Santa Cruz das Ribeiras",
              categoria: "socio",
              modalidades: [],
              rgpd: true,
              estatutos: true,
              token: await emitirToken("adesao", Date.now() - 5_000),
            }),
          }),
        )
      ).json();

    const primeiro = await enviar("rita@exemplo.pt");
    expect(primeiro).toMatchObject({ ok: true, confirmacao: true });
    expect(enviados).toHaveLength(1);
    expect(enviados[0].to).toEqual(["rita@exemplo.pt"]);
    expect(enviados[0].subject).toContain(primeiro.referencia);
    expect(enviados[0].reply_to).toBe(clube.contactos.email);

    // Repetido: não manda outro.
    expect(await enviar("rita@exemplo.pt")).toMatchObject({ repetido: true });
    expect(enviados).toHaveLength(1);

    // O pedido não chegou ao clube: não se diz "recebemos".
    vi.mocked(pedidos.registarPedidoAdesao).mockResolvedValueOnce(false);
    expect(await enviar("outra@exemplo.pt")).toMatchObject({
      entregue: false,
      confirmacao: false,
    });
    expect(enviados).toHaveLength(1);

    vi.unstubAllGlobals();
  });
});
