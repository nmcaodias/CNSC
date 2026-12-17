/**
 * O desenho do Boné Companha numa tela (canvas): copa de seis gomos, pala
 * pré-curvada e bordados mapeados na superfície. Roda ao arrastar.
 *
 * É uma maquete ilustrativa, desenhada à mão em 3D simples (projeção de
 * malhas, pintadas de trás para a frente), sem bibliotecas.
 */

export type Vista = "tres" | "lado" | "frente" | "tras";

type P3 = [number, number, number];
type P2 = [number, number];

/** A cor única do boné: azul Atlântico, interior da pala azul-mar. */
const COR = {
  copa: "#1f2a38",
  baixo: "#3f8293",
  linha: "#e6dfcf",
  fivela: "#b89a5c",
};

const VISTAS: Record<Vista, [number, number]> = {
  tres: [-0.95, 0.28],
  lado: [-1.57, 0.12],
  frente: [0, 0.22],
  tras: [3.14, 0.32],
};

const RX = 1;
const RZ = 1.08;
const H = 0.64;
const NLON = 120;
const NLAT = 22;

function ponto(lon: number, lat: number): P3 {
  const a = (lon * Math.PI) / 180;
  const b = (Math.max(0, lat) * Math.PI) / 180;
  const sb = Math.sin(b);
  const cb = Math.pow(Math.cos(b), 0.8);
  const alt = H * Math.pow(sb, 1.15) * (1 + 0.16 * Math.cos(a) * (1 - sb));
  return [RX * cb * Math.sin(a), alt, RZ * cb * Math.cos(a)];
}

function palaPonto(t: number, s: number): P3 {
  const a = (t * 76 * Math.PI) / 180;
  const comp = 0.62 * Math.pow(Math.cos(a), 0.42);
  return [
    RX * Math.sin(a) * (1 - 0.1 * s),
    -0.3 * t * t * s - 0.05 * s * s,
    RZ * Math.cos(a) + comp * s,
  ];
}

const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cruz = (a: P3, b: P3): P3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const norm = (v: P3): P3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const LUZ = norm([-0.55, 0.75, 0.55]);
const luzDe = (n: P3) =>
  Math.max(0, n[0] * LUZ[0] + n[1] * LUZ[1] + n[2] * LUZ[2]);

function tom(hex: string, k: number): string {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.round(Math.max(0, Math.min(255, c * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
const sombra = (hex: string, l: number) => tom(hex, 0.62 + 0.62 * l);
const PESPONTO = tom(COR.copa, 1.6);

type Item = { z: number; f: () => void };

/** Um bordado: a forma na cor da linha, com relevo e o riscado do ponto. */
function bordar(
  tela: HTMLCanvasElement,
  desenho: (g: CanvasRenderingContext2D) => void,
) {
  const g = tela.getContext("2d");
  if (!g) return;
  const { width: w, height: h } = tela;
  g.clearRect(0, 0, w, h);
  g.save();
  g.shadowColor = "rgba(0,0,0,.5)";
  g.shadowBlur = 3;
  g.shadowOffsetY = 2;
  g.fillStyle = COR.linha;
  desenho(g);
  g.restore();
  g.save();
  g.globalCompositeOperation = "source-atop";
  g.lineWidth = 1.3;
  for (const [cor, desvio] of [
    ["rgba(60,50,30,.22)", 0],
    ["rgba(255,255,255,.25)", 2],
  ] as const) {
    g.strokeStyle = cor;
    for (let x = -h + desvio; x < w; x += 4) {
      g.beginPath();
      g.moveTo(x, h);
      g.lineTo(x + h * 0.55, 0);
      g.stroke();
    }
  }
  g.restore();
}

function encaixar(
  g: CanvasRenderingContext2D,
  texto: string,
  x: number,
  y: number,
  max: number,
  fonte: (tamanho: number) => string,
  tamanho: number,
) {
  let t = tamanho;
  g.font = fonte(t);
  while (g.measureText(texto).width > max && t > 16) {
    t -= 2;
    g.font = fonte(t);
  }
  g.fillText(texto, x, y);
}

export type Bone = {
  /**
   * O que fica bordado no lado: um logótipo ou, sem ele, o nome. Sem os
   * dois, o lado fica liso (o boné da loja).
   */
  lado: (logo: HTMLImageElement | null, nome: string) => void;
  vista: (v: Vista) => void;
  destruir: () => void;
};

export function criarBone(
  tela: HTMLCanvasElement,
  aoMudarVista: (v: Vista | null) => void,
): Bone {
  const ctx = tela.getContext("2d");
  const familia = getComputedStyle(tela).fontFamily || "system-ui, sans-serif";
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let [yaw, pitch] = VISTAS.tres;
  let alvo: [number, number] | null = null;
  let largura = 0;
  let altura = 0;
  let esc = 1;
  let cx = 0;
  let cy = 0;
  let quadro = 0;

  const dFrente = document.createElement("canvas");
  dFrente.width = 720;
  dFrente.height = 300;
  const dLado = document.createElement("canvas");
  dLado.width = 420;
  dLado.height = 420;
  const dTras = document.createElement("canvas");
  dTras.width = 360;
  dTras.height = 120;

  bordar(dFrente, (g) => {
    g.textAlign = "center";
    g.font = `800 176px ${familia}`;
    g.fillText("CNSC", 360, 190);
    g.font = `700 30px ${familia}`;
    g.fillText("RIBEIRAS  ·  PICO", 360, 262);
  });
  bordar(dTras, (g) => {
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `800 72px ${familia}`;
    g.fillText("2001", 180, 62);
  });

  const rodar = ([x, y, z]: P3): P3 => {
    const cyw = Math.cos(yaw);
    const syw = Math.sin(yaw);
    const X = x * cyw + z * syw;
    let Z = -x * syw + z * cyw;
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const Y = y * cp - Z * sp;
    Z = y * sp + Z * cp;
    return [X, Y, Z];
  };
  const proj = (p: P3): P2 => {
    const f = 4.5 / (4.5 - p[2] * 0.6);
    return [cx + p[0] * esc * f, cy - p[1] * esc * f];
  };

  function poli(P: P2[], fill: string) {
    if (!ctx) return;
    ctx.beginPath();
    P.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.strokeStyle = fill;
    ctx.lineWidth = 1;
    ctx.fill();
    ctx.stroke();
  }

  /** Um triângulo da imagem do bordado, esticado sobre a copa. */
  function triImg(
    img: HTMLCanvasElement,
    p0: P2,
    p1: P2,
    p2: P2,
    u: [number, number, number],
    v: [number, number, number],
  ) {
    if (!ctx) return;
    const det = (u[1] - u[0]) * (v[2] - v[0]) - (u[2] - u[0]) * (v[1] - v[0]);
    if (!det) return;
    const a =
      ((p1[0] - p0[0]) * (v[2] - v[0]) - (p2[0] - p0[0]) * (v[1] - v[0])) / det;
    const b =
      ((p2[0] - p0[0]) * (u[1] - u[0]) - (p1[0] - p0[0]) * (u[2] - u[0])) / det;
    const c =
      ((p1[1] - p0[1]) * (v[2] - v[0]) - (p2[1] - p0[1]) * (v[1] - v[0])) / det;
    const d =
      ((p2[1] - p0[1]) * (u[1] - u[0]) - (p1[1] - p0[1]) * (u[2] - u[0])) / det;
    const e = p0[0] - a * u[0] - b * v[0];
    const f = p0[1] - c * u[0] - d * v[0];
    const mx = (p0[0] + p1[0] + p2[0]) / 3;
    const my = (p0[1] + p1[1] + p2[1]) / 3;
    const g = (p: P2): P2 => [
      p[0] + (p[0] - mx) * 0.05,
      p[1] + (p[1] - my) * 0.05,
    ];
    const [q0, q1, q2] = [g(p0), g(p1), g(p2)];
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(q0[0], q0[1]);
    ctx.lineTo(q1[0], q1[1]);
    ctx.lineTo(q2[0], q2[1]);
    ctx.closePath();
    ctx.clip();
    ctx.transform(a, c, b, d, e, f);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
  }

  function desenhar() {
    if (!ctx || !largura) return;
    const base = COR.copa;
    ctx.clearRect(0, 0, largura, altura);

    // Sombra de contacto.
    ctx.save();
    ctx.translate(cx, cy + esc * 0.34);
    ctx.scale(1, 0.2);
    const gr = ctx.createRadialGradient(0, 0, esc * 0.1, 0, 0, esc * 1.4);
    gr.addColorStop(0, "rgba(20,18,14,.3)");
    gr.addColorStop(1, "rgba(20,18,14,0)");
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(0, 0, esc * 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const itens: Item[] = [];
    const cima: Item[] = [];

    // Copa.
    for (let i = 0; i < NLON; i++)
      for (let j = 0; j < NLAT; j++) {
        const l0 = (i * 360) / NLON - 180;
        const l1 = ((i + 1) * 360) / NLON - 180;
        const b0 = (j * 90) / NLAT;
        const b1 = ((j + 1) * 90) / NLAT;
        const P = [
          ponto(l0, b0),
          ponto(l1, b0),
          ponto(l1, b1),
          ponto(l0, b1),
        ].map(rodar);
        const nl = norm(cruz(sub(P[1], P[0]), sub(P[3], P[0])));
        const z = (P[0][2] + P[1][2] + P[2][2] + P[3][2]) / 4;
        if (nl[2] > 0)
          itens.push({
            z,
            f: () => poli(P.map(proj), sombra(base, luzDe(nl))),
          });
        else if (Math.abs((l0 + l1) / 2) > 150)
          itens.push({ z: z - 2, f: () => poli(P.map(proj), tom(base, 0.32)) });
      }

    const pesponto = (pts: P3[], z: number) =>
      cima.push({
        z,
        f: () => {
          const p = pts.map(proj);
          ctx.save();
          ctx.setLineDash([3, 2.4]);
          ctx.lineWidth = 0.9;
          ctx.strokeStyle = PESPONTO;
          ctx.beginPath();
          p.forEach((q, k) =>
            k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]),
          );
          ctx.stroke();
          ctx.restore();
        },
      });

    // Costuras dos gomos, com pesponto duplo.
    for (const lon of [0, 60, -60, 120, -120, 180]) {
      for (let j = 0; j < NLAT; j += 2) {
        const b0 = (j * 90) / NLAT;
        const b1 = Math.min(90, ((j + 2) * 90) / NLAT);
        if (lon === 180 && b1 <= 24) continue;
        const m = rodar(ponto(lon, (b0 + b1) / 2));
        if (m[2] < -0.02) continue;
        const cs = Math.max(0.2, Math.cos((b0 * Math.PI) / 180));
        const a = rodar(ponto(lon, b0));
        const b = rodar(ponto(lon, b1));
        cima.push({
          z: m[2],
          f: () => {
            const p = proj(a);
            const q = proj(b);
            ctx.beginPath();
            ctx.moveTo(p[0], p[1]);
            ctx.lineTo(q[0], q[1]);
            ctx.strokeStyle = tom(base, 0.6);
            ctx.lineWidth = 1.6;
            ctx.stroke();
          },
        });
        for (const o of [-1.6, 1.6])
          pesponto(
            [rodar(ponto(lon + o / cs, b0)), rodar(ponto(lon + o / cs, b1))],
            m[2],
          );
      }
    }
    // Pesponto da fita, junto à base.
    for (let i = 0; i < NLON; i += 3) {
      const l0 = (i * 360) / NLON - 180;
      const l1 = ((i + 3) * 360) / NLON - 180;
      if (Math.abs(l0) > 150 || Math.abs(l1) > 150) continue;
      const m = rodar(ponto((l0 + l1) / 2, 3));
      if (m[2] >= 0) pesponto([rodar(ponto(l0, 3)), rodar(ponto(l1, 3))], m[2]);
    }
    // Ilhós bordados.
    for (const lon of [30, -30, 90, -90, 150, -150]) {
      const c = rodar(ponto(lon, 58));
      if (c[2] < 0.02) continue;
      cima.push({
        z: c[2],
        f: () => {
          const p = proj(c);
          const r = esc * 0.022;
          ctx.beginPath();
          ctx.ellipse(
            p[0],
            p[1],
            r,
            r * Math.max(0.45, Math.abs(Math.cos(pitch + 0.6))),
            0,
            0,
            Math.PI * 2,
          );
          ctx.fillStyle = tom(base, 1.55);
          ctx.fill();
          ctx.beginPath();
          ctx.ellipse(p[0], p[1], esc * 0.009, esc * 0.009, 0, 0, Math.PI * 2);
          ctx.fillStyle = tom(base, 0.35);
          ctx.fill();
        },
      });
    }
    // Botão no topo.
    const topo = rodar([0, H, 0]);
    cima.push({
      z: topo[2] + 0.1,
      f: () => {
        const p = proj(topo);
        const r = esc * 0.045;
        ctx.beginPath();
        ctx.ellipse(
          p[0],
          p[1],
          r,
          r * Math.max(0.35, Math.abs(Math.cos(pitch))),
          0,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = sombra(base, 0.75);
        ctx.fill();
      },
    });
    // Abertura de trás, fita e fivela de latão.
    {
      const arco: P3[] = [];
      for (let k = 0; k <= 20; k++) {
        const u = -1 + (2 * k) / 20;
        arco.push(
          ponto(180 + u * 24, 24 * Math.pow(Math.cos((u * Math.PI) / 2), 0.8)),
        );
      }
      const A = arco.map(rodar);
      const c = rodar(ponto(180, 10));
      if (c[2] > -0.1)
        cima.push({
          z: c[2] - 0.5,
          f: () => {
            poli(A.map(proj), tom(base, 0.3));
            poli(
              [ponto(160, 7), ponto(200, 7), ponto(200, 1), ponto(160, 1)]
                .map(rodar)
                .map(proj),
              sombra(base, 0.6),
            );
            const v = [
              ponto(184, 8.5),
              ponto(194, 8.5),
              ponto(194, 0),
              ponto(184, 0),
            ]
              .map(rodar)
              .map(proj);
            const gg = ctx.createLinearGradient(
              v[0][0],
              v[0][1],
              v[2][0],
              v[2][1],
            );
            gg.addColorStop(0, tom(COR.fivela, 1.35));
            gg.addColorStop(0.5, COR.fivela);
            gg.addColorStop(1, tom(COR.fivela, 0.7));
            ctx.beginPath();
            v.forEach((q, k) =>
              k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]),
            );
            ctx.closePath();
            ctx.fillStyle = gg;
            ctx.fill();
            poli(
              [
                ponto(186, 6.5),
                ponto(192, 6.5),
                ponto(192, 1.5),
                ponto(186, 1.5),
              ]
                .map(rodar)
                .map(proj),
              sombra(base, 0.55),
            );
          },
        });
    }

    // Bordados mapeados na copa.
    const decal = (
      img: HTMLCanvasElement,
      lonA: number,
      lonB: number,
      latA: number,
      latB: number,
      nu: number,
      nv: number,
    ) => {
      for (let i = 0; i < nu; i++)
        for (let j = 0; j < nv; j++) {
          const L = (k: number) => lonA + ((lonB - lonA) * k) / nu;
          const B = (k: number) => latB - ((latB - latA) * k) / nv;
          const Q = [
            ponto(L(i), B(j)),
            ponto(L(i + 1), B(j)),
            ponto(L(i + 1), B(j + 1)),
            ponto(L(i), B(j + 1)),
          ].map(rodar);
          const nl = norm(cruz(sub(Q[3], Q[0]), sub(Q[1], Q[0])));
          if (nl[2] <= 0.04) continue;
          const U = (k: number) => (img.width * k) / nu;
          const V = (k: number) => (img.height * k) / nv;
          cima.push({
            z: (Q[0][2] + Q[2][2]) / 2 + 0.02,
            f: () => {
              const p = Q.map(proj);
              triImg(
                img,
                p[0],
                p[1],
                p[2],
                [U(i), U(i + 1), U(i + 1)],
                [V(j), V(j), V(j + 1)],
              );
              triImg(
                img,
                p[0],
                p[2],
                p[3],
                [U(i), U(i + 1), U(i)],
                [V(j), V(j + 1), V(j + 1)],
              );
            },
          });
        }
    };
    decal(dFrente, -27, 27, 16, 46, 12, 6);
    decal(dLado, 78, 110, 6, 38, 8, 8);
    decal(dTras, 172, 188, 27, 34, 4, 2);

    // Pala: por cima na cor do boné, por baixo azul-mar.
    const NT = 30;
    const NS = 6;
    for (let i = 0; i < NT; i++)
      for (let j = 0; j < NS; j++) {
        const t0 = -1 + (2 * i) / NT;
        const t1 = -1 + (2 * (i + 1)) / NT;
        const P = [
          palaPonto(t0, j / NS),
          palaPonto(t1, j / NS),
          palaPonto(t1, (j + 1) / NS),
          palaPonto(t0, (j + 1) / NS),
        ].map(rodar);
        const nl = norm(cruz(sub(P[3], P[0]), sub(P[1], P[0])));
        const z = (P[0][2] + P[1][2] + P[2][2] + P[3][2]) / 4 - 0.06;
        const fill =
          nl[2] > 0
            ? sombra(base, luzDe(nl))
            : tom(COR.baixo, 0.75 + 0.35 * luzDe([-nl[0], -nl[1], -nl[2]]));
        itens.push({ z, f: () => poli(P.map(proj), fill) });
      }
    for (let i = 0; i < NT; i++) {
      const a = rodar(palaPonto(-1 + (2 * i) / NT, 1));
      const b = rodar(palaPonto(-1 + (2 * (i + 1)) / NT, 1));
      itens.push({
        z: (a[2] + b[2]) / 2 - 0.05,
        f: () => {
          const p = proj(a);
          const q = proj(b);
          ctx.beginPath();
          ctx.moveTo(p[0], p[1]);
          ctx.lineTo(q[0], q[1]);
          ctx.strokeStyle = tom(base, 0.5);
          ctx.lineWidth = 2.2;
          ctx.stroke();
        },
      });
    }
    // Oito linhas de pesponto na pala.
    if (rodar([0, 1, 0])[2] >= 0)
      for (let k = 1; k <= 8; k++) {
        const s = 0.1 + 0.105 * k;
        if (s > 0.97) break;
        const pts: P3[] = [];
        for (let i = 0; i <= NT; i++)
          pts.push(rodar(palaPonto(-0.98 + (1.96 * i) / NT, s)));
        itens.push({
          z: pts[NT >> 1][2] - 0.055,
          f: () => {
            const p = pts.map(proj);
            ctx.save();
            ctx.setLineDash([2.6, 2]);
            ctx.lineWidth = 0.8;
            ctx.strokeStyle = PESPONTO;
            ctx.beginPath();
            p.forEach((q, n) =>
              n ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]),
            );
            ctx.stroke();
            ctx.restore();
          },
        });
      }

    const ordenar = (l: Item[]) =>
      l.sort((a, b) => a.z - b.z).forEach((o) => o.f());
    ordenar(itens);
    ordenar(cima);
  }

  function medir() {
    if (!ctx) return;
    const r = tela.getBoundingClientRect();
    const d = window.devicePixelRatio || 1;
    largura = r.width;
    altura = r.height;
    tela.width = Math.round(largura * d);
    tela.height = Math.round(altura * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    esc = Math.min(largura, altura) * 0.3;
    cx = largura * 0.55;
    cy = altura * 0.55;
    desenhar();
  }

  function anima() {
    if (!alvo) return;
    const dy = Math.atan2(Math.sin(alvo[0] - yaw), Math.cos(alvo[0] - yaw));
    yaw += dy * 0.14;
    pitch += (alvo[1] - pitch) * 0.14;
    desenhar();
    if (Math.abs(dy) < 0.002 && Math.abs(alvo[1] - pitch) < 0.002) {
      alvo = null;
      return;
    }
    quadro = requestAnimationFrame(anima);
  }

  // Arrastar para rodar.
  let arrasto: { x: number; y: number; yaw: number; pitch: number } | null =
    null;
  const baixo = (e: PointerEvent) => {
    arrasto = { x: e.clientX, y: e.clientY, yaw, pitch };
    tela.setPointerCapture(e.pointerId);
    alvo = null;
    cancelAnimationFrame(quadro);
    aoMudarVista(null);
  };
  const mover = (e: PointerEvent) => {
    if (!arrasto) return;
    yaw = arrasto.yaw + (e.clientX - arrasto.x) * 0.01;
    pitch = Math.max(
      -0.05,
      Math.min(0.85, arrasto.pitch + (e.clientY - arrasto.y) * 0.006),
    );
    desenhar();
  };
  const largar = () => {
    arrasto = null;
  };
  tela.addEventListener("pointerdown", baixo);
  tela.addEventListener("pointermove", mover);
  tela.addEventListener("pointerup", largar);
  tela.addEventListener("pointercancel", largar);
  const observador = new ResizeObserver(medir);
  observador.observe(tela);

  return {
    lado(logo, nome) {
      bordar(dLado, (g) => {
        if (logo) {
          const r = Math.min(380 / logo.width, 380 / logo.height);
          const w = Math.max(1, Math.round(logo.width * r));
          const h = Math.max(1, Math.round(logo.height * r));
          const t = document.createElement("canvas");
          t.width = w;
          t.height = h;
          const tg = t.getContext("2d");
          if (!tg) return;
          tg.drawImage(logo, 0, 0, w, h);
          tg.globalCompositeOperation = "source-in";
          tg.fillStyle = COR.linha;
          tg.fillRect(0, 0, w, h);
          g.drawImage(t, 210 - w / 2, 210 - h / 2);
        } else if (nome) {
          g.textAlign = "center";
          g.textBaseline = "middle";
          encaixar(g, nome, 210, 210, 400, (s) => `700 ${s}px ${familia}`, 80);
        }
      });
      desenhar();
    },
    vista(v) {
      aoMudarVista(v);
      alvo = VISTAS[v];
      cancelAnimationFrame(quadro);
      if (reduzir) {
        [yaw, pitch] = alvo;
        alvo = null;
        desenhar();
      } else anima();
    },
    destruir() {
      cancelAnimationFrame(quadro);
      observador.disconnect();
      tela.removeEventListener("pointerdown", baixo);
      tela.removeEventListener("pointermove", mover);
      tela.removeEventListener("pointerup", largar);
      tela.removeEventListener("pointercancel", largar);
    },
  };
}
