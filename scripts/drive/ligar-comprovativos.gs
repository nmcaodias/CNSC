/**
 * Liga os comprovativos do arquivo às linhas do livro, sozinho.
 *
 * Corre na conta Google do clube (Apps Script), de hora a hora. Para cada
 * Folha "livro-AAAA" da pasta "Contas em pormenor (pública, sem nomes)":
 *
 *  - coluna "pdf": procura um ficheiro por cada documento escrito na
 *    coluna "documento" (por exemplo "FT A01/1234 + NC B02/555"), primeiro
 *    na pasta pública "Documentos do livro de despesas" e depois em
 *    "Faturas e recibos". O número do documento tem de estar no nome do
 *    ficheiro, com "-" no lugar de "/" ("A01-1234").
 *  - uma ligação já escrita a um ficheiro de "Faturas e recibos" passa para
 *    a cópia com o mesmo nome na pasta pública, se lá houver uma: é o que
 *    faz a fatura abrir a toda a gente no site. Só o site mostra as
 *    ligações da pasta pública.
 *  - coluna "pdf_talao": se "talao" for "Sim", procura em "Comprovativos
 *    de pagamento" o ficheiro com a data e o valor da linha no nome
 *    ("2020-03-10_..._80,00.pdf").
 *
 * Só preenche células vazias e só quando encontra um ficheiro sem
 * hesitação: com dois candidatos, não escolhe. Quando encontra todos os
 * documentos de uma linha "Documento em falta", passa-a a "Documentado".
 * Nunca apaga o que alguém escreveu; só troca uma ligação pela da cópia
 * pública do mesmo ficheiro.
 *
 * Instalar: script.google.com → Novo projeto → colar este ficheiro →
 * escolher a função "instalar" → Executar → autorizar. Fica a correr de
 * hora a hora; "ligarAgora" corre uma vez, para ver logo o resultado.
 */

const PASTA_CONTAS = "1WVVjSYiPIAUQvvDeYtBm-ZY79SOzCLX-";
const PASTA_FATURAS = "Faturas e recibos";
/** "Documentos do livro de despesas", em "CNSC - Site": a que é pública. */
const PASTA_PUBLICA = "1xaA0gfJIPDx0itqF_a_0LVQ015vZB_vp";
const PASTA_PAGAMENTOS = "Comprovativos de pagamento";
/** Só contam as pastas que estão dentro desta, no Drive do clube. */
const PASTA_DO_CLUBE = "CNSC";

/* ---------- Regras (sem Google: testadas no repositório) ---------- */

const normalizarNome = (s) =>
  String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** "FT A01/1234 + NC B02/555" → [{tipo:"ft", numero:"a01-1234"}, …] */
function documentosDe(texto) {
  return String(texto || "")
    .split(/\s*\+\s*/)
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => {
      const partes = d.split(/\s+/);
      const tipo = partes.length > 1 ? partes[0] : "";
      const numero = partes[partes.length - 1].replace(/\//g, "-");
      return {
        texto: d,
        tipo: normalizarNome(tipo),
        numero: normalizarNome(numero),
      };
    });
}

/** O número tem de aparecer inteiro: não pode ser o pedaço de outro maior. */
function contemNumero(nome, numero) {
  if (numero.length < 4) return false;
  let i = nome.indexOf(numero);
  while (i >= 0) {
    const antes = nome[i - 1];
    const depois = nome[i + numero.length];
    const solto = (c) => c === undefined || !/[0-9a-z]/.test(c);
    if (solto(antes) && solto(depois)) return true;
    i = nome.indexOf(numero, i + 1);
  }
  return false;
}

const doTipo = (f, tipo) => normalizarNome(f.nome).includes("_" + tipo + "_");

/**
 * O ficheiro de um documento, ou nulo se não há um só candidato.
 *
 * Primeiro procura o número inteiro ("A01-1234"). Se não houver, tenta
 * só a última parte ("123456" de "99887766/123456"), mas aí exige
 * cinco algarismos ou mais, o mesmo tipo de documento no nome do ficheiro
 * e um só candidato: na dúvida, fica por ligar.
 */
function ficheiroDoDocumento(doc, ficheiros) {
  let candidatos = ficheiros.filter((f) =>
    contemNumero(normalizarNome(f.nome), doc.numero),
  );
  if (candidatos.length > 1 && doc.tipo) {
    const domesmo = candidatos.filter((f) => doTipo(f, doc.tipo));
    if (domesmo.length) candidatos = domesmo;
  }
  if (candidatos.length === 1) return candidatos[0];
  if (candidatos.length > 1 || !doc.tipo) return null;

  const ultima = doc.numero.split("-").pop();
  if (!/^\d{5,}$/.test(ultima) || ultima === doc.numero) return null;
  const pelaUltima = ficheiros.filter(
    (f) => doTipo(f, doc.tipo) && contemNumero(normalizarNome(f.nome), ultima),
  );
  return pelaUltima.length === 1 ? pelaUltima[0] : null;
}

/** "80.00" ou "80,00" → "80,00", como vem no nome dos ficheiros. */
function valorNoNome(valor) {
  const n = Number(
    String(valor)
      .replace(/\s|€/g, "")
      .replace(/\.(?=\d{3}(\D|$))/g, "")
      .replace(",", "."),
  );
  return isFinite(n) && n > 0 ? n.toFixed(2).replace(".", ",") : "";
}

/** "10/03/2020" ou "2020-03-10" → "2020-03-10". */
function dataNoNome(data) {
  const s = String(data || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);
  return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : "";
}

/** O talão de pagamento com a data e o valor da linha, se houver um só. */
function talaoDaLinha(data, valor, ficheiros) {
  const d = dataNoNome(data);
  const v = valorNoNome(valor);
  if (!d || !v) return null;
  const candidatos = ficheiros.filter(
    (f) =>
      f.nome.startsWith(d + "_") &&
      f.nome.replace(/\.[a-z]+$/i, "").endsWith("_" + v),
  );
  return candidatos.length === 1 ? candidatos[0] : null;
}

const ligacao = (f) => `https://drive.google.com/file/d/${f.id}/view`;

/** O id do ficheiro numa ligação do Drive. */
const idDaLigacao = (l) =>
  (/\/d\/([\w-]+)/.exec(l) || /[?&]id=([\w-]+)/.exec(l) || [])[1] || "";

/**
 * A ligação de uma célula "pdf", trocada pela da cópia pública com o mesmo
 * nome, se o ficheiro estiver em "Faturas e recibos" e houver uma só cópia.
 */
function paraAPublica(l, faturas, publicas) {
  const original = faturas.find((f) => f.id === idDaLigacao(l));
  if (!original) return l;
  const copias = publicas.filter((f) => f.nome === original.nome);
  return copias.length === 1 ? ligacao(copias[0]) : l;
}

/**
 * O que mudar numa linha: { pdf, pdf_talao, estado, documentado }, só com
 * as chaves a escrever. `publicas` são os ficheiros da pasta pública.
 */
function mudancasDaLinha(linha, faturas, pagamentos, publicas = []) {
  const mud = {};
  const docs = documentosDe(linha.documento);
  const escrito = String(linha.pdf || "").trim();
  if (escrito) {
    const antes = escrito.split(/\s+/);
    const depois = antes.map((l) => paraAPublica(l, faturas, publicas));
    if (depois.some((l, i) => l !== antes[i])) mud.pdf = depois.join(" ");
  } else if (docs.length) {
    const achados = docs.map(
      (d) =>
        ficheiroDoDocumento(d, publicas) || ficheiroDoDocumento(d, faturas),
    );
    if (achados.every(Boolean)) {
      mud.pdf = achados.map(ligacao).join(" ");
      if (/^documento em falta$/i.test(String(linha.estado || "").trim())) {
        mud.estado = "Documentado";
        mud.documentado = linha.valor;
      }
    }
  }
  if (
    /^sim$/i.test(String(linha.talao || "").trim()) &&
    !String(linha.pdf_talao || "").trim()
  ) {
    const t = talaoDaLinha(linha.data, linha.valor, pagamentos);
    if (t) mud.pdf_talao = ligacao(t);
  }
  return mud;
}

/* ---------- Google: só corre no Apps Script ---------- */

/** Está dentro da pasta "CNSC"? Assim não apanha pastas de outras contas. */
function doClube(pasta) {
  let nivel = [pasta];
  for (let i = 0; i < 6 && nivel.length; i++) {
    const acima = [];
    for (const p of nivel) {
      const pais = p.getParents();
      while (pais.hasNext()) {
        const pai = pais.next();
        if (pai.getName().trim().toUpperCase() === PASTA_DO_CLUBE) return true;
        acima.push(pai);
      }
    }
    nivel = acima;
  }
  return false;
}

/** Os ficheiros de todas as pastas com este nome dentro de "CNSC" (2025, 2026…). */
function ficheirosDaPasta(nome) {
  const pastas = DriveApp.getFoldersByName(nome);
  const lista = [];
  while (pastas.hasNext()) {
    const pasta = pastas.next();
    if (!doClube(pasta)) continue;
    const ficheiros = pasta.getFiles();
    while (ficheiros.hasNext()) {
      const f = ficheiros.next();
      lista.push({ id: f.getId(), nome: f.getName() });
    }
  }
  return lista;
}

/** Os ficheiros da pasta pública e das suas subpastas. */
function ficheirosDaPublica() {
  const lista = [];
  let pastas = [DriveApp.getFolderById(PASTA_PUBLICA)];
  for (let nivel = 0; nivel < 3 && pastas.length; nivel++) {
    const abaixo = [];
    for (const pasta of pastas) {
      const ficheiros = pasta.getFiles();
      while (ficheiros.hasNext()) {
        const f = ficheiros.next();
        lista.push({ id: f.getId(), nome: f.getName() });
      }
      const sub = pasta.getFolders();
      while (sub.hasNext()) abaixo.push(sub.next());
    }
    pastas = abaixo;
  }
  return lista;
}

function ligarAgora() {
  const publicas = ficheirosDaPublica();
  const faturas = ficheirosDaPasta(PASTA_FATURAS);
  const pagamentos = ficheirosDaPasta(PASTA_PAGAMENTOS);
  const folhas = DriveApp.getFolderById(PASTA_CONTAS).getFilesByType(
    MimeType.GOOGLE_SHEETS,
  );
  while (folhas.hasNext()) {
    const ficheiro = folhas.next();
    if (!/^livro-\d{4}$/i.test(ficheiro.getName())) continue;
    const folha = SpreadsheetApp.open(ficheiro).getSheets()[0];
    const valores = folha.getDataRange().getDisplayValues();
    const cab = valores[0].map((c) => normalizarNome(c).trim());
    const col = (n) => cab.indexOf(n);
    let mudadas = 0;
    for (let r = 1; r < valores.length; r++) {
      const linha = {};
      cab.forEach((c, i) => (linha[c] = valores[r][i]));
      const mud = mudancasDaLinha(linha, faturas, pagamentos, publicas);
      for (const [chave, valor] of Object.entries(mud)) {
        const c = col(chave);
        if (c >= 0) folha.getRange(r + 1, c + 1).setValue(valor);
      }
      if (Object.keys(mud).length) mudadas++;
    }
    console.log(`${ficheiro.getName()}: ${mudadas} linhas ligadas`);
  }
}

function instalar() {
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === "ligarAgora")
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("ligarAgora").timeBased().everyHours(1).create();
  ligarAgora();
}

// Para os testes do repositório (no Apps Script, "module" não existe).
if (typeof module !== "undefined")
  module.exports = {
    documentosDe,
    ficheiroDoDocumento,
    talaoDaLinha,
    mudancasDaLinha,
    contemNumero,
  };
