const eur = new Intl.NumberFormat("pt-PT", {
  style: "currency",
  currency: "EUR",
});

/** Formata um valor em cêntimos como euros em português de Portugal. */
export function formatarEuros(centimos: number): string {
  return eur.format(centimos / 100);
}

const dataLonga = new Intl.DateTimeFormat("pt-PT", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** Formata uma data ISO (AAAA-MM-DD) por extenso. */
export function formatarData(iso: string): string {
  return dataLonga.format(new Date(`${iso}T12:00:00Z`));
}

const mesEAno = new Intl.DateTimeFormat("pt-PT", {
  month: "long",
  year: "numeric",
});

/** O mês de uma data ISO, por extenso: "Setembro de 2026". */
export function formatarMes(iso: string): string {
  const texto = mesEAno.format(new Date(`${iso.slice(0, 7)}-15T12:00:00Z`));
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
