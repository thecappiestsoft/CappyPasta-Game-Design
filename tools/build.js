#!/usr/bin/env node
/* ===== CappyPasta - Game Design: budowanie kursu =====
   1) wczytuje js/config.js i treść: content/_common.js + content/<kurs>/NN_*.js,
   2) tworzy wersje PL i EN (teksty T()),
   3) sprawdza każde zadanie (poprawne odpowiedzi, duplikaty, liczba zadań, poziomy, puste teksty, demo w teorii),
   4) zapisuje js/data/course.js (odpowiedzi jako skróty i zaplombowane teksty – js/seal.js).
   Opcje: --only=NN (działy), --course=ID, --check (bez zapisu), --force (zapis mimo problemów) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
global.window = global;
const Seal = require('../js/seal.js');
const ARGS = process.argv.slice(2);
const opt = k => { const a = ARGS.find(x => x === '--' + k || x.startsWith('--' + k + '=')); return a ? (a.includes('=') ? a.split('=')[1] : true) : null; };
const ONLY = opt('only'), CHECKONLY = !!opt('check'), ONLYC = opt('course');
const LGS = ['pl', 'en'];
const problems = []; const P = (w, m) => problems.push(`${w}: ${m}`);
vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js', 'config.js'), 'utf8'));
const CFG = global.APPCFG; const CIDS = Object.keys(CFG.courses);
const DEMOS = (fs.readFileSync(path.join(ROOT, 'js', 'gdlab.js'), 'utf8').match(/^\s*LAB\.(\w+)\s*=/gm) || []).map(s => s.match(/LAB\.(\w+)/)[1]);
const EKS = new Set(CFG.ek.map(e => e[0]));

function load(cid) {
  const ctx = vm.createContext({ console, CID: cid });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'content', '_common.js'), 'utf8'), ctx, { filename: '_common.js' });
  const dir = path.join(ROOT, 'content', cid);
  if (!fs.existsSync(dir)) return ctx;
  for (const f of fs.readdirSync(dir).filter(f => /^_.*\.js$/.test(f)).sort()) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: cid + '/' + f });
  for (const f of fs.readdirSync(dir).filter(f => /^\d+.*\.js$/.test(f)).sort()) {
    const n0 = ctx.COURSE.length;
    vm.runInContext(`CUR=${JSON.stringify(f)};`, ctx);
    vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: cid + '/' + f });
    if (ctx.COURSE.length !== n0 + 1) P(cid + '/' + f, 'a file must define exactly one CH()');
    if (ONLY && !ONLY.split(',').some(n => f.startsWith(n.padStart(2, '0')))) ctx.COURSE[ctx.COURSE.length - 1].__skip = true;
  }
  return ctx;
}
const pickT = (x, lg) => (x && typeof x === 'object' && !Array.isArray(x) && ('pl' in x) ? x[lg] : x);
const tx = (x, lg) => { const v = pickT(x, lg); return v == null ? v : String(v); };
function shuffleSeeded(a, seed) { let h = 2166136261; for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } const r = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; }; const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
// shuffle that never returns the solved order (for order / match)
function shuffleNot(a, seed) { let b = shuffleSeeded(a, seed), k = 0; while (a.length > 1 && b.every((x, i) => x === a[i]) && k < 20) b = shuffleSeeded(a, seed + '#' + (++k)); return b; }
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').trim();
// the same normalisation as in js/gdui.js
const nrmF = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[\s ]+/g, ' ').replace(/^[\s.,;:!?"'„”]+|[\s.,;:!?"'„”]+$/g, '');
const nrmN = (v, dp) => (Math.round(+v * 10 ** dp) / 10 ** dp).toFixed(dp);
const SEP = '\u0001';

const OUT = {}; let ntask = 0;
for (const cid of CIDS) {
  if (ONLYC && ONLYC !== cid) continue;
  const ctx = load(cid); const COURSE = ctx.COURSE;
  OUT[cid] = {};
  const seenL = new Set(), seenT = new Set();
  for (const lg of LGS) {
    const out = OUT[cid][lg] = [];
    for (const ch of COURSE) {
      const CHo = { id: ch.id, icon: ch.icon, name: Object.fromEntries(Object.entries(ch.name).map(([k, v]) => [k, tx(v, lg)])), topic: tx(ch.topic, lg), ek: ch.ek || [], extra: !!ch.extra, lessons: [] };
      out.push(CHo);
      if (lg === 'pl') { (ch.ek || []).forEach(e => { if (!EKS.has(e)) P(`${cid}/${ch.id}`, 'unknown ek ' + e); }); for (const th of CFG.themes.concat('neutral')) if (!ch.name[th]) P(`${cid}/${ch.id}`, 'missing chapter name for ' + th); if (typeof ch.icon !== 'string') for (const th of CFG.themes.concat('neutral')) if (!ch.icon[th]) P(`${cid}/${ch.id}`, 'missing icon for ' + th); }
      if (ch.__skip) { CHo.__skip = true; continue; }
      for (const L of ch.lessons) {
        if (lg === 'pl') { if (seenL.has(L.id)) P(cid, 'duplicate lesson id ' + L.id); seenL.add(L.id); }
        const theory = tx(L.theory, lg) || '';
        const LL = { id: L.id, title: tx(L.title, lg), theory, more: L.more ? tx(L.more, lg) : undefined, ex: [], tasks: [] };
        CHo.lessons.push(LL);
        const w0 = `${cid}/${ch.id}/${L.id}/${lg}`;
        if (strip(theory).length < 600) P(w0, 'theory too short (' + strip(theory).length + ' chars)');
        (theory.match(/data-demo="(\w+)"/g) || []).forEach(m => { const d = m.match(/"(\w+)"/)[1]; if (!DEMOS.includes(d)) P(w0, 'unknown demo ' + d); });
        if (lg === 'en' && /[ąęśćżźńłó]/i.test(strip(theory).replace(/Gamebook[^.]*|Uczymy Robić Gry!?|Turniej Trójgamiczny[^.]*|Kompendium[^.]*|Wiedźmin|Zeszyt[^.]*|Podręcznik[^.]*/g, ''))) P(w0, 'Polish letters in the EN theory');
        if (L.tasks.length < 10) P(w0, 'fewer than 10 tasks (' + L.tasks.length + ')');
        L.tasks.forEach((t, k) => {
          const id = `${L.id}.${k + 1}`; const tid = cid + ':' + id; const w = `${cid}/${ch.id}/${id}/${lg}`;
          if (lg === 'pl') { if (seenT.has(id)) P(cid, 'duplicate task ' + id); seenT.add(id); ntask++; }
          if (![1, 2, 3].includes(t.l)) P(w, 'bad level');
          const o = { id, t: t.t, l: t.l, q: tx(t.q, lg) };
          if (!o.q || o.q.length < 8) P(w, 'empty question');
          const sec = { why: tx(t.why, lg) || '' };
          const arr = a => (a || []).map(x => tx(x, lg));
          const dup = (a, what) => { const s = a.map(x => strip(x).toLowerCase()); if (new Set(s).size !== s.length) P(w, what + ': duplicates ' + JSON.stringify(a)); if (s.some(x => !x)) P(w, what + ': empty item'); };
          switch (t.t) {
            case 'quiz': { const opts = arr(t.opts); dup(opts, 'quiz'); if (opts.length < 3 || opts.length > 5) P(w, 'quiz needs 3–5 options'); o.opts = shuffleSeeded(opts, id); o.ah = Seal.h(tid, opts[0]); sec.sol = opts[0]; break; }
            case 'multi': { const g = arr(t.good), b = arr(t.bad); dup(g.concat(b), 'multi'); if (g.length < 2 || b.length < 1 || g.length + b.length > 8) P(w, 'multi needs ≥2 good, ≥1 bad, ≤8 options'); o.opts = shuffleSeeded(g.concat(b), id); o.ah = Seal.h(tid, g.slice().sort().join(SEP)); sec.sol = g; break; }
            case 'tf': { const st = t.stmts.map(([s, v]) => [tx(s, lg), !!v]); dup(st.map(x => x[0]), 'tf'); if (st.length < 3 || st.length > 7) P(w, 'tf needs 3–7 statements'); if (st.every(x => x[1]) || st.every(x => !x[1])) P(w, 'tf: mix true and false'); o.stmts = st.map(x => x[0]); const bits = st.map(x => (x[1] ? 1 : 0)).join(''); o.ah = Seal.h(tid, bits); sec.sol = bits; break; }
            case 'order': { const it = arr(t.items); dup(it, 'order'); if (it.length < 3 || it.length > 8) P(w, 'order needs 3–8 items'); o.items = shuffleNot(it, id); o.ah = Seal.h(tid, it.join(SEP)); sec.sol = it; break; }
            case 'match': { const pr = t.pairs.map(([a, b]) => [tx(a, lg), tx(b, lg)]); dup(pr.map(x => x[0]), 'match left'); dup(pr.map(x => x[1]), 'match right'); if (pr.length < 3 || pr.length > 7) P(w, 'match needs 3–7 pairs'); o.left = pr.map(x => x[0]); o.right = shuffleNot(pr.map(x => x[1]), id); o.ah = Seal.h(tid, pr.map(x => x[1]).join(SEP)); sec.sol = pr.map(x => x[1]); break; }
            case 'cat': { const cats = arr(t.cats); const items = t.items.map(([s, c]) => [tx(s, lg), c]); dup(cats, 'cat'); dup(items.map(x => x[0]), 'cat items'); if (cats.length < 2 || cats.length > 4) P(w, 'cat needs 2–4 categories'); if (items.length < 4 || items.length > 10) P(w, 'cat needs 4–10 items'); items.forEach(([s, c]) => { if (!(c >= 0 && c < cats.length)) P(w, 'cat: bad category for ' + s); }); cats.forEach((_, ci) => { if (!items.some(x => x[1] === ci)) P(w, 'cat: empty category ' + cats[ci]); }); const sh = shuffleSeeded(items, id); o.cats = cats; o.items = sh.map(x => x[0]); o.ah = Seal.h(tid, sh.map(x => x[1]).join(',')); sec.sol = sh.map(x => x[1]); break; }
            case 'num': { const dp = t.dp !== undefined ? t.dp : 0; if (typeof t.ans !== 'number' || !isFinite(t.ans)) P(w, 'num: answer must be a number'); o.dp = dp; o.unit = tx(t.unit, lg) || ''; o.ah = Seal.h(tid, nrmN(t.ans, dp)); sec.sol = nrmN(t.ans, dp).replace('.', lg === 'pl' ? ',' : '.'); if (t.calc) sec.calc = tx(t.calc, lg); break; }
            case 'fill': { const text = tx(t.text, lg); const blanks = []; const shown = text.replace(/__\{([^}]*)\}__/g, (m, a) => { blanks.push(a.split('|||')); return '___'; }); if (!blanks.length) P(w, 'fill: no blanks'); o.text = shown; o.ansh = blanks.map((alts, i) => alts.map(x => Seal.h(tid + '#' + i, nrmF(x)))); o.answ = blanks.map(a => Math.max(...a.map(x => x.length))); sec.sol = blanks.map(a => a[0]); break; }
            case 'err': { const lines = arr(t.lines); dup(lines, 'err'); if (!(t.bad >= 0 && t.bad < lines.length)) P(w, 'err: bad index'); if (lines.length < 4) P(w, 'err needs ≥4 lines'); o.lines = lines; o.lh = Seal.h(tid, t.bad); if (t.fix) sec.fix = tx(t.fix, lg); else P(w, 'err: missing fix'); break; }
            case 'proj': { o.fields = t.fields.map(([lab, min, hint]) => ({ label: tx(lab, lg), min: min || 10, hint: tx(hint, lg) || '' })); o.check = arr(t.check); if (!o.fields.length) P(w, 'proj: no fields'); if (o.check.length < 2) P(w, 'proj: checklist needs ≥2 items'); if (t.example) sec.sol = tx(t.example, lg); break; }
            default: P(w, 'unknown task type ' + t.t);
          }
          if (t.hint) o.hint = tx(t.hint, lg);
          if (t.img) o.img = tx(t.img, lg);
          if (t.t !== 'proj' && sec.why.length < 5) P(w, 'missing why');
          if (lg === 'en' && /[ąęśćżźńłó]/i.test(strip(JSON.stringify([o, sec])).replace(/Wiedźmin|Gamebook|Kraków|Łódź|Gdańsk|Wrocław|Poznań|Kaczmarczyk|Ż/g, ''))) P(w, 'Polish letters in the EN task');
          o.x = Seal.seal(tid + '/' + lg, sec);
          LL.tasks.push(o);
        });
      }
    }
  }
  COURSE.forEach(ch => { if (ch.__skip) return; const n = ch.lessons.reduce((a, L) => a + L.tasks.length, 0); const lv = [1, 2, 3].map(l => ch.lessons.reduce((a, L) => a + L.tasks.filter(t => t.l === l).length, 0)); console.log(`${cid.padEnd(4)} ${ch.id.padEnd(14)} ${String(ch.lessons.length).padStart(2)} lekcji ${String(n).padStart(3)} zadań (poziomy ${lv.join('/')})`); if (n < 30) P(`${cid}/${ch.id}`, 'fewer than 30 tasks'); if (!lv[0] || !lv[1] || !lv[2]) P(`${cid}/${ch.id}`, 'every level needs tasks'); });
}
console.log(`${ntask} zadań`);
if (problems.length) { console.log('\nPROBLEMY (' + problems.length + '):'); problems.slice(0, 200).forEach(p => console.log(' - ' + p)); if (!opt('force')) process.exit(1); }
if (CHECKONLY) { console.log('OK (nothing written)'); process.exit(0); }
fs.mkdirSync(path.join(ROOT, 'js', 'data'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'js', 'data', 'course.js'), '/* Wygenerowane przez tools/build.js – nie edytuj ręcznie */\nwindow.COURSE = ' + JSON.stringify(OUT) + ';\n');
console.log('written js/data/course.js', Math.round(fs.statSync(path.join(ROOT, 'js', 'data', 'course.js')).size / 1024) + ' KB');
