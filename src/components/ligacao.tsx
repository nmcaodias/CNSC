/**
 * Ligação interna do site: o `Link` do Next, tal e qual.
 *
 * No Netlify, esta ligação só preparava a página de destino quando o
 * visitante passava o rato ou tocava nela, para poupar os pedidos que
 * contavam para os créditos do mês. No Hostinger os pedidos não se pagam,
 * por isso volta o comportamento normal do Next: as páginas cujas ligações
 * aparecem no ecrã são preparadas em segundo plano e abrem logo.
 */
export { default } from "next/link";
