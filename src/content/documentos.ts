/**
 * DOCUMENTOS DO CLUBE
 *
 * Como publicar um documento:
 *  1. Ponha o PDF em `public/documentos/` — nos relatórios, dentro da pasta
 *     do ano (`public/documentos/2026/relatorio-janeiro.pdf`). Use nomes sem
 *     espaços nem acentos.
 *  2. Acrescente uma entrada às listas abaixo. O caminho em `ficheiro` é o
 *     que vem depois de `public`, começado por barra.
 *  3. Mais nada: a página /relatorios-e-contas agrupa tudo por ano sozinha,
 *     da mais recente para a mais antiga.
 *
 * Uma entrada sem `ficheiro` aparece na página marcada como ainda não
 * publicada. Serve para anunciar um documento que está a caminho — ou para
 * deixar o lugar feito, como está agora.
 */

export type Documento = {
  titulo: string;
  /** Ano a que o documento diz respeito. */
  ano: number;
  /** Caminho público do PDF, p. ex. "/documentos/2026/relatorio-janeiro.pdf". */
  ficheiro?: string;
  /** Data de publicação, ISO (AAAA-MM-DD). Ordena os documentos do ano. */
  data?: string;
  descricao?: string;
};

export type DocumentoInstitucional = {
  slug: string;
  titulo: string;
  descricao: string;
  ficheiro?: string;
};

/**
 * Relatórios de atividades e contas, por ano.
 *
 * Está vazio de propósito: nenhum documento foi ainda entregue. Assim que
 * acrescentar o primeiro, a página deixa de mostrar o aviso e passa a
 * mostrar a lista.
 *
 * Exemplo de entrada:
 *   {
 *     titulo: "Relatório e contas de 2025",
 *     ano: 2025,
 *     data: "2026-03-31",
 *     ficheiro: "/documentos/2025/relatorio-e-contas-2025.pdf",
 *     descricao: "Aprovado em Assembleia Geral de 31 de março de 2026.",
 *   },
 */
export const relatorios: readonly Documento[] = [];

/** Documentos que valem para todos os anos. */
export const documentosInstitucionais: readonly DocumentoInstitucional[] = [
  {
    slug: "estatutos",
    titulo: "Estatutos",
    descricao:
      "O documento que define o objeto do clube, as categorias de sócios, os órgãos sociais e as regras de funcionamento.",
  },
  {
    slug: "regulamento-interno",
    titulo: "Regulamento interno",
    descricao:
      "As regras do dia a dia: utilização dos botes e do material, segurança no mar, treinos e participação nas provas.",
  },
];

/** Anos com documentos, do mais recente para o mais antigo. */
export const anosComRelatorios = [...new Set(relatorios.map((d) => d.ano))].sort(
  (a, b) => b - a,
);

export const relatoriosDoAno = (ano: number) =>
  relatorios
    .filter((d) => d.ano === ano)
    .sort((a, b) => (b.data ?? "").localeCompare(a.data ?? ""));
