/**
 * Fotografias da galeria que vêm do Google Drive.
 *
 * A pasta "Galeria" (DRIVE_PASTA_GALERIA) tem uma subpasta por ano ou por
 * acontecimento, com o ano à cabeça do nome: "2026", "2027 Regata JBM". As
 * fotografias que se põem lá aparecem na galeria do site numa hora, no
 * máximo, a seguir às que já estão no site. Fotografias soltas na pasta, ou
 * em subpastas sem ano no nome, ficam em "Sem data".
 *
 * A descrição da fotografia no Drive (botão direito → Informações do
 * ficheiro → Descrição) é o texto que se lê em vez da imagem. Também serve
 * para escolher o tema: "companha a remar no porto" cai em "A remos".
 *
 * Só JPG, PNG e WebP: as fotografias HEIC do iPhone têm de ser convertidas
 * antes (no iPhone, Definições → Câmara → Formatos → "Mais compatível").
 */

import "server-only";
import type { FotoGaleria } from "@/components/galeria";
import type { Tema } from "@/content/fotos";
import {
  driveConfigurado,
  listarPasta,
  lerDoDrive,
  PASTA,
  type FicheiroDrive,
} from "@/lib/drive";

const IMAGEM = /^image\/(jpeg|png|webp|avif|gif)$/;

/**
 * Palavras que escolhem o tema, pela ordem em que se testam: "escola de
 * vela" é Escola, não Vela; "público a ver a regata" é Festa e público.
 */
const PALAVRAS: readonly [Tema, RegExp][] = [
  ["escola", /\b(escola|canoa|canoagem|optimist|iniciação|formação)/i],
  [
    "festa",
    /\b(festa|público|publico|concerto|arraial|grelha|bar\b|mergulh|pau de sebo|maré cheia)/i,
  ],
  ["lanchas", /\b(lancha|açoreana|acoreana|passeio|passageiro)/i],
  ["remo", /\b(remo|remos|remar|remador|remadora|companha|pagaia|bogar)/i],
  ["cais", /\b(cais|rampa|em terra|preparar|arrumar)/i],
  ["vela", /\b(vela|velas|velejar|regata|pano)\b/i],
  [
    "vila",
    /\b(vila|costa|porto|molhe|montanha|paisagem|igreja|mar grosso|temporal)/i,
  ],
];

export function temaDoTexto(texto: string): Tema | undefined {
  return PALAVRAS.find(([, re]) => re.test(texto))?.[0];
}

/** O ano à cabeça do nome da pasta, se o tiver. */
function anoDaPasta(nome: string): number | undefined {
  const ano = Number(nome.match(/^\s*(\d{4})\b/)?.[1]);
  return ano >= 1900 && ano <= 2100 ? ano : undefined;
}

function paraFoto(f: FicheiroDrive, pasta: string): FotoGaleria {
  const meta = f.imageMediaMetadata ?? {};
  // Sem tamanho conhecido, 4:3; a galeria acerta a proporção quando a
  // imagem carrega. Uma rodagem de 90° feita no Drive troca os lados.
  let largura = meta.width || 1600;
  let altura = meta.height || 1200;
  if (meta.rotation === 1 || meta.rotation === 3) {
    [largura, altura] = [altura, largura];
  }
  const descricao = f.description?.trim();
  const ano = anoDaPasta(pasta);
  const versao = Date.parse(f.modifiedTime).toString(36);

  return {
    id: f.id,
    src: `/api/drive/foto/${f.id}/${versao}`,
    largura,
    altura,
    alt:
      descricao || `Fotografia do arquivo do clube${ano ? `, de ${ano}` : ""}.`,
    ano,
    tema: temaDoTexto(`${descricao ?? ""} ${pasta}`),
  };
}

/**
 * Os ficheiros de imagem da pasta "Galeria" do Drive e das suas subpastas,
 * cada um com o nome da pasta onde está ("" na raiz).
 */
export async function imagensDaGaleria(
  pasta: string,
): Promise<{ ficheiro: FicheiroDrive; pasta: string }[]> {
  const raiz = await listarPasta(pasta);
  const subpastas = raiz.filter((f) => f.mimeType === PASTA);
  const grupos = [
    { nome: "", ficheiros: raiz },
    ...(await Promise.all(
      subpastas.map(async (p) => ({
        nome: p.name,
        ficheiros: await listarPasta(p.id),
      })),
    )),
  ];

  return grupos.flatMap(({ nome, ficheiros }) =>
    ficheiros
      .filter((f) => IMAGEM.test(f.mimeType))
      .map((ficheiro) => ({ ficheiro, pasta: nome })),
  );
}

/**
 * As fotografias da pasta "Galeria" do Drive. Sem pasta configurada, ou se
 * o Drive falhar durante a construção do site, não há nenhuma — a galeria
 * mostra só as fotografias do site.
 */
export async function fotosDoDrive(): Promise<FotoGaleria[]> {
  const pasta = process.env.DRIVE_PASTA_GALERIA;
  if (!driveConfigurado(pasta)) return [];

  return lerDoDrive(
    async () =>
      (await imagensDaGaleria(pasta)).map(({ ficheiro, pasta }) =>
        paraFoto(ficheiro, pasta),
      ),
    [],
  );
}
