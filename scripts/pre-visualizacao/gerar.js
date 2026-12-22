// Gera uma cópia estática e navegável do site (a correr em B) para publicar
// como página de pré-visualização: index.html + paginas/*.html + img/ + fontes/.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const path = require('path');

const B = process.env.PV_ORIGEM || 'http://localhost:3100';
const OUT = process.argv[2];
const VERSAO = process.argv[3] || '';
if (!OUT) throw new Error('uso: node gerar.js <pasta de saída> [versão]');

const rota = (p) => (p === '/' ? 'inicio' : p.replace(/^\/|\/$/g, '').replace(/\//g, '-'));

// Corre dentro da página: troca imagens e ligações por referências locais.
function transformar({ rotas, rotaAtual }) {
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
  const rotaDe = (p) => (p === '/' ? 'inicio' : p.replace(/^\/|\/$/g, '').replace(/\//g, '-'));
  const imagens = {};

  document.querySelectorAll('script, template, next-route-announcer, noscript, link, style').forEach((e) => { if (e.closest('body')) e.remove(); });

  document.querySelectorAll('img').forEach((img) => {
    const atual = img.currentSrc || img.src;
    if (!atual || atual.startsWith('data:')) return;
    const u = new URL(atual, location.href);
    let chave, pedido;
    if (u.pathname === '/_next/image') {
      const original = u.searchParams.get('url');
      // Duas larguras chegam: 640 e 1080 (uma das larguras do next.config).
      // A chave grande continua a terminar em 1200, como antes de o site
      // deixar de servir essa largura: as imagens já publicadas mantêm o nome.
      const grande = Number(u.searchParams.get('w')) > 640;
      chave = hash(original) + '-' + (grande ? 1200 : 640);
      pedido = '/_next/image?url=' + encodeURIComponent(original) + '&w=' + (grande ? 1080 : 640) + '&q=75';
    } else if (u.origin === location.origin) {
      chave = hash(u.pathname + u.search);
      pedido = u.pathname + u.search;
    } else return;
    imagens[chave] = pedido;
    img.setAttribute('src', 'PVIMG:' + chave + ':');
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
    img.style.backgroundImage = '';
    img.style.backgroundSize = '';
    img.style.backgroundPosition = '';
    img.style.backgroundRepeat = '';
  });

  // Imagens dentro de desenhos SVG (o emblema no pano do cafre, por exemplo).
  document.querySelectorAll('svg image').forEach((im) => {
    const atual = im.getAttribute('href') || im.getAttribute('xlink:href');
    if (!atual || atual.startsWith('data:')) return;
    const u = new URL(atual, location.href);
    if (u.origin !== location.origin) return;
    const chave = hash(u.pathname + u.search);
    imagens[chave] = u.pathname + u.search;
    im.removeAttribute('xlink:href');
    im.setAttribute('href', 'PVIMG:' + chave + ':');
  });

  document.querySelectorAll('iframe').forEach((f) => {
    const d = document.createElement('div');
    d.className = f.className;
    d.setAttribute('style', 'display:flex;align-items:center;justify-content:center;min-height:16rem;background:var(--color-tinta-50);color:var(--color-tinta-500);font-size:.9375rem;text-align:center;padding:1rem');
    d.textContent = 'Mapa: só aparece no site publicado.';
    f.replaceWith(d);
  });

  document.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) {
      a.setAttribute('data-ancora', href.slice(1));
      a.setAttribute('href', '#' + rotaAtual);
      return;
    }
    if (!href.startsWith('/')) return; // externas, mailto, webcal
    const u = new URL(href, location.origin);
    const r = rotaDe(u.pathname);
    if (rotas.includes(r)) {
      a.setAttribute('href', '#' + r);
      if (u.hash) a.setAttribute('data-ancora', u.hash.slice(1));
    } else {
      a.removeAttribute('href');
      a.setAttribute('title', 'Só funciona no site publicado');
      a.setAttribute('data-so-no-site', '');
    }
  });

  return { imagens };
}

const carregarTudo = async (p) => {
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    // Os carrosséis só carregam as fotografias que passam pelo ecrã.
    for (const pista of document.querySelectorAll('[data-carrossel-pista]')) {
      pista.scrollIntoView({ block: 'center' });
      pista.style.scrollSnapType = 'none';
      for (let x = 0; x <= pista.scrollWidth; x += 300) { pista.scrollLeft = x; await new Promise((r) => setTimeout(r, 120)); }
      pista.scrollLeft = 0;
      pista.style.scrollSnapType = '';
    }
    window.scrollTo(0, 0);
  });
  await p.waitForLoadState('networkidle');
  await p.waitForTimeout(300);
};

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  for (const d of ['paginas', 'img', 'fontes']) fs.mkdirSync(path.join(OUT, d), { recursive: true });

  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();

  // Páginas: as fixas e uma por notícia.
  await p.goto(B + '/noticias', { waitUntil: 'networkidle' });
  const noticias = await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="/noticias/"]')].map((a) => a.getAttribute('href')))]);
  const caminhos = ['/', '/o-clube', '/o-clube/historia', '/atividades', '/competicao/regatas', '/competicao/pesca', '/servicos', '/socios', '/socios/adesao', '/socios/quotas', '/apoiar', '/noticias', '/galeria', '/transparencia', '/contactos', '/privacidade', '/creditos', ...noticias];
  const rotas = caminhos.map(rota);

  const imagens = {};
  const paginas = [];
  let casca = null;
  let css = '';
  let painelAnos = null;
  let relatoriosDocs = null;

  for (const c of caminhos) {
    const res = await p.goto(B + c, { waitUntil: 'networkidle' });
    if (res.status() !== 200) throw new Error(c + ' respondeu ' + res.status());
    await carregarTudo(p);
    if (!casca) {
      casca = await p.evaluate(() => ({ html: document.documentElement.className, body: document.body.className, folhas: [...document.querySelectorAll('link[rel=stylesheet]')].map((l) => l.getAttribute('href')) }));
    }
    const titulo = await p.title();
    // O painel das contas em pormenor: guarda os dados que o componente
    // recebeu e marca onde ele está, para a pré-visualização o montar a sério.
    const anos = await p.evaluate(() => {
      for (const el of document.querySelectorAll('main *')) {
        const chave = Object.keys(el).find((k) => k.startsWith('__reactFiber$'));
        if (!chave) continue;
        for (let f = el[chave]; f; f = f.return) {
          const props = f.memoizedProps;
          if (typeof f.type !== 'function' || !props || !Array.isArray(props.anos) || !props.anos[0] || !props.anos[0].movimentos) continue;
          const nos = [];
          const apanhar = (g) => { for (let h = g; h; h = h.sibling) { if (h.stateNode instanceof Node) nos.push(h.stateNode); else apanhar(h.child); } };
          apanhar(f.child);
          if (!nos.length) return null;
          const caixa = document.createElement('div');
          caixa.setAttribute('data-pv-painel', '');
          caixa.style.display = 'contents';
          nos[0].before(caixa);
          nos.forEach((n) => caixa.appendChild(n));
          return props.anos;
        }
      }
      return null;
    });
    if (anos) painelAnos = anos;
    // Os relatórios por ano: o mesmo, para os botões dos anos funcionarem.
    const docs = await p.evaluate(() => {
      for (const el of document.querySelectorAll('main *')) {
        const chave = Object.keys(el).find((k) => k.startsWith('__reactFiber$'));
        if (!chave) continue;
        for (let f = el[chave]; f; f = f.return) {
          const props = f.memoizedProps;
          if (typeof f.type !== 'function' || !props || !Array.isArray(props.documentos) || !props.documentos[0] || props.documentos[0].ano === undefined) continue;
          const nos = [];
          const apanhar = (g) => { for (let h = g; h; h = h.sibling) { if (h.stateNode instanceof Node) nos.push(h.stateNode); else apanhar(h.child); } };
          apanhar(f.child);
          if (!nos.length) return null;
          const caixa = document.createElement('div');
          caixa.setAttribute('data-pv-relatorios', '');
          caixa.style.display = 'contents';
          nos[0].before(caixa);
          nos.forEach((n) => caixa.appendChild(n));
          return props.documentos;
        }
      }
      return null;
    });
    if (docs) relatoriosDocs = docs;
    const r = await p.evaluate(transformar, { rotas, rotaAtual: rota(c) });
    Object.assign(imagens, r.imagens);
    paginas.push({ rota: rota(c), titulo, corpo: await p.evaluate(() => document.body.innerHTML) });
  }

  // O menu do telemóvel só existe no HTML depois de aberto.
  const movel = await b.newContext({ ...devices['iPhone 14'] });
  const pm = await movel.newPage();
  await pm.goto(B + '/', { waitUntil: 'networkidle' });
  await pm.click('button[aria-controls="menu-movel"]');
  await pm.waitForSelector('#menu-movel');
  await pm.evaluate(transformar, { rotas, rotaAtual: 'inicio' });
  const menu = await pm.evaluate(() => document.getElementById('menu-movel').outerHTML);
  await movel.close();

  // CSS e os ficheiros que ele usa (tipos de letra).
  // Os endereços dentro do CSS são relativos à folha de onde vêm.
  const recursos = new Map();
  for (const f of casca.folhas) {
    let folha = await (await fetch(B + f)).text();
    const refs = [...new Set([...folha.matchAll(/url\(["']?([^)"']+)["']?\)/g)].map((m) => m[1]))].filter((u) => !u.startsWith('data:'));
    for (const u of refs) {
      const abs = new URL(u, B + f);
      const chaveFonte = path.basename(abs.pathname);
      if (!recursos.has(chaveFonte)) recursos.set(chaveFonte, null);
      let nome = recursos.get(chaveFonte);
      if (!nome) {
        nome = 'f' + String([...recursos.values()].filter(Boolean).length + 1).padStart(2, '0') + path.extname(chaveFonte);
        const res = await fetch(abs);
        if (!res.ok) throw new Error('recurso ' + abs + ' → ' + res.status);
        fs.writeFileSync(path.join(OUT, 'fontes', nome), Buffer.from(await res.arrayBuffer()));
        recursos.set(chaveFonte, nome);
      }
      folha = folha.split(u).join('fontes/' + nome);
    }
    css += folha + '\n';
  }
  fs.writeFileSync(path.join(OUT, 'site.css'), css);

  // Imagens.
  const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/svg+xml': 'svg' };
  const ficheiro = {};
  let bytes = 0;
  for (const [chave, pedido] of Object.entries(imagens)) {
    const res = await fetch(B + pedido, { headers: { Accept: 'image/jpeg,image/png' } });
    const tipo = (res.headers.get('content-type') || '').split(';')[0];
    if (!res.ok || !ext[tipo]) throw new Error('imagem ' + pedido + ' → ' + res.status + ' ' + tipo);
    const dados = Buffer.from(await res.arrayBuffer());
    bytes += dados.length;
    // O nome vem da própria imagem, não da ordem: assim só se republica o que mudou.
    ficheiro[chave] = 'img/' + chave + '.' + ext[tipo];
    fs.writeFileSync(path.join(OUT, ficheiro[chave]), dados);
  }
  const comImagens = (h) => h.replace(/PVIMG:([0-9a-f-]+):/g, (_, k) => ficheiro[k]);

  for (const pg of paginas) {
    fs.writeFileSync(path.join(OUT, 'paginas', pg.rota + '.html'),
      `<!DOCTYPE html>\n<html lang="pt-PT"><head><meta charset="utf-8"><title>${pg.titulo.replace(/</g, '&lt;')}</title></head><body>${comImagens(pg.corpo)}</body></html>\n`);
  }

  // O componente verdadeiro do painel, empacotado para correr na casca.
  let painel = '';
  if (painelAnos) {
    const raiz = path.join(__dirname, '..', '..');
    const { build } = await import('vite');
    const saida = await build({
      configFile: false,
      root: raiz,
      logLevel: 'error',
      resolve: { alias: [{ find: '@/content/fotos', replacement: path.join(__dirname, 'fotos-vazias.ts') }, { find: '@', replacement: path.join(raiz, 'src') }] },
      define: { 'process.env.NODE_ENV': '"production"' },
      oxc: { jsx: { runtime: 'automatic' } },
      build: { write: false, minify: true, lib: { entry: path.join(__dirname, 'painel.tsx'), formats: ['iife'], name: 'PVPainel' } },
    });
    const codigo = (Array.isArray(saida) ? saida[0] : saida).output[0].code;
    const seguro = (s) => s.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
    // Os componentes do Next (ligações, imagens) leem process.env no browser.
    painel = '<script>window.process = window.process || { env: {} };window.PV_ANOS = ' + seguro(JSON.stringify(painelAnos)) + ';window.PV_RELATORIOS = ' + seguro(JSON.stringify(relatoriosDocs)) + ';</script>\n<script>' + seguro(codigo) + '</script>';
    // A única imagem que os desenhos pedem pelo endereço do site.
    fs.mkdirSync(path.join(OUT, 'apoios'), { recursive: true });
    fs.copyFileSync(path.join(raiz, 'public/apoios/municipio-lajes-do-pico-claro.png'), path.join(OUT, 'apoios/municipio-lajes-do-pico-claro.png'));
  }

  const agora = new Intl.DateTimeFormat('pt-PT', { timeZone: 'Atlantic/Azores', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date());
  const modelo = fs.readFileSync(path.join(__dirname, 'casca.html'), 'utf8');
  fs.writeFileSync(path.join(OUT, 'index.html'), modelo
    .replace('__PAINEL__', () => painel)
    .replace('__HTML_CLASS__', casca.html)
    .replace('__BODY_CLASS__', casca.body)
    .replace('__QUANDO__', agora + (VERSAO ? ' · versão ' + VERSAO : ''))
    .replace('__ROTAS__', JSON.stringify(rotas))
    .replace('__MENU__', JSON.stringify(comImagens(menu)).replace(/</g, '\\u003c')));

  await b.close();
  const n = fs.readdirSync(OUT, { recursive: true }).filter((f) => fs.statSync(path.join(OUT, f)).isFile()).length;
  console.log(`${paginas.length} páginas, ${Object.keys(ficheiro).length} imagens (${(bytes / 1048576).toFixed(1)} MB), ${recursos.size} tipos de letra, ${n} ficheiros`);
})().catch((e) => { console.error(e); process.exit(1); });
