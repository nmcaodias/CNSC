"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * Ligação interna do site: o `Link` do Next, mas só prepara a página de
 * destino quando o visitante mostra intenção de lá ir (passa o rato, toca
 * no ecrã ou chega lá com o teclado).
 *
 * Por omissão, o Next pede em segundo plano todas as páginas cujas
 * ligações aparecem no ecrã: o menu, o rodapé e os cartões davam 30 a 50
 * pedidos por cada página vista, metade de todo o tráfego do site. No
 * Netlify cada pedido conta para os créditos do mês; assim só se pede o
 * que o visitante provavelmente vai abrir, e a navegação continua rápida.
 */
export default function Ligacao({
  prefetch,
  onMouseEnter,
  onTouchStart,
  onFocus,
  ...props
}: ComponentProps<typeof Link>) {
  const [intencao, setIntencao] = useState(false);

  return (
    <Link
      {...props}
      prefetch={prefetch ?? (intencao ? null : false)}
      onMouseEnter={(e) => {
        setIntencao(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setIntencao(true);
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        setIntencao(true);
        onFocus?.(e);
      }}
    />
  );
}
