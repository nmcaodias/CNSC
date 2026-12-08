type IconProps = { className?: string };

const base = "h-6 w-6";

export function IconeBote({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 2v12M12 5l7 9h-7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M3 16h18c-1 3-4 5-9 5s-8-2-9-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function IconeRemo({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M5 19 15 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M15.5 8.5a3.5 3.5 0 1 1 4.9 4.9l-2.5 2.5-4.9-4.9 2.5-2.5Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 21l2.5-2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconeCaiaque({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M2 15c4-1.5 6 1.5 10 0s6 1.5 10 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4 10c3 4 13 4 16 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7 4l10 10M17 4 7 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconeNatacao({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="17" cy="7" r="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 12l4-2 4 2 3-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 18c3-1.5 5 1.5 8 0s5 1.5 8 0 2 0 4 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconeMergulho({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="9" r="5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 13.5 7 21M15 13.5 17 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10 8.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconeEscola({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M2 8l10-4 10 4-10 4L2 8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M6 10v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export const icones = {
  bote: IconeBote,
  remo: IconeRemo,
  caiaque: IconeCaiaque,
  natacao: IconeNatacao,
  mergulho: IconeMergulho,
  escola: IconeEscola,
} as const;
