// Confere a versão alemã e a inglesa do Battle Ring, sem navegador e sem gastar nada.
// Uso:  node tools/testar-idiomas.js                       (só os arquivos)
//       node tools/testar-idiomas.js http://127.0.0.1:3055 (também um servidor rodando: npm run teste)
// O que confere:
//  1. public/textos.js: en e de com as mesmas chaves, mesmos tipos, funções que devolvem texto
//  2. conversa dos lutadores: mesma quantidade, mesma ordem de categorias e de condições
//  3. ?lang=de / ?lang=en / LINGUA_PADRAO escolhem o idioma certo (padrão: inglês)
//  4. battle-ring.html: todo data-t existe nos textos e o script de textos é carregado
//  5. textos-narrador.js: mesmos eventos e mesmos {campos} nas falas prontas de en e de
//  6. (com servidor) /sumo?lang=de, /sumo?lang=en, /textos.js e /api/lingua.js respondem certo
// O progresso sai em linhas novas (pode ser lido por outro programa).
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import vm from 'vm';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.argv[2] || '').replace(/\/$/, '');
const ETAPAS = BASE ? 6 : 5;
const inicio = Date.now();
let etapa = 0;
const falhas = [];
let conferidos = 0;

function progresso(nome) {
  etapa++;
  const pct = Math.round(((etapa - 1) / ETAPAS) * 100);
  const cheio = Math.round(pct / 5);
  const seg = ((Date.now() - inicio) / 1000).toFixed(1);
  console.log(`[${'#'.repeat(cheio)}${'.'.repeat(20 - cheio)}] ${String(pct).padStart(3)}%  etapa ${etapa}/${ETAPAS}: ${nome}  (${seg}s)`);
}
function confere(ok, msg) { conferidos++; if (!ok) falhas.push(msg); }

// Carrega public/textos.js como o navegador faria, com um endereço de mentira
function carregarTextos(search = '', linguaPadrao) {
  const codigo = readFileSync(join(RAIZ, 'public', 'textos.js'), 'utf-8');
  const janela = { location: { search }, LINGUA_PADRAO: linguaPadrao, URLSearchParams };
  janela.window = janela;
  vm.runInNewContext(codigo, janela, { filename: 'textos.js' });
  return janela;
}

const tipo = (v) => (v instanceof RegExp || Object.prototype.toString.call(v) === '[object RegExp]') ? 'regexp'
  : Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v;

// Compara estrutura (chaves, tipos, tamanho das listas) e testa cada função com dados de exemplo
function compararEstrutura(a, b, caminho) {
  const ta = tipo(a), tb = tipo(b);
  confere(ta === tb, `${caminho}: tipo en=${ta} de=${tb}`);
  if (ta !== tb) return;
  if (ta === 'object') {
    const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
    const so_en = ka.filter(k => !kb.includes(k)), so_de = kb.filter(k => !ka.includes(k));
    confere(!so_en.length && !so_de.length, `${caminho}: chaves só em en=[${so_en}] só em de=[${so_de}]`);
    for (const k of ka) if (kb.includes(k)) compararEstrutura(a[k], b[k], `${caminho}.${k}`);
  } else if (ta === 'array') {
    // listas de nomes de vozes podem ter tamanhos diferentes (cada idioma tem suas vozes)
    if (!/\.voz/.test(caminho)) confere(a.length === b.length, `${caminho}: tamanho en=${a.length} de=${b.length}`);
    for (let i = 0; i < Math.min(a.length, b.length); i++) compararEstrutura(a[i], b[i], `${caminho}[${i}]`);
  } else if (ta === 'function') {
    confere(a.length === b.length, `${caminho}: nº de parâmetros en=${a.length} de=${b.length}`);
  } else if (ta === 'string') {
    confere(a.trim() !== '' && b.trim() !== '', `${caminho}: texto vazio`);
  }
}

function testarFuncoes(obj, caminho, idioma) {
  for (const [k, v] of Object.entries(obj)) {
    const c = `${idioma}:${caminho}.${k}`;
    if (k === 'dialogos') continue; // testada à parte
    if (typeof v === 'function') {
      const args = Array.from({ length: v.length }, (_, i) => (i === 0 ? 'Lena' : i === 1 ? 'Max' : 2));
      let r;
      try { r = v(...args); } catch (e) { confere(false, `${c}: erro ${e.message}`); continue; }
      confere(typeof r === 'string' && r.length > 0, `${c}: não devolveu texto`);
      confere(!/undefined|NaN|\[object/.test(r), `${c}: texto com lixo: ${r}`);
    } else if (tipo(v) === 'object' || tipo(v) === 'array') {
      testarFuncoes(v, `${caminho}.${k}`, idioma);
    }
  }
}

// ---------- 1 ----------
progresso('mesmas chaves em en e de (public/textos.js)');
const j = carregarTextos('');
const { en, de } = j.TEXTOS;
compararEstrutura(en, de, 'T');
testarFuncoes(en, 'T', 'en');
testarFuncoes(de, 'T', 'de');
const chaves = Object.keys(en).length;
// textos em alemão não podem ficar iguais ao inglês (fora nomes próprios, números e palavras iguais nas duas línguas)
const IGUAIS_OK = new Set(['vozesMascPreferidas', 'vozesFemPreferidas', 'anuncioVencedor2', 'arenaAviso']);
for (const k of Object.keys(en)) {
  if (IGUAIS_OK.has(k) || typeof en[k] !== 'string' || k.startsWith('voz')) continue;
  confere(en[k] !== de[k], `de.${k} igual ao inglês: "${de[k]}"`);
}

// ---------- 2 ----------
progresso('conversa dos lutadores (dialogos)');
const d = (cat, male, female, cond) => ({ cat, type: 'dialog', male, female, cond });
const nr = (cat, text) => ({ cat, type: 'narrator', text });
let totalFalas = 0;
for (const cond of [{ lowHp: true, bothLow: false, dominated: true, close: false }, { lowHp: false, bothLow: true, dominated: false, close: true }]) {
  for (const min of [5, 70]) {
    const ctx = { streamMinutes: min };
    const le = en.dialogos('Lena', 'Max', ctx, cond, d, nr), ld = de.dialogos('Lena', 'Max', ctx, cond, d, nr);
    confere(le.length === ld.length, `dialogos: quantidade en=${le.length} de=${ld.length}`);
    for (let i = 0; i < Math.min(le.length, ld.length); i++) {
      confere(le[i].cat === ld[i].cat && le[i].type === ld[i].type, `dialogos[${i}]: categoria/tipo diferente (${le[i].cat} × ${ld[i].cat})`);
      confere(le[i].cond === ld[i].cond, `dialogos[${i}]: condição diferente`);
      for (const campo of ['male', 'female', 'text']) {
        if (le[i][campo] === undefined) continue;
        const t = ld[i][campo];
        confere(typeof t === 'string' && t && !/undefined/.test(t), `dialogos[${i}].${campo} (de) inválido`);
      }
    }
    totalFalas = le.length;
  }
}

// ---------- 3 ----------
progresso('escolha do idioma (?lang=, LINGUA_PADRAO)');
const casos = [
  ['', undefined, 'en'], ['?lang=de', undefined, 'de'], ['?lang=en', undefined, 'en'], ['?lang=DE-de', undefined, 'de'],
  ['?lang=fr', undefined, 'en'], ['', 'de', 'de'], ['?lang=en', 'de', 'en'], ['?ponte=canhao&aviso=0&lang=de', 'en', 'de'],
];
for (const [search, padrao, esperado] of casos) {
  const r = carregarTextos(search, padrao);
  confere(r.IDIOMA === esperado, `idioma: search="${search}" LINGUA=${padrao} → ${r.IDIOMA}, esperado ${esperado}`);
  confere(r.T === r.TEXTOS[esperado], `T não aponta para TEXTOS.${esperado}`);
}

// ---------- 4 ----------
progresso('battle-ring.html usa as chaves certas');
const html = readFileSync(join(RAIZ, 'public', 'battle-ring.html'), 'utf-8');
const dataT = [...html.matchAll(/data-t="([^"]+)"/g)].map(m => m[1]);
confere(dataT.length >= 10, `poucos data-t no HTML (${dataT.length})`);
for (const k of dataT) confere(typeof en[k] === 'string' && typeof de[k] === 'string', `data-t="${k}" não existe nos textos`);
const usadas = new Set([...html.matchAll(/\bT\.([A-Za-z0-9_]+)/g)].map(m => m[1]));
for (const k of usadas) confere(k in en && k in de, `battle-ring.html usa T.${k}, que não existe`);
confere(html.includes('<script src="/textos.js"></script>'), 'battle-ring.html não carrega /textos.js');
confere(html.includes('<script src="/api/lingua.js"></script>'), 'battle-ring.html não carrega /api/lingua.js');
confere(/lang: IDIOMA/.test(html), 'o pedido ao narrador não manda o idioma');

// ---------- 5 ----------
progresso('falas do narrador no servidor (textos-narrador.js)');
const narr = await import(join(RAIZ, 'textos-narrador.js'));
const campos = (t) => [...t.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join(',');
let falasNarrador = 0;
for (const [nome, tabela] of [['FIXED_LINES', narr.FIXED_LINES_POR_LINGUA], ['GENERIC_LINES', narr.GENERIC_LINES_POR_LINGUA]]) {
  const ke = Object.keys(tabela.en).sort().join(), kd = Object.keys(tabela.de).sort().join();
  confere(ke === kd, `${nome}: eventos diferentes entre en e de`);
  for (const ev of Object.keys(tabela.en)) {
    const ce = new Set(tabela.en[ev].map(campos)), cd = new Set((tabela.de[ev] || []).map(campos));
    confere([...cd].every(c => ce.has(c)), `${nome}.${ev}: {campos} do alemão não existem no inglês (${[...cd]})`);
    confere((tabela.de[ev] || []).length > 0, `${nome}.${ev}: sem falas em alemão`);
    falasNarrador += (tabela.de[ev] || []).length;
  }
}
for (const nome of ['REGRA_IDIOMA', 'TRECHOS_PROMPT', 'INSTRUCAO_VOZ']) {
  confere(narr[nome].en && narr[nome].de && JSON.stringify(narr[nome].en) !== JSON.stringify(narr[nome].de), `${nome}: falta de ou é igual ao en`);
}
confere(narr.normalizarLingua('de') === 'de' && narr.normalizarLingua('EN') === 'en' && narr.normalizarLingua('fr') === '', 'normalizarLingua errado');

// ---------- 6 ----------
if (BASE) {
  progresso(`servidor ${BASE}`);
  const pega = async (url) => { const r = await fetch(BASE + url); return { status: r.status, tipo: r.headers.get('content-type') || '', texto: await r.text() }; };
  for (const q of ['?lang=de', '?lang=en', '?ponte=canhao&aviso=0&lang=de']) {
    const r = await pega('/sumo' + q);
    confere(r.status === 200 && r.texto.includes('/textos.js') && r.texto.includes('data-t="subtitulo"'), `/sumo${q}: status ${r.status} ou página sem textos`);
  }
  const t = await pega('/textos.js');
  confere(t.status === 200 && /javascript/.test(t.tipo) && t.texto.includes('Schubs alle aus der Arena!'), `/textos.js: status ${t.status} tipo ${t.tipo}`);
  const l = await pega('/api/lingua.js');
  confere(l.status === 200 && /javascript/.test(l.tipo) && /window\.LINGUA_PADRAO = "(en|de)";/.test(l.texto), `/api/lingua.js: ${l.status} ${l.texto.trim()}`);
  // a página servida + o textos.js servido, com ?lang=de e ?lang=en
  for (const [q, esperado, frase] of [['?lang=de', 'de', 'Warten auf Kämpfer …'], ['?lang=en', 'en', 'Waiting for fighters...']]) {
    const janela = { location: { search: q }, URLSearchParams };
    janela.window = janela;
    vm.runInNewContext(l.texto, janela);
    vm.runInNewContext(t.texto, janela);
    confere(janela.IDIOMA === esperado && janela.T.bannerAguardandoSub === frase, `servidor + ${q}: idioma ${janela.IDIOMA}`);
  }
  const cfg = JSON.parse((await pega('/api/config')).texto);
  confere(cfg.lingua === 'en' || cfg.lingua === 'de', `/api/config sem lingua (${cfg.lingua})`);
  console.log(`      servidor: LINGUA=${cfg.lingua}, /api/lingua.js → ${l.texto.trim()}`);
}

const seg = ((Date.now() - inicio) / 1000).toFixed(1);
console.log(`[${'#'.repeat(20)}] 100%  pronto em ${seg}s`);
console.log(`Chaves por idioma: ${chaves} · falas da conversa: ${totalFalas} por idioma · falas prontas do narrador (de): ${falasNarrador} · conferências: ${conferidos}`);
if (falhas.length) {
  console.log(`\n❌ ${falhas.length} problema(s):`);
  for (const f of falhas) console.log('  - ' + f);
  process.exit(1);
}
console.log('✅ en e de batem (mesmas chaves, mesmas falas, idioma escolhido certo)');
