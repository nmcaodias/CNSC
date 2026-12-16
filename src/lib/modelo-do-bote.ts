/**
 * O modelo desenhado de um bote baleeiro e do cafre: só geometria, sem
 * ecrã. Entrega os polígonos já projetados e pintados; quem desenha é
 * `src/components/modelos-dos-botes.tsx`.
 *
 * São modelos esquemáticos feitos a partir das fotografias do clube, não
 * levantamentos. O casco é uma superfície simples (comprimento, boca e
 * pontal), cortada em faces; cada face sabe a que zonas pertence (quilha,
 * cavernas, borda, popa, proa), para se poder realçar onde foi a obra.
 *
 * As cores são as dos botes do clube: casco branco, cinta azul entre dois
 * frisos encarnados, borda e interior cor-de-rosa. O cafre pinta-se da
 * mesma maneira, com outro casco: mais curto e, em proporção, mais largo e
 * mais alto.
 */

export type P3 = [number, number, number];
type P2 = [number, number];

/** Cores lidas das fotografias. */
export const TOM = {
  casco: "#f7f7f4",
  cinta: "#1d5fc2",
  friso: "#d4262c",
  borda: "#f29bb0",
  dentro: "#f3aaa2",
  banco: "#f6bcc6",
  madeira: "#b0703c",
  vela: "#f3f1ea",
  realce: "#ff9f1c",
  sombra: "#1d2b36",
} as const;

type Faixa = "casco" | "cinta" | "friso" | "borda" | "banco";
type Face = { p: P3[]; tipo: Faixa; n: P3; zonas: string[] };
type Superficie = (x: number, t: number, lado: number) => P3;

const rgb = (hex: string): P3 => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];
const hex = (c: P3) =>
  `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

/** Mistura duas cores: `parte` (de 0 a 1) da primeira, o resto da segunda. */
export const misturar = (a: string, parte: number, b: string): string => {
  const x = rgb(a);
  const y = rgb(b);
  return hex([0, 1, 2].map((i) => x[i] * parte + y[i] * (1 - parte)) as P3);
};

/**
 * O casco: meio comprimento 1, `mb` de meia boca e `pt` de pontal. `x` vai
 * da popa (-1) à proa (1), `t` da quilha (0) à borda (1).
 */
const forma =
  (k: number, mb: number, pt: number): Superficie =>
  (x, t, lado) => {
    const b = mb * Math.pow(Math.max(0, 1 - x * x), 0.7);
    const zs = pt * (1 + 0.5 * x * x);
    const zk = zs * Math.pow(Math.abs(x), 7);
    return [
      k * x,
      k * lado * b * Math.pow(t, 0.55),
      k * (zk + (zs - zk) * Math.pow(t, 1.5)),
    ];
  };

const TS = [0, 0.15, 0.3, 0.45, 0.6, 0.71, 0.74, 0.84, 0.93, 0.97, 1];

function malha(
  sup: Superficie,
  faixa: (j: number) => Faixa,
  bancos: number[],
): Face[] {
  const N = 28;
  const M = TS.length - 1;
  const faces: Face[] = [];
  const face = (p: P3[], tipo: Faixa, fora: P3, zonas: string[] = []) => {
    const u = [p[2][0] - p[0][0], p[2][1] - p[0][1], p[2][2] - p[0][2]];
    const v = [p[3][0] - p[1][0], p[3][1] - p[1][1], p[3][2] - p[1][2]];
    let n: P3 = [
      u[1] * v[2] - u[2] * v[1],
      u[2] * v[0] - u[0] * v[2],
      u[0] * v[1] - u[1] * v[0],
    ];
    const comprimento = Math.hypot(n[0], n[1], n[2]) || 1;
    n = n.map((c) => c / comprimento) as P3;
    if (n[0] * fora[0] + n[1] * fora[1] + n[2] * fora[2] < 0)
      n = n.map((c) => -c) as P3;
    faces.push({ p, tipo, n, zonas: zonas.filter(Boolean) });
  };
  for (const lado of [-1, 1])
    for (let i = 0; i < N; i++)
      for (let j = 0; j < M; j++) {
        const x0 = -1 + (2 * i) / N;
        const x1 = -1 + (2 * (i + 1)) / N;
        face(
          [
            sup(x0, TS[j], lado),
            sup(x1, TS[j], lado),
            sup(x1, TS[j + 1], lado),
            sup(x0, TS[j + 1], lado),
          ],
          faixa(j),
          [0, lado, -0.3],
          [
            "casco",
            j >= 5 ? "borda" : "",
            j < 2 ? "quilha" : "",
            i % 2 === 0 && j < 5 ? "cavernas" : "",
            x1 <= -0.7 ? "popa" : "",
            x0 >= 0.7 ? "proa" : "",
          ],
        );
      }
  for (const x of bancos)
    face(
      [
        sup(x - 0.03, 0.8, -0.97),
        sup(x + 0.03, 0.8, -0.97),
        sup(x + 0.03, 0.8, 0.97),
        sup(x - 0.03, 0.8, 0.97),
      ],
      "banco",
      [0, 0, 1],
    );
  for (const [a, b] of [
    [-1, -0.84],
    [0.8, 1],
  ])
    face(
      [sup(a, 0.93, -1), sup(b, 0.93, -1), sup(b, 0.93, 1), sup(a, 0.93, 1)],
      "banco",
      [0, 0, 1],
      [a < 0 ? "popa" : "proa"],
    );
  return faces;
}

function linhaDeAgua(k: number, mb: number): P3[] {
  const p: P3[] = [];
  for (let i = 0; i <= 28; i++) {
    const x = -1 + i / 14;
    p.push([k * x, k * mb * Math.pow(Math.max(0, 1 - x * x), 0.7), 0]);
  }
  return [
    ...p,
    ...p
      .slice()
      .reverse()
      .map((q): P3 => [q[0], -q[1], 0]),
  ];
}

type Casco = { k: number; S: Superficie; malha: Face[]; agua: P3[] };

const casco = (k: number, mb: number, pt: number, bancos: number[]): Casco => {
  const S = forma(k, mb, pt);
  const faixa = (j: number): Faixa =>
    j < 5 ? "casco" : j === 5 || j === 8 ? "friso" : j < 8 ? "cinta" : "borda";
  return { k, S, malha: malha(S, faixa, bancos), agua: linhaDeAgua(k, mb) };
};

/** Um bote de 11,6 m por 1,95 m: meia boca 0,17 e pontal 0,13. */
const BOTE = casco(1, 0.17, 0.13, [-0.6, -0.33, -0.06, 0.21, 0.48]);
/** O cafre: mais curto e, em proporção, mais largo e mais alto. */
const CAFRE = casco(0.6, 0.25, 0.19, [-0.5, -0.17, 0.16, 0.48]);

/** A câmara de lado; `VISTAS` traz as outras. */
export const DE_LADO = 0.3;
export const VISTAS: [nome: string, elevacao: number][] = [
  ["De lado", DE_LADO],
  ["A três quartos", 0.62],
  ["De cima", 1.5708],
];

const n = (v: number, casas = 3) => {
  const s = v.toFixed(casas);
  return Number(s) === 0 ? "0" : s;
};
const pontos = (q: (P2 | P3)[]) =>
  q.map((p) => `${n(p[0])},${n(p[1])}`).join(" ");
export const matriz = (v: number[]) =>
  `matrix(${v.map((k) => n(k, 4)).join(" ")})`;

/** A largura de uma letra pintada no casco, em partes do seu tamanho. */
const larguraDaLetra = (letra: string) =>
  letra === " " || letra === "." || letra === "I"
    ? 0.36
    : letra === "M" || letra === "W"
      ? 0.92
      : 0.72;

type Letra = { letra: string; tamanho: number; x: number; t: number };

/** Reparte um texto ao longo do casco, centrado em `xc`, à altura `t`. */
function dispor(
  partes: [texto: string, tamanho: number][],
  xc: number,
  t: number,
  k: number,
) {
  const letras: (Letra & { w: number })[] = [];
  let largura = 0;
  for (const [texto, tamanho] of partes)
    for (const letra of texto) {
      const w = (tamanho * larguraDaLetra(letra)) / k;
      letras.push({ letra, tamanho, t, w, x: 0 });
      largura += w;
    }
  let x = xc - largura / 2;
  for (const l of letras) {
    l.x = x + l.w / 2;
    x += l.w;
  }
  return { letras, x0: xc - largura / 2, x1: xc + largura / 2 };
}

export type DesenhoDoBote = {
  viewBox: string;
  agua: string;
  /** As faces do casco, das mais distantes para as mais próximas. */
  faces: { pontos: string; tinta: string }[];
  /** O plano de mediania: leme, mastro, velas e emblema. */
  plano: { transform: string; opacidade: number };
  cafre: boolean;
  velaRealcada: boolean;
  mastroRealcado: boolean;
  /** A tábua do nome e as letras só se veem de lado. */
  deLado: boolean;
  tabua: string;
  letras: { letra: string; tamanho: number; transform: string; cor: string }[];
};

/**
 * O desenho de uma embarcação. Projeção ortogonal: roda em torno do eixo
 * vertical (`angulo`) e inclina a câmara (`elevacao`: 0,3 de lado, 1,57 de
 * cima). `zona` são as zonas a realçar, separadas por espaços.
 */
export function desenharBote(
  embarcacao: { nome: string; registo: string; tipo: "bote" | "cafre" },
  angulo: number,
  elevacao: number,
  zona = "",
  grande = false,
): DesenhoDoBote {
  const alvo = zona.split(" ").filter(Boolean);
  const c = Math.cos(angulo);
  const s = Math.sin(angulo);
  const se = Math.sin(elevacao);
  const ce = Math.cos(elevacao);
  const proj = (p: P3): P3 => {
    const Y = p[0] * s + p[1] * c;
    return [p[0] * c - p[1] * s, -(Y * se + p[2] * ce), p[2] * se - Y * ce];
  };
  const G = embarcacao.tipo === "cafre" ? CAFRE : BOTE;
  const cafre = G.k < 1;
  const zoom = cafre && grande ? 0.72 : 1;
  const topo = -(1.66 * ce + 0.55 * se) * zoom;
  const fundo = (0.22 * se + 0.08) * zoom;

  const faces = G.malha
    .map((f) => {
      const q = f.p.map(proj);
      const normal = [f.n[0] * c - f.n[1] * s, f.n[0] * s + f.n[1] * c, f.n[2]];
      const fora = normal[2] * se - normal[1] * ce > 0;
      const luz =
        (normal[0] * -0.35 + normal[1] * -0.45 + normal[2] * 0.82) *
        (fora ? 1 : -1);
      const toca = alvo.some(
        (z) => f.zonas.includes(z) && (fora || z !== "casco"),
      );
      const base = toca
        ? TOM.realce
        : f.tipo === "banco"
          ? TOM.banco
          : fora
            ? TOM[f.tipo]
            : TOM.dentro;
      return {
        pontos: pontos(q),
        profundidade: (q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4,
        tinta: misturar(
          base,
          Math.round(100 * (0.72 + 0.28 * Math.max(0, luz))) / 100,
          TOM.sombra,
        ),
      };
    })
    .sort((x, y) => x.profundidade - y.profundidade)
    .map(({ pontos, tinta }) => ({ pontos, tinta }));

  // A matrícula à proa e a tábua do nome à popa, pintadas sobre o casco:
  // cada letra assenta na superfície e segue a linha do bote.
  const reg = embarcacao.registo.split("-");
  const matricula = dispor(
    [
      [reg[0] ?? "", 0.024],
      [" ", 0.02],
      [reg[1] ?? "", 0.046],
      [" ", 0.02],
      [reg[2] ?? "", 0.024],
    ],
    0.76,
    0.42,
    G.k,
  );
  const escrito = embarcacao.nome.replace("São ", "S. ").toUpperCase();
  const soma = [...escrito].reduce((t, l) => t + larguraDaLetra(l), 0);
  const nome = dispor(
    [[escrito, Math.min(cafre ? 0.021 : 0.026, 0.46 / (soma || 1))]],
    -0.62,
    0.79,
    G.k,
  );
  const assentar = (l: Letra, cor: string) => {
    const e = 0.01;
    const p = proj(G.S(l.x, l.t, -1));
    const pa = proj(G.S(l.x + e, l.t, -1));
    const pb = proj(G.S(l.x - e, l.t, -1));
    const q1 = G.S(l.x, l.t + e, -1);
    const q0 = G.S(l.x, l.t - e, -1);
    const u1 = proj(q1);
    const u0 = proj(q0);
    const gi = Math.hypot(q1[0] - q0[0], q1[1] - q0[1], q1[2] - q0[2]) || 1;
    return {
      letra: l.letra,
      tamanho: l.tamanho,
      cor,
      transform: matriz([
        (pa[0] - pb[0]) / (2 * e * G.k),
        (pa[1] - pb[1]) / (2 * e * G.k),
        -(u1[0] - u0[0]) / gi,
        -(u1[1] - u0[1]) / gi,
        p[0],
        p[1],
      ]),
    };
  };
  const tabua: P3[] = [];
  const largura = nome.x1 - nome.x0 + 0.04;
  for (let i = 0; i <= 8; i++)
    tabua.push(proj(G.S(nome.x0 - 0.02 + (largura * i) / 8, 0.925, -1)));
  for (let i = 8; i >= 0; i--)
    tabua.push(proj(G.S(nome.x0 - 0.02 + (largura * i) / 8, 0.745, -1)));

  return {
    viewBox: `${n(-1.25 * zoom)} ${n(topo)} ${n(2.5 * zoom)} ${n(fundo - topo)}`,
    agua: pontos(G.agua.map(proj)),
    faces,
    plano: {
      transform: matriz([c * G.k, -s * se * G.k, 0, -ce * G.k, 0, 0]),
      opacidade: alvo.length > 0 && !alvo.includes("vela") ? 0.22 : 1,
    },
    cafre,
    velaRealcada: alvo.includes("vela"),
    mastroRealcado: alvo.includes("mastro"),
    deLado: elevacao <= 1,
    tabua: pontos(tabua),
    letras: [
      ...nome.letras.map((l) => assentar(l, TOM.cinta)),
      ...matricula.letras.map((l) => assentar(l, TOM.sombra)),
    ].filter((l) => l.letra.trim()),
  };
}

/** Projeção da Casa dos Botes, sempre com a câmara de lado. */
export function projecaoDaCasa(angulo: number) {
  const c = Math.cos(angulo);
  const s = Math.sin(angulo);
  const se = Math.sin(DE_LADO);
  const ce = Math.cos(DE_LADO);
  const proj = (p: P3): P2 => {
    const Y = p[0] * s + p[1] * c;
    return [p[0] * c - p[1] * s, -(Y * se + p[2] * ce)];
  };
  return { c, s, se, ce, proj, pontos: (q: P3[]) => pontos(q.map(proj)) };
}
