// O painel das contas em pormenor a funcionar dentro da pré-visualização.
// A cópia estática não leva os scripts do site; este ficheiro é empacotado
// pelo gerar.js e monta o componente verdadeiro por cima do HTML copiado,
// com os mesmos dados que a página recebeu.
import { createRoot, type Root } from "react-dom/client";
import { PainelEmPormenor } from "@/components/contas-em-pormenor";
import type { ContasEmPormenor } from "@/lib/apuramento";
import {
  RelatoriosPorAno,
  type DocumentoDoAno,
} from "@/components/relatorios-por-ano";
import { PatrocinioBone } from "@/components/patrocinio-bone";

declare global {
  interface Window {
    PV_ANOS?: ContasEmPormenor[];
    PV_RELATORIOS?: DocumentoDoAno[] | null;
    PVMontarPainel?: (onde: ParentNode, rota: string) => void;
  }
}

let raiz: Root | null = null;
let raizRelatorios: Root | null = null;
let raizBone: Root | null = null;

// Dentro da pré-visualização as âncoras e as imagens têm outros endereços.
function acertar(caixa: HTMLElement, rota: string) {
  caixa.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    const alvo = a.getAttribute("href")!.slice(1);
    if (alvo === rota) return;
    a.setAttribute("data-ancora", alvo);
    a.setAttribute("href", "#" + rota);
  });
  caixa.querySelectorAll('image[href^="/"]').forEach((im) => {
    im.setAttribute("href", im.getAttribute("href")!.slice(1));
  });
}

window.PVMontarPainel = (onde, rota) => {
  // O bloco do Boné Companha (página Apoiar): o boné desenhado só existe
  // com o componente a correr, por isso monta-se o verdadeiro.
  raizBone?.unmount();
  raizBone = null;
  const caixaBone = onde.querySelector<HTMLElement>("#bone-companha > .grid");
  if (caixaBone) {
    const novo = document.createElement("div");
    caixaBone.replaceWith(novo);
    raizBone = createRoot(novo);
    raizBone.render(<PatrocinioBone />);
  }

  raizRelatorios?.unmount();
  raizRelatorios = null;
  const caixaRelatorios = onde.querySelector<HTMLElement>(
    "[data-pv-relatorios]",
  );
  const documentos = window.PV_RELATORIOS;
  if (caixaRelatorios && documentos?.length) {
    caixaRelatorios.textContent = "";
    raizRelatorios = createRoot(caixaRelatorios);
    raizRelatorios.render(<RelatoriosPorAno documentos={documentos} />);
  }

  raiz?.unmount();
  raiz = null;
  const caixa = onde.querySelector<HTMLElement>("[data-pv-painel]");
  const anos = window.PV_ANOS;
  if (!caixa || !anos?.length) return;
  caixa.textContent = "";
  raiz = createRoot(caixa);
  raiz.render(<PainelEmPormenor anos={anos} />);
  new MutationObserver(() => acertar(caixa, rota)).observe(caixa, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["href"],
  });
};
