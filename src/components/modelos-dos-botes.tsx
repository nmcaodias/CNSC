"use client";

/**
 * Os modelos desenhados: o bote baleeiro, o cafre e a Casa dos Botes.
 *
 * A geometria vem de `src/lib/modelo-do-bote.ts`; aqui só se desenha. Os
 * modelos grandes rodam ao arrastar e realçam a zona da obra por que o
 * visitante passa; os pequenos, dos cartões, estão parados.
 *
 * São esquemas feitos a partir das fotografias do clube, não levantamentos.
 */

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
  type SVGProps,
} from "react";
import {
  DE_LADO,
  desenharBote,
  matriz,
  misturar,
  projecaoDaCasa,
  TOM,
  type P3,
} from "@/lib/modelo-do-bote";

type Embarcacao = {
  nome: string;
  registo: string;
  vela: string;
  tipo: "bote" | "cafre";
};

/** O emblema da vela grande, em coordenadas próprias (y para baixo). */
function Emblema({ tipo }: { tipo: string }) {
  if (tipo === "cruz")
    return (
      <g transform="translate(-0.15,0.86) scale(1,-1)">
        {[0, 90, 180, 270].map((r) => (
          <path
            key={r}
            d="M-0.008,0 L-0.008,-0.1 L-0.034,-0.135 L0.034,-0.135 L0.008,-0.1 L0.008,0 Z"
            fill={TOM.friso}
            transform={`rotate(${r})`}
          />
        ))}
      </g>
    );
  if (tipo === "aguia")
    return (
      <g transform="translate(0.02,1.21) scale(0.27,-0.27) rotate(24)">
        <path
          d="M0,-0.03 C0.13,-0.09 0.3,-0.085 0.45,-0.02 L0.52,0.012 L0.462,0.012 L0.515,0.052 L0.448,0.036 L0.49,0.09 L0.425,0.056 L0.445,0.112 L0.39,0.066 Q0.36,0.09 0.335,0.062 Q0.305,0.086 0.275,0.058 Q0.245,0.08 0.215,0.052 Q0.185,0.072 0.155,0.046 Q0.12,0.062 0.09,0.038 Q0.05,0.05 0.02,0.03 L0,0.03 L-0.06,0.036 Q-0.1,0.056 -0.14,0.036 Q-0.18,0.058 -0.22,0.034 Q-0.26,0.054 -0.3,0.028 Q-0.34,0.048 -0.375,0.02 Q-0.415,0.038 -0.45,0.008 L-0.5,0.03 L-0.49,-0.006 L-0.565,0.012 L-0.53,-0.028 L-0.615,-0.02 L-0.56,-0.052 L-0.63,-0.066 L-0.565,-0.082 C-0.35,-0.125 -0.12,-0.1 0,-0.03 Z"
          fill="#d2364b"
        />
        <path
          d="M0.41,-0.04 L0.45,-0.02 L0.52,0.012 L0.462,0.012 L0.515,0.052 L0.448,0.036 L0.49,0.09 L0.425,0.056 L0.445,0.112 L0.39,0.066 Q0.392,0.01 0.41,-0.04 Z"
          fill="#7d2331"
        />
        <path
          d="M0.06,-0.03 L0.12,0.04 M0.13,-0.045 L0.2,0.048 M0.2,-0.055 L0.27,0.052 M0.27,-0.055 L0.33,0.056 M0.34,-0.05 L0.385,0.06 M-0.07,-0.035 L-0.13,0.035 M-0.15,-0.055 L-0.22,0.03 M-0.24,-0.07 L-0.31,0.025 M-0.33,-0.085 L-0.4,0.015 M-0.42,-0.092 L-0.48,0.012 M-0.5,-0.09 L-0.55,-0.01"
          fill="none"
          stroke="#f6c1c4"
          strokeWidth="0.007"
          strokeLinecap="round"
        />
        <path
          d="M-0.012,0.125 L-0.042,0.195 L-0.014,0.178 L-0.002,0.21 L0.012,0.178 L0.04,0.19 L0.016,0.125 Z"
          fill="#dc8a92"
        />
        <path
          d="M-0.028,0.018 Q-0.044,0.085 -0.006,0.145 Q0.034,0.085 0.026,0.018 Z"
          fill="#f4f0e9"
          stroke="#c4606a"
          strokeWidth="0.008"
          strokeLinejoin="round"
        />
        <path
          d="M0.02,0.1 Q0.05,0.108 0.047,0.138"
          fill="none"
          stroke="#7d2331"
          strokeWidth="0.01"
          strokeLinecap="round"
        />
      </g>
    );
  if (tipo === "ancora")
    return (
      <g transform="translate(-0.08,0.8) scale(1.25,-1.25) rotate(14)">
        <path
          d="M0,-0.1 V0.1 M-0.05,-0.055 H0.05 M-0.085,0.035 Q-0.07,0.105 0,0.105 Q0.07,0.105 0.085,0.035"
          fill="none"
          stroke="#4a3a34"
          strokeWidth="0.02"
          strokeLinecap="round"
        />
        <circle
          cx="0"
          cy="-0.118"
          r="0.018"
          fill="none"
          stroke="#4a3a34"
          strokeWidth="0.012"
        />
      </g>
    );
  if (tipo === "rosa-dos-ventos")
    return (
      <g transform="translate(0.05,1.08) scale(1,-1)">
        <circle
          cx="0"
          cy="0"
          r="0.034"
          fill="none"
          stroke="#2a2a2a"
          strokeWidth="0.006"
        />
        <path
          d="M0,-0.062 L0.012,-0.012 L0.062,0 L0.012,0.012 L0,0.062 L-0.012,0.012 L-0.062,0 L-0.012,-0.012 Z"
          fill={TOM.friso}
          stroke="#2a2a2a"
          strokeWidth="0.004"
        />
        {(
          [
            ["N", 0, -0.08],
            ["S", 0, 0.115],
            ["L", -0.1, 0.017],
            ["O", 0.1, 0.017],
          ] as const
        ).map(([letra, x, y]) => (
          <text
            key={letra}
            x={x}
            y={y}
            textAnchor="middle"
            fontSize="0.045"
            fontWeight="700"
            fill={TOM.sombra}
          >
            {letra}
          </text>
        ))}
      </g>
    );
  if (tipo === "municipio")
    return (
      <g transform="translate(-0.1,0.9) scale(1,-1)">
        <image
          href="/apoios/municipio-lajes-do-pico-claro.png"
          x="-0.3"
          y="-0.14"
          width="0.6"
          height="0.281"
          preserveAspectRatio="xMidYMid meet"
          style={{ mixBlendMode: "multiply" }}
        />
      </g>
    );
  return null;
}

/** O desenho de uma embarcação, parado no ângulo e na vista dados. */
export function DesenhoDoBote({
  embarcacao,
  angulo = -0.2,
  elevacao = DE_LADO,
  zona = "",
  grande = false,
  descricao,
  className = "",
  ...resto
}: {
  embarcacao: Embarcacao;
  angulo?: number;
  elevacao?: number;
  zona?: string;
  grande?: boolean;
  descricao: string;
  className?: string;
} & Omit<SVGProps<SVGSVGElement>, "viewBox" | "role">) {
  const d = desenharBote(embarcacao, angulo, elevacao, zona, grande);
  return (
    <svg
      {...resto}
      viewBox={d.viewBox}
      role="img"
      aria-label={descricao}
      className={`block h-auto w-full overflow-visible ${className}`}
    >
      <polygon points={d.agua} className="fill-tinta-400 opacity-30" />
      <g strokeWidth="0.004" strokeLinejoin="round">
        {d.faces.map((f, i) => (
          <polygon key={i} points={f.pontos} fill={f.tinta} stroke={f.tinta} />
        ))}
      </g>
      {/* Plano de mediania: leme, velas, carangueja, retranca e mastro. */}
      <g transform={d.plano.transform} opacity={d.plano.opacidade}>
        <g transform={d.cafre ? "scale(1,1.45)" : undefined}>
          <path
            d="M-1.002,0.2 L-1.012,0.258 L-1.044,0.258 L-1.042,0.225 Q-1.04,0.12 -1,0.05 Q-0.982,0.02 -0.955,0.016 L-0.925,0.03 Q-0.918,0.07 -0.935,0.112 Q-0.972,0.156 -1.002,0.2 Z"
            fill={TOM.casco}
            stroke="#8f9aa5"
            strokeWidth="0.004"
            strokeLinejoin="round"
          />
          <path
            d="M-1.002,0.2 L-1.012,0.258 L-1.044,0.258 L-1.042,0.225 Q-1.041,0.176 -1.032,0.135 L-0.954,0.135 Q-0.98,0.168 -1.002,0.2 Z"
            fill={TOM.cinta}
            stroke="#123f86"
            strokeWidth="0.004"
            strokeLinejoin="round"
          />
          <path
            d="M-0.994,0.18 l0.02,0.012 M-0.95,0.124 l0.02,0.014"
            fill="none"
            stroke="#2b2b2b"
            strokeWidth="0.007"
            strokeLinecap="round"
          />
          <line
            x1="-1.04"
            y1="0.252"
            x2="-0.79"
            y2="0.272"
            stroke={TOM.cinta}
            strokeWidth="0.013"
            strokeLinecap="round"
          />
        </g>
        <g
          fill={d.velaRealcada ? TOM.realce : TOM.vela}
          stroke="#c9c4b6"
          strokeWidth="0.006"
          strokeLinejoin="round"
        >
          <polygon points="0.4,0.3 0.4,1.02 0.12,1.62 -1.08,0.36" />
          <polygon
            points={
              d.cafre ? "1,0.3 0.43,1.05 0.5,0.36" : "1,0.22 0.43,1.05 0.5,0.33"
            }
          />
        </g>
        <g stroke={TOM.madeira} strokeWidth="0.013" strokeLinecap="round">
          <line x1="0.4" y1="1.02" x2="0.12" y2="1.62" />
          <line x1="0.42" y1="0.3" x2="-1.08" y2="0.36" />
        </g>
        <line
          x1="0.42"
          y1={d.cafre ? "0.21" : "0.14"}
          x2="0.42"
          y2="1.12"
          stroke={d.mastroRealcado ? TOM.realce : TOM.madeira}
          strokeWidth="0.02"
          strokeLinecap="round"
        />
        <Emblema tipo={embarcacao.vela} />
      </g>
      {d.deLado && (
        <>
          <polygon
            points={d.tabua}
            fill="#fdfdfb"
            stroke="#16428a"
            strokeWidth="0.003"
            strokeLinejoin="round"
          />
          <g aria-hidden="true" fontWeight="700" textAnchor="middle">
            {d.letras.map((l, i) => (
              <text
                key={i}
                fontSize={l.tamanho}
                fill={l.cor}
                transform={l.transform}
              >
                {l.letra}
              </text>
            ))}
          </g>
        </>
      )}
    </svg>
  );
}

/** Arrastar para rodar, entre dois limites. */
function useRodar(inicio: number, min: number, max: number) {
  const [angulo, setAngulo] = useState(inicio);
  const [mexeu, setMexeu] = useState(false);
  const agarrado = useRef<number | null>(null);
  const eventos = {
    onPointerDown: (e: PointerEvent<SVGSVGElement>) => {
      agarrado.current = e.clientX;
      setMexeu(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent<SVGSVGElement>) => {
      const de = agarrado.current;
      if (de === null) return;
      agarrado.current = e.clientX;
      const dx = e.clientX - de;
      setAngulo((a) => Math.max(min, Math.min(max, a + dx * 0.008)));
    },
    onPointerUp: () => {
      agarrado.current = null;
    },
    onPointerCancel: () => {
      agarrado.current = null;
    },
  };
  return { angulo, setAngulo, mexeu, eventos };
}

const classeDeRodar = "cursor-grab touch-pan-y select-none";

/** O ângulo em que o modelo aparece, antes de alguém lhe mexer. */
const ANGULO_INICIAL = -0.2;
const MIN = -0.7;
const MAX = 0.7;

/**
 * O modelo grande de uma embarcação: roda ao arrastar e, enquanto ninguém
 * lhe toca, balança devagar. O balanço só corre com o modelo à vista e
 * respeita quem pediu menos movimento.
 */
export function ModeloDoBote({
  embarcacao,
  elevacao,
  zona,
}: {
  embarcacao: Embarcacao;
  elevacao: number;
  zona: string;
}) {
  const { angulo, setAngulo, mexeu, eventos } = useRodar(
    ANGULO_INICIAL,
    MIN,
    MAX,
  );
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (mexeu || !el) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches)
      return;
    const meio = (MIN + MAX) / 2;
    const amplitude = (MAX - MIN) / 4;
    // Começa no ângulo em que o modelo já está, para não dar um salto.
    const fase = Math.asin((ANGULO_INICIAL - meio) / amplitude);
    let quadro = 0;
    let anterior = 0;
    let tempo = 0;
    const passo = (t: number) => {
      // O tempo só anda com o modelo à vista: ao voltar, segue de onde ia.
      if (anterior) tempo += Math.min(t - anterior, 100);
      anterior = t;
      setAngulo(meio + amplitude * Math.sin(fase + tempo / 2600));
      quadro = requestAnimationFrame(passo);
    };
    const vigia = new IntersectionObserver(([entrada]) => {
      cancelAnimationFrame(quadro);
      anterior = 0;
      quadro = entrada.isIntersecting ? requestAnimationFrame(passo) : 0;
    });
    vigia.observe(el);
    return () => {
      vigia.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, [mexeu, setAngulo]);

  return (
    <DesenhoDoBote
      ref={svg}
      embarcacao={embarcacao}
      angulo={angulo}
      elevacao={elevacao}
      zona={zona}
      grande
      descricao={`Modelo esquemático do ${embarcacao.tipo === "cafre" ? "cafre" : "bote"} ${embarcacao.nome}. Arraste para rodar.`}
      className={classeDeRodar}
      {...eventos}
    />
  );
}

/**
 * A Casa dos Botes: edifício branco de empena, com faixa e rodapé azuis,
 * dois portões, janela no frontão, a lápide e o letreiro do clube. A
 * profundidade, as janelas laterais e a cor da cobertura são indicativas.
 */
export function DesenhoDaCasa({
  angulo = -0.35,
  zona = "",
  grande = false,
  descricao,
  className = "",
  ...resto
}: {
  angulo?: number;
  zona?: string;
  grande?: boolean;
  descricao: string;
  className?: string;
} & Omit<SVGProps<SVGSVGElement>, "viewBox" | "role">) {
  const alvo = zona.split(" ").filter(Boolean);
  const tem = (z: string) => alvo.includes(z);
  const { c, s, se, ce, proj, pontos } = projecaoDaCasa(angulo);
  const H = 0.7;
  const A = 1.12;
  const D = 1.5;
  const R = 0.12;
  const F = -D / 2;
  const L = 1 - R;

  const cor = (z: string, base: string) => (tem(z) ? TOM.realce : base);
  const tinta = (base: string) =>
    tem("paredes") ? misturar(TOM.realce, 0.45, base) : base;
  const frenteC = tinta("#fbfaf7");
  const ladoC = tinta("#e7e4db");
  const azul = TOM.cinta;
  const vidro = cor("janelas", "#7d8b95");
  const telha = cor("teto", "#c98a6e");
  const porta = cor(
    "porta",
    tem("interior") ? misturar(TOM.realce, 0.55, TOM.sombra) : azul,
  );

  const agua: P3[] = [
    [-1.25, F - 0.4, 0],
    [1.25, F - 0.4, 0],
    [1.25, D / 2 + 0.15, 0],
    [-1.25, D / 2 + 0.15, 0],
  ];
  const aguaDeLa: P3[] = [
    [-1.04, F, H - 0.017],
    [-1.04, D / 2, H - 0.017],
    [0, D / 2, A],
    [0, F, A],
  ];
  const aguaDeCa: P3[] = aguaDeLa.map(([x, y, z]) => [-x, y, z]);

  /** Um canto arredondado, em quatro faces; só as que se veem. */
  const canto = (cx: number, t0: number, chave: string) => {
    const faces: ReactNode[] = [];
    for (let i = 0; i < 4; i++) {
      const a = t0 + (i * Math.PI) / 8;
      const b = a + Math.PI / 8;
      const nx = Math.cos((a + b) / 2);
      const ny = Math.sin((a + b) / 2);
      if (-nx * s - ny * c <= 0) continue;
      const p = (t: number, z: number): P3 => [
        cx + R * Math.cos(t),
        F + R + R * Math.sin(t),
        z,
      ];
      const q = (z0: number, z1: number) =>
        pontos([p(a, z0), p(b, z0), p(b, z1), p(a, z1)]);
      const base = misturar(
        nx > 0 ? ladoC : tinta("#d3cfc4"),
        Math.round(100 * Math.abs(nx)) / 100,
        frenteC,
      );
      faces.push(
        <g key={`${chave}-${i}`} strokeWidth="0.004">
          <polygon points={q(0, H)} fill={base} stroke={base} />
          <polygon points={q(0, 0.07)} fill={azul} stroke={azul} />
          <polygon points={q(0.63, 0.69)} fill={azul} stroke={azul} />
        </g>,
      );
    }
    return faces;
  };

  /** Sem os restos das contas com décimas: 0.457, não 0.45699999. */
  const r = (v: number) => Number(v.toFixed(3));
  const janela = (x: number, z: number) => (
    <g key={`${x}-${z}`}>
      <rect
        x={r(x - 0.1)}
        y={z}
        width="0.2"
        height="0.17"
        fill={vidro}
        stroke="#ffffff"
        strokeWidth="0.016"
      />
      <path
        d={`M${x},${z} V${r(z + 0.17)} M${r(x - 0.1)},${r(z + 0.057)} H${r(x + 0.1)} M${r(x - 0.1)},${r(z + 0.113)} H${r(x + 0.1)}`}
        stroke="#ffffff"
        strokeWidth="0.008"
        fill="none"
      />
    </g>
  );
  const portao = (x: number, w: number, folhas: number) => (
    <g key={x}>
      <rect
        x={x}
        y="0"
        width={w}
        height="0.56"
        fill={porta}
        stroke="#16428a"
        strokeWidth="0.012"
      />
      {Array.from({ length: folhas - 1 }, (_, i) => (
        <line
          key={i}
          x1={r(x + (w * (i + 1)) / folhas)}
          y1="0"
          x2={r(x + (w * (i + 1)) / folhas)}
          y2="0.56"
          stroke="#16428a"
          strokeWidth="0.007"
        />
      ))}
    </g>
  );
  const banco = (x: number, w: number) => (
    <g key={x}>
      <rect x={x} y="0.13" width={w} height="0.02" fill="#2f4a45" />
      <rect x={x} y="0.21" width={w} height="0.03" fill="#2f4a45" />
      <rect x={r(x + 0.05)} y="0" width="0.012" height="0.13" fill="#26302e" />
      <rect
        x={r(x + w - 0.062)}
        y="0"
        width="0.012"
        height="0.13"
        fill="#26302e"
      />
    </g>
  );

  const o1 = proj([0, F, 0]);
  const o2 = proj([1, 0, 0]);

  return (
    <svg
      {...resto}
      viewBox={grande ? "-1.45 -1.45 2.9 1.95" : "-1.45 -1.66 2.9 2.23"}
      role="img"
      aria-label={descricao}
      className={`block h-auto w-full overflow-visible ${className}`}
    >
      <polygon points={pontos(agua)} className="fill-tinta-400 opacity-30" />
      {(A - H) * s * ce + se > 0 && (
        <polygon
          points={pontos(aguaDeLa)}
          fill={misturar(telha, 0.78, TOM.sombra)}
        />
      )}
      {/* A parede do lado, com as três janelas. */}
      <g transform={matriz([-s, -c * se, 0, -ce, o2[0], o2[1]])}>
        <rect
          x={r(F + R)}
          y="0"
          width={r(D - R)}
          height={H}
          fill={ladoC}
          stroke="#cfcabd"
          strokeWidth="0.005"
        />
        {[-0.3, 0.1, 0.5].map((y) => janela(y, 0.4))}
      </g>
      <polygon
        points={pontos(aguaDeCa)}
        fill={telha}
        stroke={misturar(telha, 0.7, TOM.sombra)}
        strokeWidth="0.006"
        strokeLinejoin="round"
      />
      {canto(-1 + R, Math.PI, "esquerdo")}
      {canto(1 - R, -Math.PI / 2, "direito")}
      {/* A frente: empena, faixas azuis, letreiro, portões, lápide e bancos. */}
      <g transform={matriz([c, -s * se, 0, -ce, o1[0], o1[1]])}>
        <polygon
          points={`${-L},${H} 0,${A} ${L},${H}`}
          fill={frenteC}
          stroke="#cfcabd"
          strokeWidth="0.005"
          strokeLinejoin="round"
        />
        <rect x={-L} y="0" width={2 * L} height={H} fill={frenteC} />
        <rect x={-L} y="0" width={2 * L} height="0.07" fill={azul} />
        <rect x={-L} y="0.63" width={2 * L} height="0.06" fill={azul} />
        <rect x="-0.8" y="0.07" width="0.025" height="0.56" fill={azul} />
        <rect x="0.8" y="0.07" width="0.025" height="0.56" fill={azul} />
        <rect x="-0.3" y="0.626" width="0.72" height="0.068" fill="#fdfdfb" />
        <g transform="translate(0.06,0.642) scale(1,-1)" aria-hidden="true">
          <text
            textAnchor="middle"
            fontSize="0.046"
            fontWeight="700"
            fontFamily="Georgia, 'Times New Roman', serif"
            fill={azul}
            textLength="0.66"
            lengthAdjust="spacingAndGlyphs"
          >
            CLUBE NAUTICO DE SANTA CRUZ
          </text>
        </g>
        {portao(-0.56, 0.56, 4)}
        {portao(0.26, 0.44, 3)}
        <rect
          x="0.07"
          y="0.4"
          width="0.12"
          height="0.14"
          fill="#d8d6cf"
          stroke="#a9a59a"
          strokeWidth="0.005"
        />
        <rect
          x="0.03"
          y="0.27"
          width="0.2"
          height="0.09"
          fill="#f4f1e6"
          stroke={azul}
          strokeWidth="0.014"
        />
        {janela(0.02, 0.8)}
        {banco(-0.93, 0.42)}
        {banco(-0.02, 0.38)}
      </g>
    </svg>
  );
}

/** O modelo grande da Casa dos Botes, que roda ao arrastar. */
export function ModeloDaCasa({ zona }: { zona: string }) {
  const { angulo, eventos } = useRodar(-0.35, -0.85, -0.1);
  return (
    <DesenhoDaCasa
      angulo={angulo}
      zona={zona}
      grande
      descricao="Modelo esquemático da Casa dos Botes: edifício branco de empena, com faixa e rodapé azuis, dois portões azuis, janela no frontão e o letreiro do clube. Arraste para rodar."
      className={classeDeRodar}
      {...eventos}
    />
  );
}
