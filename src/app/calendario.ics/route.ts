import { calendario, datasProvisorias } from "@/content/competicao";
import { clube, SITE_URL } from "@/content/clube";

/**
 * O calendário do clube em formato iCalendar, para subscrever no telemóvel
 * ou no computador (Google Calendar, Apple, Outlook). Quem subscreve recebe
 * sozinho as alterações: basta mudar as datas em `src/content/competicao.ts`.
 *
 * Só entram as entradas com `inicio`; as que são um período vago ("Junho a
 * agosto") ficam só na página.
 */

export const dynamic = "force-static";

const dominio = clube.contactos.email.split("@")[1];

/** Vírgulas, pontos e vírgulas e barras têm de ir escapados no texto. */
const texto = (s: string) =>
  s
    .replace(/\\/g, "\\\\")
    .replace(/([,;])/g, "\\$1")
    .replace(/\n/g, "\\n");

/** As linhas não podem passar de 75 octetos: o resto continua na seguinte. */
function dobrar(linha: string): string {
  const bytes = new TextEncoder();
  const partes: string[] = [];
  let atual = "";
  for (const c of linha) {
    const limite = partes.length === 0 ? 75 : 74;
    if (bytes.encode(atual + c).length > limite) {
      partes.push(atual);
      atual = c;
    } else {
      atual += c;
    }
  }
  partes.push(atual);
  return partes.join("\r\n ");
}

const compacta = (iso: string) => iso.replace(/-/g, "");

/** O dia seguinte: num evento de dia inteiro, o fim é exclusivo. */
function diaSeguinte(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function GET() {
  const carimbo = new Date().toISOString().replace(/[-:]|\.\d{3}/g, "");

  const eventos = calendario.flatMap((e) => {
    if (!e.inicio) return [];
    const descricao = [
      datasProvisorias &&
        "Data provisória: a confirmação sai nas Notícias do clube, com o programa e as inscrições.",
      `${SITE_URL}/competicao/regatas`,
    ]
      .filter(Boolean)
      .join("\n");

    return [
      "BEGIN:VEVENT",
      `UID:${e.inicio}-${slug(e.nome)}@${dominio}`,
      `DTSTAMP:${carimbo}`,
      `DTSTART;VALUE=DATE:${compacta(e.inicio)}`,
      `DTEND;VALUE=DATE:${compacta(diaSeguinte(e.fim ?? e.inicio))}`,
      `SUMMARY:${texto(e.nome)}`,
      `LOCATION:${texto(`${clube.localidade}, ${clube.concelho}, ilha do ${clube.ilha}`)}`,
      `DESCRIPTION:${texto(descricao)}`,
      `URL:${SITE_URL}/competicao/regatas`,
      `STATUS:${datasProvisorias ? "TENTATIVE" : "CONFIRMED"}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    ];
  });

  const linhas = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${clube.nomeCurto}//Calendario//PT`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${texto(clube.nome)}`,
    "X-WR-TIMEZONE:Atlantic/Azores",
    // De quanto em quanto tempo quem subscreve volta a ler o calendário.
    "REFRESH-INTERVAL;VALUE=DURATION:P1D",
    "X-PUBLISHED-TTL:P1D",
    ...eventos,
    "END:VCALENDAR",
  ];

  return new Response(linhas.map(dobrar).join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="clube-nautico-santa-cruz.ics"',
    },
  });
}
