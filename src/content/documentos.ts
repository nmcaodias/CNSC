/**
 * DOCUMENTOS DO CLUBE
 *
 * Os relatórios e os documentos do clube publicam-se na pasta "Relatórios e
 * contas" do Google Drive do clube — ver `src/lib/relatorios.ts` para a
 * organização da pasta. O site lê-a sozinho; não é preciso mexer aqui.
 *
 * Este ficheiro guarda só:
 *  - a descrição dos documentos do clube (Estatutos, Regulamento interno),
 *    que o site mostra mesmo antes de o PDF existir, marcado como "por
 *    publicar". Quando aparece no Drive um ficheiro com o mesmo nome, a
 *    ligação junta-se sozinha;
 *  - uma lista de relatórios de recurso, usada apenas enquanto o site não
 *    estiver ligado ao Drive.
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
  /**
   * O documento ainda não existe em versão final: o que se diz em vez de
   * "por publicar" e da descrição, até o ficheiro aparecer no Drive.
   */
  emPreparacao?: { estado: string; descricao: string };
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
    emPreparacao: {
      estado: "em preparação",
      descricao:
        "Está a ser definido pela Direção e será levado à Assembleia Geral para aprovação. Vai reunir as regras do dia a dia: utilização dos botes e do material, segurança no mar, treinos e participação nas provas.",
    },
  },
];
