/**
 * ÍCONES DAS ATIVIDADES
 *
 * Desenhados à mão, em traço de 1,25 px sobre uma grelha de 48, sem
 * preenchimento e com `currentColor`: herdam a cor do texto e por isso
 * acompanham o tema claro e o escuro sem nada de especial.
 *
 * Cada um corresponde ao `slug` de uma atividade em `src/content/atividades.ts`.
 * Se lá nascer uma atividade nova sem ícone aqui, não se desenha nada — a
 * página continua a funcionar.
 */

type Props = {
  /** O `slug` da atividade. */
  slug: string;
  className?: string;
};

const desenhos: Record<string, React.ReactNode> = {
  /* Bote baleeiro de perfil: casco afilado nas duas pontas, três bancadas
     e o mar por baixo. */
  "botes-baleeiros": (
    <>
      <path d="M5 29q19-5 38 0" />
      <path d="M5 29q19 9 38 0" />
      <path d="M14 27.8v4.6M24 27v6.6M34 27.8v4.6" />
      <path d="M6 41q4-2.5 8 0t8 0 8 0 8 0" />
    </>
  ),

  /* Vela latina: o mastro, a verga em diagonal e o pano aberto. */
  vela: (
    <>
      <path d="M9 34q15 6 30 0" />
      <path d="M9 34q15-4 30 0" />
      <path d="M18 34V8" />
      <path d="M20 11 36 31H20Z" />
    </>
  ),

  /* Dois remos cruzados: o pau comprido e a pá de madeira na ponta. */
  remo: (
    <>
      <path d="M12 41 33.5 13" />
      <path d="M33.5 13c1.5-5.5 4.5-7.5 7.5-7.5 0 3-3 6.5-6.5 9" />
      <path d="M36 41 14.5 13" />
      <path d="M14.5 13C13 7.5 10 5.5 7 5.5c0 3 3 6.5 6.5 9" />
    </>
  ),

  /* Boia salva-vidas: o primeiro contacto com o mar faz-se em segurança. */
  formacao: (
    <>
      <circle cx="24" cy="24" r="16" />
      <circle cx="24" cy="24" r="8.5" />
      <path d="m30.6 17.4 5.4-5.4M17.4 17.4 12 12M30.6 30.6 36 36M17.4 30.6 12 36" />
    </>
  ),

  /* Anzol com linha, e a água por baixo. */
  "pesca-desportiva": (
    <>
      <path d="M24 6v16" />
      <path d="M24 22c0 10-9 12-9 5 0-3.5 3.5-4.5 4.5-1.5" />
      <path d="m19.5 25.5 1.5-4.5" />
      <path d="M7 38q4.5-2.5 9 0t9 0 9 0" />
    </>
  ),

  /* Bandeirinhas de festa, as que se armam no cais nos dias abertos. */
  eventos: (
    <>
      <path d="M4 13q20 11 40 0" />
      <path d="M8.5 15.5h6L11.5 24Z" />
      <path d="M16.5 18h6L19.5 26.5Z" />
      <path d="M24.5 18.8h6L27.5 27.3Z" />
      <path d="M32.5 17h6L35.5 25.5Z" />
    </>
  ),
};

export function IconeAtividade({ slug, className }: Props) {
  const desenho = desenhos[slug];
  if (!desenho) return null;

  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {desenho}
    </svg>
  );
}
