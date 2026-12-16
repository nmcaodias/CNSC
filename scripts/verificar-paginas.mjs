// Arranca o site já construído (`npm run build`) e confirma que cada página
// do mapa do site abre, que os redirecionamentos funcionam e que a API do
// pedido de adesão responde (e recusa pedidos que não vêm do site). Sai com
// erro se alguma coisa falhar.
//
//   npm run build && npm run verificar

import { spawn } from "node:child_process";

const PORTA = process.env.PORTA ?? "3100";
const BASE = `http://127.0.0.1:${PORTA}`;

// Num grupo de processos próprio, para o poder desligar por inteiro no fim.
const servidor = spawn("node_modules/.bin/next", ["start", "-p", PORTA], {
  stdio: ["ignore", "ignore", "inherit"],
  env: { ...process.env, NODE_ENV: "production" },
  detached: true,
});
const desligar = () => {
  try {
    process.kill(-servidor.pid, "SIGTERM");
  } catch {
    // Já tinha terminado.
  }
};

const falhas = [];
const ok = (msg) => console.log(`  ✓ ${msg}`);
const falha = (msg) => {
  falhas.push(msg);
  console.log(`  ✗ ${msg}`);
};

async function esperarPeloServidor() {
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(BASE);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  throw new Error("O servidor não arrancou em 60 segundos.");
}

async function pagina(caminho) {
  const r = await fetch(BASE + caminho);
  const html = await r.text();
  if (r.status !== 200) return falha(`${caminho} respondeu ${r.status}`);
  if (!/<h1[\s>]/.test(html)) return falha(`${caminho} não tem título (h1)`);
  ok(caminho);
}

async function redireciona(origem, destino) {
  const r = await fetch(BASE + origem, { redirect: "manual" });
  const para = r.headers.get("location") ?? "";
  if (r.status >= 300 && r.status < 400 && para.endsWith(destino))
    ok(`${origem} → ${destino}`);
  else falha(`${origem} devia ir para ${destino} (${r.status} ${para})`);
}

async function estado(caminho, esperado, opcoes) {
  const r = await fetch(BASE + caminho, opcoes);
  if (r.status === esperado) ok(`${caminho} responde ${esperado}`);
  else falha(`${caminho} respondeu ${r.status}, esperado ${esperado}`);
}

try {
  await esperarPeloServidor();

  console.log("\nPáginas do mapa do site");
  const mapa = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const caminhos = [...mapa.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  );
  if (caminhos.length < 10)
    falha(`o mapa do site só tem ${caminhos.length} páginas`);
  for (const c of caminhos) await pagina(c);

  console.log("\nRedirecionamentos");
  await redireciona("/relatorios-e-contas", "/transparencia");
  await redireciona("/competicao/botes", "/o-clube#botes");

  console.log("\nOutros");
  await estado("/robots.txt", 200);
  await estado("/pagina-que-nao-existe", 404);

  console.log("\nPedido de adesão");
  const json = { "Content-Type": "application/json" };
  // Sem cabeçalho Origin (não vem do site): recusado.
  await estado("/api/adesao", 403, {
    method: "POST",
    headers: json,
    body: JSON.stringify({}),
  });
  // Do site, com o bilhete do formulário pedido há mais de 3 segundos:
  // chega à validação e recusa o pedido vazio.
  const bilhete = await fetch(`${BASE}/api/formulario?f=adesao`);
  const { token } = await bilhete.json();
  if (bilhete.status === 200 && token) ok("/api/formulario dá o bilhete");
  else falha(`/api/formulario respondeu ${bilhete.status}, sem bilhete`);
  await new Promise((r) => setTimeout(r, 3500));
  await estado("/api/adesao", 422, {
    method: "POST",
    headers: { ...json, Origin: BASE },
    body: JSON.stringify({ token }),
  });
} catch (e) {
  falha(String(e));
} finally {
  desligar();
}

if (falhas.length) {
  console.error(`\n${falhas.length} verificação(ões) falharam.`);
  process.exit(1);
}
console.log("\nTudo certo.");
process.exit(0);
