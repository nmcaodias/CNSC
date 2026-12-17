/**
 * LOJA DO CLUBE
 *
 * Os artigos à venda na página `/loja`. Ainda sem preço: quem reserva fica
 * na lista e é avisado primeiro. Para acrescentar um artigo, junte-o a
 * `ARTIGOS` e escreva a sua ficha em `src/components/loja.tsx`.
 */
export const ARTIGOS = ["bone", "tshirt"] as const;
export const TAMANHOS = ["XS", "S", "M", "L", "XL", "XXL"] as const;

export type Artigo = (typeof ARTIGOS)[number];

export const NOMES_DOS_ARTIGOS: Record<Artigo, string> = {
  bone: "Boné Companha",
  tshirt: "T-shirt Companha",
};
