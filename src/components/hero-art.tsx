/**
 * Ilustração do herói: a montanha do Pico vista do mar, com um bote
 * baleeiro de vela latina em primeiro plano. Puro SVG — sem imagens a
 * carregar, sem deslocamento de layout.
 */
export function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 520"
      className={className}
      role="img"
      aria-label="Ilustração da montanha do Pico vista do mar, com um bote baleeiro de vela latina em primeiro plano."
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0c1e29" />
          <stop offset="55%" stopColor="#1f4257" />
          <stop offset="100%" stopColor="#2f6587" />
        </linearGradient>
        <linearGradient id="mar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b7ea3" />
          <stop offset="100%" stopColor="#163040" />
        </linearGradient>
        <radialGradient id="brilho" cx="0.74" cy="0.42" r="0.42">
          <stop offset="0%" stopColor="#f0a97f" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f0a97f" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="800" height="520" fill="url(#ceu)" />
      <rect width="800" height="520" fill="url(#brilho)" />

      {/* Estrelas discretas */}
      <g fill="#dcedf7" opacity="0.5">
        <circle cx="90" cy="54" r="1.6" />
        <circle cx="178" cy="96" r="1.1" />
        <circle cx="286" cy="48" r="1.4" />
        <circle cx="402" cy="88" r="1" />
        <circle cx="612" cy="44" r="1.3" />
        <circle cx="708" cy="104" r="1.1" />
      </g>

      {/* Montanha do Pico, ao fundo */}
      <path
        d="M120 330 L300 128 L330 150 L356 120 L420 196 L470 170 L560 330 Z"
        fill="#0e2634"
      />
      <path d="M330 150 L356 120 L372 140 L344 156 Z" fill="#5e9fc3" opacity="0.5" />

      {/* Linha de costa, mais escura */}
      <path d="M0 322 L120 330 L560 330 L800 316 L800 348 L0 348 Z" fill="#091a23" />

      {/* Mar */}
      <rect y="344" width="800" height="176" fill="url(#mar)" />

      {/* Ondulação */}
      <g stroke="#8dc0dc" strokeWidth="2" strokeLinecap="round" opacity="0.4" fill="none">
        <path d="M-20 384 q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" />
        <path d="M-40 420 q34 -11 68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0" />
        <path d="M-10 462 q38 -12 76 0 t76 0 t76 0 t76 0 t76 0 t76 0 t76 0 t76 0 t76 0 t76 0 t76 0" />
      </g>

      {/* Bote baleeiro com vela latina */}
      <g transform="translate(548 236)">
        <path d="M34 0 L34 110" stroke="#f3efe6" strokeWidth="3" strokeLinecap="round" />
        <path d="M32 12 L32 108 L-26 108 Z" fill="#ffffff" />
        <path d="M37 26 L92 108 L37 108 Z" fill="#de6a30" />
        <path
          d="M-40 112 h150 c-8 22 -33 34 -75 34 s-67 -12 -75 -34 z"
          fill="#15181a"
        />
        <path d="M-40 112 h150 l-6 11 h-138 z" fill="#2c3130" />
      </g>

      {/* Reflexo do bote na água */}
      <g transform="translate(548 236)" opacity="0.22">
        <path d="M-30 156 h130 l-10 10 h-110 z" fill="#ffffff" />
        <path d="M0 172 h70 l-8 8 h-54 z" fill="#ffffff" />
      </g>
    </svg>
  );
}
