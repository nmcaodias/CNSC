/**
 * Quota e condições de sócio.
 *
 * O site anterior anunciava uma quota única de 10 € por ano, e a Direção
 * mantém-na: uma quota igual para todos, sem joia. Os Estatutos de 2001
 * (art. 3.º e 4.º) preveem mais categorias (efetivo, auxiliar para menores,
 * contributivo para quem está na ilha de passagem) e uma joia igual a um
 * ano de quota; se o clube as quiser aplicar, a estrutura abaixo já é uma
 * lista: basta juntar entradas a `categorias`, e os formulários passam a
 * mostrar um seletor.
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
    titulo: "Acesso às atividades",
    texto: "Vela, remo, botes baleeiros, pesca desportiva, formação e eventos.",
  },
  {
    titulo: "Participação em competições",
    texto: "Fazer parte das companhas do clube nas regatas e provas.",
  },
  {
    titulo: "Formação náutica",
    texto: "As sessões e os cursos de vela e remo tradicional do clube.",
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
    titulo: "A Direção confirma",
    texto:
      "Validamos o pedido e enviamos a confirmação da inscrição por email. A partir daí, bem-vindo ao clube.",
  },
] as const;

export const deveresSocio = [
  "Pagar a quota anual.",
  "Cumprir os estatutos, os regulamentos internos e as regras de segurança no mar.",
  "Tratar com cuidado os botes, as instalações e o material do clube.",
  "Comunicar ao clube qualquer alteração dos dados pessoais ou de contacto.",
] as const;
