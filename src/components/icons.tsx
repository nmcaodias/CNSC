/**
 * Ícones das atividades e dos serviços, nos mesmos motivos do site anterior:
 * barrete de formatura, vela, remos cruzados, âncora, peixe, calendário,
 * pessoas, cartão e telefone.
 */
type IconProps = { className?: string };

const base = "h-7 w-7";
const traco = {
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Svg({ className = base, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {children}
    </svg>
  );
}

export const IconeFormacao = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2 8.5 12 4l10 4.5-10 4.5L2 8.5Z" {...traco} />
    <path d="M6 10.6V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.4" {...traco} />
    <path d="M21 9v5" {...traco} />
  </Svg>
);

export const IconeVela = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3v11" {...traco} />
    <path d="M12 5.5 18.5 14H12" {...traco} />
    <path d="M10.5 14 6 14l4.5-7.5" {...traco} />
    <path d="M3.5 17.5h17c-1.2 2.6-3.9 4-8.5 4s-7.3-1.4-8.5-4Z" {...traco} />
  </Svg>
);

export const IconeRemo = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5.5 3.5 18 19.5" {...traco} />
    <path d="M18.5 3.5 6 19.5" {...traco} />
    <ellipse cx="6.6" cy="5.1" rx="2.1" ry="1.5" transform="rotate(-38 6.6 5.1)" {...traco} />
    <ellipse cx="17.4" cy="5.1" rx="2.1" ry="1.5" transform="rotate(38 17.4 5.1)" {...traco} />
  </Svg>
);

export const IconeBote = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="4.5" r="1.8" {...traco} />
    <path d="M12 6.3V20" {...traco} />
    <path d="M8.5 9.5h7" {...traco} />
    <path d="M4 13.5c0 4 3.6 6.5 8 6.5s8-2.5 8-6.5" {...traco} />
    <path d="M2.5 13.5h3M18.5 13.5h3" {...traco} />
  </Svg>
);

export const IconePesca = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 12c2.6-3.4 5.9-5 9.8-5 3.5 0 6.2 1.7 8.2 5-2 3.3-4.7 5-8.2 5-3.9 0-7.2-1.6-9.8-5Z" {...traco} />
    <path d="M16.6 12h.01" {...traco} strokeWidth={2.4} />
    <path d="M3 12 1.5 8.5M3 12l-1.5 3.5" {...traco} />
  </Svg>
);

export const IconeEventos = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" {...traco} />
    <path d="M3 10h18M8 3v4M16 3v4" {...traco} />
    <path d="M7.5 14h2M11 14h2M14.5 14h2M7.5 17.5h2M11 17.5h2" {...traco} />
  </Svg>
);

export const IconeSocios = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="9" cy="8" r="3.2" {...traco} />
    <path d="M2.5 19.5c.7-3.3 3.3-5 6.5-5s5.8 1.7 6.5 5" {...traco} />
    <path d="M16 5.4a3.2 3.2 0 0 1 0 6.1" {...traco} />
    <path d="M17.5 14.9c2.1.5 3.5 2.1 4 4.6" {...traco} />
  </Svg>
);

export const IconeQuotas = (p: IconProps) => (
  <Svg {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="2" {...traco} />
    <path d="M2.5 10h19" {...traco} />
    <path d="M6 14.5h4" {...traco} />
  </Svg>
);

export const IconeEmbarcacoes = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="4" r="1.8" {...traco} />
    <path d="M12 5.8V20" {...traco} />
    <path d="M8.5 9h7" {...traco} />
    <path d="M4.5 13c0 4 3.4 6.6 7.5 6.6S19.5 17 19.5 13" {...traco} />
  </Svg>
);

export const IconeContacto = (p: IconProps) => (
  <Svg {...p}>
    <path
      d="M7.5 3.5c.8 0 1.4.5 1.7 1.2l1 2.4c.3.7.1 1.5-.5 2l-1 .8a11.5 11.5 0 0 0 5.4 5.4l.8-1c.5-.6 1.3-.8 2-.5l2.4 1c.7.3 1.2.9 1.2 1.7v2.3c0 1-.8 1.8-1.8 1.7C10.1 20 4 13.9 3.6 5.3c0-1 .8-1.8 1.8-1.8h2.1Z"
      {...traco}
    />
  </Svg>
);

export const iconesAtividades = {
  formacao: IconeFormacao,
  vela: IconeVela,
  remo: IconeRemo,
  bote: IconeBote,
  pesca: IconePesca,
  eventos: IconeEventos,
} as const;

export const iconesServicos = {
  socios: IconeSocios,
  quotas: IconeQuotas,
  calendario: IconeEventos,
  embarcacoes: IconeEmbarcacoes,
  pesca: IconePesca,
  contacto: IconeContacto,
} as const;
