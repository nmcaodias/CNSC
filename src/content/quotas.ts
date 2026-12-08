/**
 * Categorias de sócio e valores de quota.
 *
 * ⚠️ PREENCHER: os valores abaixo são exemplos. Ajuste-os às tabelas
 * aprovadas em Assembleia Geral. Os montantes estão em cêntimos para
 * evitar erros de arredondamento no pagamento.
 */

export type CategoriaId =
  | "infantil"
  | "juvenil"
  | "efetivo"
  | "familia"
  | "benemerito";

export type Categoria = {
  id: CategoriaId;
  nome: string;
  descricao: string;
  /** Quota anual em cêntimos de euro. */
  quotaAnualCentimos: number;
  /** Joia de inscrição, cobrada apenas na adesão, em cêntimos. */
  joiaCentimos: number;
  requisitos?: string;
  destaque?: boolean;
};

export const categorias: readonly Categoria[] = [
  {
    id: "infantil",
    nome: "Infantil",
    descricao:
      "Para os mais novos que dão os primeiros passos no mar, nas escolas de vela e de remo.",
    quotaAnualCentimos: 1200,
    joiaCentimos: 0,
    requisitos: "Até aos 12 anos. Requer autorização do encarregado de educação.",
  },
  {
    id: "juvenil",
    nome: "Juvenil / Estudante",
    descricao:
      "Para jovens em formação desportiva e estudantes do ensino secundário ou superior.",
    quotaAnualCentimos: 1800,
    joiaCentimos: 500,
    requisitos: "Dos 13 aos 25 anos, com comprovativo de matrícula.",
  },
  {
    id: "efetivo",
    nome: "Efetivo",
    descricao:
      "A categoria base para maiores de idade. Dá direito a voto em Assembleia Geral.",
    quotaAnualCentimos: 3000,
    joiaCentimos: 1000,
    requisitos: "Maiores de 18 anos.",
    destaque: true,
  },
  {
    id: "familia",
    nome: "Família",
    descricao:
      "Agrega dois adultos e os filhos menores do mesmo agregado numa única quota.",
    quotaAnualCentimos: 6000,
    joiaCentimos: 1000,
    requisitos: "Mesma residência fiscal.",
  },
  {
    id: "benemerito",
    nome: "Benemérito",
    descricao:
      "Para quem quer apoiar o clube acima do valor da quota, sustentando a frota e a formação.",
    quotaAnualCentimos: 15000,
    joiaCentimos: 0,
    requisitos: "Valor mínimo; contribuições superiores são bem-vindas.",
  },
] as const;

export const categoriaPorId = (id: string): Categoria | undefined =>
  categorias.find((c) => c.id === id);

/** Anos selecionáveis no pagamento de quotas: o corrente e os dois anteriores. */
export function anosDisponiveis(hoje = new Date()): number[] {
  const ano = hoje.getFullYear();
  return [ano, ano - 1, ano - 2];
}

export const direitosSocio = [
  "Participar nas atividades, estágios e saídas de mar organizadas pelo clube.",
  "Utilizar as instalações, o varadouro e os cacifos nos horários afixados.",
  "Condições reduzidas no aluguer de caiaques e de equipamento de mar.",
  "Integrar as equipas de botes baleeiros e de remo em representação do clube.",
  "Votar e ser eleito para os órgãos sociais (sócios efetivos, maiores de idade).",
  "Receber a newsletter e a convocatória das Assembleias Gerais.",
] as const;

export const deveresSocio = [
  "Pagar a quota anual até 31 de março de cada ano.",
  "Cumprir os estatutos, os regulamentos internos e as regras de segurança no mar.",
  "Tratar com cuidado a frota, as instalações e o material do clube.",
  "Comunicar ao clube qualquer alteração dos dados pessoais ou de contacto.",
] as const;
