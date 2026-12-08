/**
 * Quota e condições de sócio.
 *
 * O site anterior anunciava uma quota única de 10 € por ano. A estrutura
 * abaixo é uma lista para que o clube possa acrescentar categorias no
 * futuro sem mexer no código: basta juntar entradas a `categorias`, e os
 * formulários passam a mostrar um seletor.
 */

export type CategoriaId = string;

export type Categoria = {
  id: CategoriaId;
  nome: string;
  descricao: string;
  /** Quota anual em cêntimos de euro, para evitar erros de arredondamento. */
  quotaAnualCentimos: number;
  /** Joia de inscrição, cobrada apenas na adesão, em cêntimos. */
  joiaCentimos: number;
  requisitos?: string;
  destaque?: boolean;
};

export const categorias: readonly Categoria[] = [
  {
    id: "socio",
    nome: "Sócio",
    descricao:
      "Quota anual única, igual para todos. Dá acesso a todas as atividades, à formação e à participação na vida do clube.",
    quotaAnualCentimos: 1000,
    joiaCentimos: 0,
    destaque: true,
  },
] as const;

/** Verdadeiro quando há mais do que uma categoria para escolher. */
export const temVariasCategorias = categorias.length > 1;

export const categoriaPadrao =
  categorias.find((c) => c.destaque) ?? categorias[0];

export const categoriaPorId = (id: string): Categoria | undefined =>
  categorias.find((c) => c.id === id);

/** Anos selecionáveis no pagamento de quotas: o corrente e os dois anteriores. */
export function anosDisponiveis(hoje = new Date()): number[] {
  const ano = hoje.getFullYear();
  return [ano, ano - 1, ano - 2];
}

export const introSocios =
  "Ser sócio do Clube Náutico de Santa Cruz das Ribeiras é mais do que pagar uma quota — é fazer parte de uma comunidade com raízes no mar e compromisso com o futuro.";

export const beneficios = [
  {
    titulo: "Acesso preferencial a atividades",
    texto: "Vela, remo, botes baleeiros, formação e eventos.",
  },
  {
    titulo: "Participação em competições",
    texto: "Provas, regatas e campeonatos regionais com prioridade.",
  },
  {
    titulo: "Formação náutica preferencial",
    texto: "Escola de vela e remo com condições especiais.",
  },
  {
    titulo: "Comunidade e pertença",
    texto: "Associação com história, raízes e propósito.",
  },
  {
    titulo: "Direito de participação",
    texto: "Voto em assembleias e acesso a documentação oficial.",
  },
] as const;

export const passosAdesao = [
  {
    titulo: "Preencha o pedido de adesão",
    texto:
      "Online, nesta página, ou presencialmente na sede, com a ficha que a secretaria disponibiliza.",
  },
  {
    titulo: "Regularize a quota",
    texto:
      "Pode pagar já por MB WAY, Multibanco ou cartão, ou optar por transferência bancária e pagamento presencial.",
  },
  {
    titulo: "A secretaria confirma",
    texto:
      "Validamos o pedido e entramos em contacto por email com a confirmação da inscrição.",
  },
  {
    titulo: "Bem-vindo ao clube",
    texto: "Acesso imediato a todas as atividades e benefícios.",
  },
] as const;

export const deveresSocio = [
  "Pagar a quota anual.",
  "Cumprir os estatutos, os regulamentos internos e as regras de segurança no mar.",
  "Tratar com cuidado os botes, as instalações e o material do clube.",
  "Comunicar ao clube qualquer alteração dos dados pessoais ou de contacto.",
] as const;
