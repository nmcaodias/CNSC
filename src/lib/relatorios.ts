/**
 * Relatórios e contas, lidos da pasta do Drive do clube.
 *
 * Como a pasta se organiza:
 *
 *   Relatórios e contas/              ← DRIVE_PASTA_RELATORIOS
 *     Estatutos.pdf                   ← na raiz: documentos do clube
 *     Regulamento interno.pdf
 *     2025/                           ← uma pasta por ano, com 4 algarismos
 *       Relatório de atividades 2025.pdf
 *       Contas 2025.pdf
 *     2024/
 *       ...
 *
 * O nome do ficheiro (sem a extensão) é o título no site, e a descrição do
 * ficheiro no Drive (botão direito → Informações do ficheiro → Descrição),
 * se a tiver, aparece por baixo. Dentro de cada ano a ordem é a dos nomes:
 * para impor outra, comece-os por "1 ", "2 "… — o número não aparece.
 *
 * Sem Drive configurado, usa as listas de `src/content/documentos.ts`.
 */

import "server-only";
import {
  documentosInstitucionais,
  relatorios as relatoriosLocais,
  type Documento,
  type DocumentoInstitucional,
} from "@/content/documentos";
import {
  driveConfigurado,
  enderecoParaVer,
  lerDoDrive,
  listarPasta,
  PASTA,
  type FicheiroDrive,
} from "./drive";

export type DocumentoListado = Documento & {
  /** Tipo do ficheiro, para quem vai abrir saber o que esperar. */
  tipo?: string;
};

export type DocumentoDoClube = DocumentoInstitucional & { tipo?: string };

export type Relatorios = {
  relatorios: DocumentoListado[];
  institucionais: DocumentoDoClube[];
  /** Verdadeiro quando os documentos vêm do Drive. */
  doDrive: boolean;
};

const tipos: Record<string, string> = {
  "application/pdf": "PDF",
  "application/vnd.google-apps.document": "Documento",
  "application/vnd.google-apps.spreadsheet": "Folha de cálculo",
  "application/vnd.google-apps.presentation": "Apresentação",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "Word",
  "application/msword": "Word",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "Excel",
  "application/vnd.ms-excel": "Excel",
};

/** "2 Contas 2025.pdf" → "Contas 2025" */
export function tituloDoFicheiro(nome: string): string {
  return nome
    .replace(/\.(pdf|docx?|xlsx?|odt|ods|pptx?)$/i, "")
    .replace(/^\d{1,2}[\s._-]+(?=\D)/, "")
    .trim();
}

const comparar = (a: FicheiroDrive, b: FicheiroDrive) =>
  a.name.localeCompare(b.name, "pt", { numeric: true, sensitivity: "base" });

const normalizar = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

function paraDocumento(f: FicheiroDrive, ano: number): DocumentoListado {
  return {
    titulo: tituloDoFicheiro(f.name),
    ano,
    ficheiro: enderecoParaVer(f),
    descricao: f.description?.trim() || undefined,
    tipo: tipos[f.mimeType],
  };
}

async function lerPasta(pasta: string): Promise<Relatorios> {
  const raiz = await listarPasta(pasta);
  const anos = raiz.filter(
    (f) => f.mimeType === PASTA && /^\d{4}$/.test(f.name.trim()),
  );
  const soltos = raiz.filter((f) => f.mimeType !== PASTA).sort(comparar);

  const porAno = await Promise.all(
    anos.map(async (p) => {
      const ano = Number(p.name.trim());
      const dentro = await listarPasta(p.id);
      return dentro
        .filter((f) => f.mimeType !== PASTA)
        .sort(comparar)
        .map((f) => paraDocumento(f, ano));
    }),
  );

  // Os documentos do clube que o site já descreve (Estatutos, Regulamento
  // interno) ganham a ligação do ficheiro com o mesmo nome; o que houver a
  // mais na raiz entra a seguir, com a descrição que tiver no Drive.
  const usados = new Set<string>();
  const institucionais: DocumentoDoClube[] = documentosInstitucionais.map(
    (d) => {
      const f = soltos.find(
        (s) => normalizar(tituloDoFicheiro(s.name)) === normalizar(d.titulo),
      );
      if (!f) return d;
      usados.add(f.id);
      return {
        ...d,
        ficheiro: enderecoParaVer(f),
        descricao: f.description?.trim() || d.descricao,
        tipo: tipos[f.mimeType],
      };
    },
  );
  for (const f of soltos) {
    if (usados.has(f.id)) continue;
    institucionais.push({
      slug: f.id,
      titulo: tituloDoFicheiro(f.name),
      descricao: f.description?.trim() ?? "",
      ficheiro: enderecoParaVer(f),
      tipo: tipos[f.mimeType],
    });
  }

  return { relatorios: porAno.flat(), institucionais, doDrive: true };
}

export async function obterRelatorios(): Promise<Relatorios> {
  const local: Relatorios = {
    relatorios: [...relatoriosLocais].sort((a, b) =>
      (b.data ?? "").localeCompare(a.data ?? ""),
    ),
    institucionais: [...documentosInstitucionais],
    doDrive: false,
  };
  const pasta = process.env.DRIVE_PASTA_RELATORIOS;
  if (!driveConfigurado(pasta)) return local;
  return lerDoDrive(() => lerPasta(pasta), local);
}

/** Anos com documentos, do mais recente para o mais antigo. */
export const anosDe = (docs: readonly Documento[]) =>
  [...new Set(docs.map((d) => d.ano))].sort((a, b) => b - a);
