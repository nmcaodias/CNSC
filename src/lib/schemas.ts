import { z } from "zod";
import { categorias, anosDisponiveis } from "@/content/quotas";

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

const telefone = texto("Indique o telefone.")
  .trim()
  .min(9, "Indique um número de telefone válido.")
  .max(20, "Número de telefone demasiado longo.")
  .regex(/^[+\d\s()-]+$/, "O telefone só pode conter dígitos, espaços, +, - e ().");

export const adesaoSchema = z.object({
  nome: texto("Indique o nome completo.")
    .trim()
    .min(3, "Indique o nome completo.")
    .max(120, "Nome demasiado longo."),
  dataNascimento: texto("Indique a data de nascimento.")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Indique a data de nascimento.")
    .refine((v) => {
      const d = new Date(`${v}T12:00:00Z`);
      return !Number.isNaN(d.getTime()) && d < new Date();
    }, "A data de nascimento tem de ser no passado."),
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
  morada: texto("Indique a morada.").trim().min(5, "Indique a morada.").max(200),
  codigoPostal: texto("Indique o código postal.")
    .trim()
    .regex(/^\d{4}-\d{3}$/, "Código postal no formato 0000-000."),
  localidade: texto("Indique a localidade.")
    .trim()
    .min(2, "Indique a localidade.")
    .max(100),
  categoria: z.enum(idsCategoria, "Escolha uma categoria de sócio."),
  modalidades: z.array(z.string().max(60)).max(10).default([]),
  mensagem: z.string().trim().max(1000).optional().or(z.literal("")),
  /** Autorização do encarregado de educação, para menores. */
  responsavel: z.string().trim().max(120).optional().or(z.literal("")),
  rgpd: z
    .boolean({ error: "É necessário aceitar o tratamento dos dados pessoais." })
    .refine((v) => v, "É necessário aceitar o tratamento dos dados pessoais."),
  estatutos: z
    .boolean({ error: "É necessário declarar que aceita os estatutos." })
    .refine((v) => v, "É necessário declarar que aceita os estatutos."),
});

export type AdesaoInput = z.infer<typeof adesaoSchema>;

export const quotaSchema = z.object({
  nome: texto("Indique o nome do sócio.")
    .trim()
    .min(3, "Indique o nome do sócio.")
    .max(120),
  email: texto("Indique um email válido.")
    .trim()
    .toLowerCase()
    .pipe(z.email("Indique um email válido.")),
  numeroSocio: z
    .string()
    .trim()
    .max(20, "Número de sócio demasiado longo.")
    .optional()
    .or(z.literal("")),
  categoria: z.enum(idsCategoria, "Escolha a sua categoria de sócio."),
  anos: z
    .array(z.coerce.number().int(), { error: "Escolha pelo menos um ano para pagar." })
    .min(1, "Escolha pelo menos um ano para pagar.")
    .max(3, "Só é possível regularizar até três anos de uma só vez.")
    .refine(
      (anos) => anos.every((a) => anosDisponiveis().includes(a)),
      "Ano inválido. Para anos mais antigos, contacte o clube.",
    )
    .refine((anos) => new Set(anos).size === anos.length, "Anos repetidos."),
  /** Donativo adicional opcional, em euros. */
  donativo: z.coerce
    .number()
    .min(0, "O donativo não pode ser negativo.")
    .max(5000, "Para donativos acima de 5000 €, contacte-nos diretamente.")
    .default(0),
});

export type QuotaInput = z.infer<typeof quotaSchema>;

/** Converte os erros do Zod num mapa campo → primeira mensagem. */
export function errosPorCampo(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const campo = issue.path.join(".") || "_";
    if (!out[campo]) out[campo] = issue.message;
  }
  return out;
}

export const contactoSchema = z.object({
  nome: texto("Indique o seu nome.").trim().min(2, "Indique o seu nome.").max(120),
  email: texto("Indique um email válido.")
    .trim()
    .toLowerCase()
    .pipe(z.email("Indique um email válido.")),
  assunto: z.string().trim().max(80).optional().or(z.literal("")),
  mensagem: texto("Escreva a sua mensagem.")
    .trim()
    .min(10, "A mensagem é demasiado curta.")
    .max(3000, "A mensagem é demasiado longa."),
  /**
   * Campo-armadilha: só os robôs o preenchem. Aceita qualquer valor para
   * que a rota possa responder "ok" sem revelar que a armadilha existe.
   */
  website: z.string().max(200).optional().or(z.literal("")),
});

export type ContactoInput = z.infer<typeof contactoSchema>;
