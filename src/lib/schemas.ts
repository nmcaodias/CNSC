import { z } from "zod";
import { categorias } from "@/content/quotas";

const idsCategoria = categorias.map((c) => c.id) as [string, ...string[]];

/** NIF português: 9 dígitos com dígito de controlo módulo 11. */
function nifValido(nif: string): boolean {
  if (!/^\d{9}$/.test(nif)) return false;
  const soma = nif
    .slice(0, 8)
    .split("")
    .reduce((acc, d, i) => acc + Number(d) * (9 - i), 0);
  const resto = soma % 11;
  const controlo = resto < 2 ? 0 : 11 - resto;
  return controlo === Number(nif[8]);
}

/** z.string() com mensagem em português quando o campo falta ou não é texto. */
const texto = (falta: string) => z.string({ error: falta });

/**
 * Endereços de sites: num pedido de adesão ou num aviso de quota não fazem
 * falta, e no spam aparecem quase sempre.
 */
export const TEM_LIGACAO = /(https?:\/\/|www\.|<\s*a\b|\[url)/i;
const SEM_LIGACOES = "Sem endereços de sites, por favor.";
const semLigacoes = (v: string | undefined) => !v || !TEM_LIGACAO.test(v);

const telefone = texto("Indique o telefone.")
  .trim()
  .min(9, "Indique um número de telefone válido.")
  .max(20, "Número de telefone demasiado longo.")
  .regex(
    /^[+\d\s()-]+$/,
    "O telefone só pode conter dígitos, espaços, +, - e ().",
  )
  .refine(
    (v) => v.replace(/\D/g, "").length >= 9,
    "Indique um número de telefone válido.",
  );

/** Quem ainda não fez 18 anos na data indicada (nascimento em AAAA-MM-DD). */
export function eMenor(nascimento: string, hoje = new Date()): boolean {
  const limite = new Date(hoje);
  limite.setFullYear(limite.getFullYear() - 18);
  return nascimento > limite.toISOString().slice(0, 10);
}

const camposDaAdesao = z.object({
  nome: texto("Indique o nome completo.")
    .trim()
    .min(3, "Indique o nome completo.")
    .max(120, "Nome demasiado longo.")
    .refine(semLigacoes, SEM_LIGACOES),
  dataNascimento: texto("Indique a data de nascimento.")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Indique a data de nascimento.")
    .refine((v) => {
      const d = new Date(`${v}T12:00:00Z`);
      return !Number.isNaN(d.getTime()) && d < new Date();
    }, "A data de nascimento tem de ser no passado.")
    .refine((v) => v >= "1900-01-01", "Confirme o ano de nascimento."),
  email: texto("Indique um email válido.")
    .trim()
    .toLowerCase()
    .pipe(z.email("Indique um email válido.")),
  telefone,
  nif: z
    .string()
    .trim()
    .transform((v) => v.replace(/\s/g, ""))
    .refine((v) => v === "" || nifValido(v), "O NIF indicado não é válido.")
    .optional()
    .or(z.literal("")),
  morada: texto("Indique a morada.")
    .trim()
    .min(5, "Indique a morada.")
    .max(200)
    .refine(semLigacoes, SEM_LIGACOES),
  codigoPostal: texto("Indique o código postal.")
    .trim()
    .regex(/^\d{4}-\d{3}$/, "Código postal no formato 0000-000."),
  localidade: texto("Indique a localidade.")
    .trim()
    .min(2, "Indique a localidade.")
    .max(100)
    .refine(semLigacoes, SEM_LIGACOES),
  categoria: z.enum(idsCategoria, "Escolha uma categoria de sócio."),
  modalidades: z.array(z.string().max(60)).max(10).default([]),
  mensagem: z
    .string()
    .trim()
    .max(1000)
    .refine(semLigacoes, SEM_LIGACOES)
    .optional()
    .or(z.literal("")),
  /** Autorização do encarregado de educação, para menores. */
  responsavel: z
    .string()
    .trim()
    .max(120)
    .refine(semLigacoes, SEM_LIGACOES)
    .optional()
    .or(z.literal("")),
  rgpd: z
    .boolean({ error: "É necessário aceitar o tratamento dos dados pessoais." })
    .refine((v) => v, "É necessário aceitar o tratamento dos dados pessoais."),
  estatutos: z
    .boolean({ error: "É necessário declarar que aceita os estatutos." })
    .refine((v) => v, "É necessário declarar que aceita os estatutos."),
});

export const adesaoSchema = camposDaAdesao.refine(
  (d) => !eMenor(d.dataNascimento) || (d.responsavel ?? "").length >= 3,
  {
    path: ["responsavel"],
    error: "Os menores de 18 anos precisam do nome do encarregado de educação.",
    // Aparece junto com os outros erros, assim que houver data de nascimento.
    when: ({ value }) =>
      typeof (value as { dataNascimento?: unknown })?.dataNascimento ===
      "string",
  },
);

export type AdesaoInput = z.infer<typeof adesaoSchema>;

/**
 * Os anos que se podem indicar no aviso de quota paga: os quatro anteriores
 * (para pôr quotas em atraso em dia), o corrente e o seguinte (quem paga em
 * dezembro já costuma pagar o ano que vem).
 */
export function anosDeQuota(agora = new Date()): number[] {
  const ano = agora.getFullYear();
  return Array.from({ length: 6 }, (_, i) => ano - 4 + i);
}

/** Aviso de quota paga por transferência. */
export const pagamentoQuotaSchema = z.object({
  nome: texto("Indique o nome do sócio.")
    .trim()
    .min(3, "Indique o nome completo do sócio.")
    .max(120, "Nome demasiado longo.")
    .refine(semLigacoes, SEM_LIGACOES),
  email: texto("Indique um email válido.")
    .trim()
    .toLowerCase()
    .pipe(z.email("Indique um email válido.")),
  telefone: z
    .string()
    .trim()
    .max(20, "Número de telefone demasiado longo.")
    .regex(
      /^[+\d\s()-]*$/,
      "O telefone só pode conter dígitos, espaços, +, - e ().",
    )
    .optional()
    .or(z.literal("")),
  nif: z
    .string()
    .trim()
    .transform((v) => v.replace(/\s/g, ""))
    .refine((v) => v === "" || nifValido(v), "O NIF indicado não é válido.")
    .optional()
    .or(z.literal("")),
  numeroSocio: z
    .string()
    .trim()
    .max(10, "Número de sócio demasiado longo.")
    .refine(semLigacoes, SEM_LIGACOES)
    .optional()
    .or(z.literal("")),
  anos: z
    .array(z.coerce.number().int(), {
      error: "Escolha o ano ou os anos que pagou.",
    })
    .min(1, "Escolha o ano ou os anos que pagou.")
    .max(10)
    .refine(
      (anos) => {
        const validos = anosDeQuota();
        return anos.every((a) => validos.includes(a));
      },
      { error: "Escolha o ano ou os anos que pagou." },
    )
    .transform((anos) => [...new Set(anos)].sort()),
  dataPagamento: texto("Indique a data da transferência.")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Indique a data da transferência.")
    .refine((v) => {
      const d = new Date(`${v}T00:00:00Z`);
      return !Number.isNaN(d.getTime()) && d.getTime() <= Date.now() + 864e5;
    }, "A data da transferência não pode ser no futuro."),
  mensagem: z
    .string()
    .trim()
    .max(1000)
    .refine(semLigacoes, SEM_LIGACOES)
    .optional()
    .or(z.literal("")),
  rgpd: z
    .boolean({ error: "É necessário aceitar o tratamento dos dados pessoais." })
    .refine((v) => v, "É necessário aceitar o tratamento dos dados pessoais."),
});

export type PagamentoQuotaInput = z.infer<typeof pagamentoQuotaSchema>;

/** Caixa de sugestões: só o texto é obrigatório. */
export const sugestaoSchema = z.object({
  texto: texto("Escreva a sua sugestão.")
    .trim()
    .min(10, "Escreva a sugestão com um pouco mais de detalhe.")
    .max(2000, "A sugestão é demasiado longa: fique pelos 2000 caracteres."),
  nome: z.string().trim().max(120).optional().or(z.literal("")),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("O email indicado não é válido."))
    .optional()
    .or(z.literal("")),
});

export type SugestaoInput = z.infer<typeof sugestaoSchema>;

/** Email ou telefone, para o clube responder. */
const contacto = texto("Indique um email ou um telefone.")
  .trim()
  .max(120, "O contacto é demasiado longo.")
  .refine(
    (v) =>
      z.email().safeParse(v).success || v.replace(/[^\d]/g, "").length >= 9,
    "Indique um email ou um telefone válido.",
  );

const curto = (falta: string) =>
  texto(falta)
    .trim()
    .min(2, falta)
    .max(120, "Fique pelos 120 caracteres.")
    .refine(semLigacoes, SEM_LIGACOES);

/** Patrocínio: uma empresa pede as condições para estar no boné. */
export const pedidoPatrocinioSchema = z.object({
  tipo: z.literal("patrocinio"),
  empresa: curto("Indique o nome da empresa."),
  pessoa: curto("Indique a pessoa de contacto."),
  contacto,
  mensagem: z
    .string()
    .trim()
    .max(1500, "Fique pelos 1500 caracteres.")
    .refine(semLigacoes, SEM_LIGACOES)
    .optional()
    .or(z.literal("")),
});

export type PedidoPatrocinioInput = z.infer<typeof pedidoPatrocinioSchema>;

/** Converte os erros do Zod num mapa campo → primeira mensagem. */
export function errosPorCampo(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const campo = issue.path.join(".") || "_";
    if (!out[campo]) out[campo] = issue.message;
  }
  return out;
}
