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
  /* Bote baleeiro de perfil: casco afilado nas duas pontas, as bancadas,
     e à popa o leme com a cana. Sem pano e sem remos. */
  "botes-baleeiros": (
    <>
      <path d="M7 22c7 4.5 27 4.5 34 0" />
      <path d="M7 22c2 5.6 3.6 8.2 5.6 9.4 7.5 2 16.3 2 22.8 0 2-1.2 3.6-3.8 5.6-9.4" />
      <path d="M16 25.6v4.8M24 26v5M32 25.6v4.8" />
      <path d="m40.6 23.8 2.8 1.8-.7 7.2-2.9-3.2Z" />
      <path d="M40.4 23.4 31.5 25" />
      <path d="M6 40q4.5-2.5 9 0t9 0 9 0" />
    </>
  ),

  /* O aparelho do bote: mastro inclinado para ré, pano triangular com a
     retranca a passar para lá da popa, e a bujarrona à proa. */
  vela: (
    <>
      <path d="M8 30c6.5 4 23 4 30 0" />
      <path d="M8 30c1.8 4.8 3 7 5 8.2 6.8 1.8 14.6 1.8 20 0 2-1.2 3.2-3.4 4-8.2" />
      <path d="m18.8 29.5 4-24.5" />
      <path d="M23 6.5 38.5 26.5 19.2 28Z" />
      <path d="M19 28.4h20.6" />
      <path d="M22.4 8.5 8.5 27.3l9.6.9Z" />
    </>
  ),

  /* O bote visto de cima, com os seis remos fora, três de cada bordo. */
  remo: (
    <>
      <path d="M24 4.5c5.2 11 5.2 28 0 39.5-5.2-11.5-5.2-28.5 0-39.5Z" />
      <path d="M20.5 14h7M20 22h8M20.5 30h7" />
      <path d="m27.2 12 13 5.5M27.8 20l12.4 5.5M27.2 28l13 5.5" />
      <path d="M20.8 16 7.8 21.5M20.2 24 7.6 29.5M20.8 32 7.8 37.5" />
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
      <path d="M26 6.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Z" />
      <path d="M26 10.9v15.6c0 7.4-9 8.4-9 1.3 0-3.6 3.2-4.9 4.7-2.1" />
      <path d="m17.4 27.6 2.3-6.8" />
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
