// Wspólne pomocniki treści CappyPasta - Game Design (ładowane przez tools/build.js w kontekście vm).
// Teksty: T('po polsku', 'in English'). Każde zadanie: pierwszy argument l = poziom 1–3 (Odkrywca / Praktyk / Mistrz).
//
// Typy zadań:
//   QZ(l, q, [dobra, zła, zła, zła], why)              – jeden wybór (pierwsza opcja poprawna, w aplikacji tasowane)
//   MS(l, q, [dobre…], [złe…], why)                     – zaznacz wszystkie poprawne
//   TF(l, q, [[zdanie, true|false], …], why)            – prawda / fałsz dla kilku zdań
//   ORD(l, q, [krok1, krok2, …], why)                   – ułóż w kolejności (podana kolejność = poprawna)
//   MATCH(l, q, [[lewa, prawa], …], why)                – połącz w pary
//   CAT(l, q, [kat1, kat2…], [[element, nrKat], …], why) – przyporządkuj do kategorii
//   NUM(l, q, wynik, why, { dp: miejsca po przecinku, unit: 'zł' })  – policz
//   FILL(l, q, 'tekst z __{odp|||alternatywa}__', why)  – uzupełnij luki
//   ERR(l, q, [linie…], nrBłędnej, why, { fix: 'poprawka' }) – znajdź błąd projektowy (kliknij linię)
//   PROJ(l, q, [[etykieta, minSłów, podpowiedź], …], [lista kontrolna…]) – zadanie projektowe (ocenia nauczyciel)
//
// Teoria: zwykły HTML + pomocniki KEY/TIP/WARN/KAPI/CARDS/CYCLE/STEPS/TABLE/VS/QUOTE i interaktywne demo DEMO('nazwa').
var T = (pl, en) => ({ pl, en: en === undefined ? pl : en });
var COURSE = [];
var CUR = null;
function CH(o) { COURSE.push(o); return o; }
function LES(id, title, o) { return Object.assign({ id, title }, o); }

function QZ(l, q, opts, why, o) { return Object.assign({ t: 'quiz', l, q, opts, why }, o || {}); }
function MS(l, q, good, bad, why, o) { return Object.assign({ t: 'multi', l, q, good, bad, why }, o || {}); }
function TF(l, q, stmts, why, o) { return Object.assign({ t: 'tf', l, q, stmts, why }, o || {}); }
function ORD(l, q, items, why, o) { return Object.assign({ t: 'order', l, q, items, why }, o || {}); }
function MATCH(l, q, pairs, why, o) { return Object.assign({ t: 'match', l, q, pairs, why }, o || {}); }
function CAT(l, q, cats, items, why, o) { return Object.assign({ t: 'cat', l, q, cats, items, why }, o || {}); }
function NUM(l, q, ans, why, o) { return Object.assign({ t: 'num', l, q, ans, why }, o || {}); }
function FILL(l, q, text, why, o) { return Object.assign({ t: 'fill', l, q, text, why }, o || {}); }
function ERR(l, q, lines, bad, why, o) { return Object.assign({ t: 'err', l, q, lines, bad, why }, o || {}); }
function PROJ(l, q, fields, check, o) { return Object.assign({ t: 'proj', l, q, fields, check }, o || {}); }

// akapity teorii
var KEY = t => `<div class="key">🔑 ${t}</div>`;
var TIP = t => `<div class="tip">💡 ${t}</div>`;
var WARN = t => `<div class="warn">⚠️ ${t}</div>`;
var EXAM = t => `<div class="exam">🎓 ${t}</div>`;
var KAPI = t => `<div class="kapisay"><i class="cpy"></i><div class="bubble">${t}</div></div>`;
var QUOTE = (t, who) => `<blockquote class="gq">${t}${who ? `<cite>— ${who}</cite>` : ''}</blockquote>`;
var C = s => `<code>${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>`;
function TABLE(head, rows) { return `<table class="tt"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`; }
// karty: [[ikona, tytuł, opis], …]
function CARDS(items, cols) { return `<div class="gcards" style="--cols:${cols || Math.min(items.length, 3)}">${items.map(([i, t, d]) => `<div class="gcard"><div class="gi">${i}</div><b>${t}</b><p>${d}</p></div>`).join('')}</div>`; }
// porównanie dwóch rzeczy: VS([tytułA, [punkty]], [tytułB, [punkty]])
function VS(a, b) { const col = ([t, p], k) => `<div class="vs-col vs${k}"><h4>${t}</h4><ul>${p.map(x => `<li>${x}</li>`).join('')}</ul></div>`; return `<div class="vsbox">${col(a, 'a')}<div class="vs-mid">VS</div>${col(b, 'b')}</div>`; }
// kroki w linii (oś czasu): [[ikona, tytuł, opis], …]
function STEPS(items) { return `<div class="gsteps">${items.map(([i, t, d], k) => `<div class="gstep"><div class="gsn">${i}</div><div><b>${k + 1}. ${t}</b><p>${d}</p></div></div>`).join('')}</div>`; }
// pętla (cykl) jako SVG: [tekst, …]
function CYCLE(items, title) {
  if (items.some(x => typeof x !== 'string')) throw new Error('CYCLE: items must be plain strings (use separate PL/EN calls)');
  const n = items.length, R = 120, cx = 200, cy = 160, cols = ['#7c4dff', '#ff7043', '#29b6f6', '#66bb6a', '#ffca28', '#ec407a', '#26a69a'];
  const pts = items.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
  let s = `<svg class="gcycle" viewBox="0 0 400 320" role="img" aria-label="${title || ''}"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="10"/>`;
  for (let i = 0; i < n; i++) { const a1 = -Math.PI / 2 + (i + .28) * 2 * Math.PI / n, a2 = -Math.PI / 2 + (i + .72) * 2 * Math.PI / n; s += `<path d="M${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)} A${R} ${R} 0 0 1 ${cx + R * Math.cos(a2)} ${cy + R * Math.sin(a2)}" fill="none" stroke="currentColor" stroke-width="2.5" marker-end="url(#ah)"/>`; }
  if (title) s += `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-weight="800" font-size="16" fill="currentColor">${title}</text>`;
  pts.forEach(([x, y], i) => { const w = Math.max(70, items[i].length * 7.2 + 18); s += `<g><rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34" rx="17" fill="${cols[i % cols.length]}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${items[i]}</text></g>`; });
  return `<div class="gfig">${s}</svg></div>`;
}
// interaktywne demo (js/gdlab.js): DEMO('dice'), DEMO('juice') …
function DEMO(name, o) { return `<div class="gdemo" data-demo="${name}" data-o='${JSON.stringify(o || {}).replace(/'/g, '&#39;')}'></div>`; }
// źródło akapitu (bibliografia w README i w aplikacji)
var SRC = t => `<div class="gsrc">📚 ${t}</div>`;
var GB1 = 'Gamebook. Theoria – Podręcznik 1';
var GB1Z = 'Gamebook. Theoria – Zeszyt ćwiczeń 1';
var GB2 = 'Gamebook. Praxis – Podręcznik 2';
var GB2Z = 'Gamebook. Praxis – Zeszyt ćwiczeń 2';
var T3G = 'Turniej Trójgamiczny 2025/26 – Kompendium wiedzy';
var URG = 'Uczymy Robić Gry! – kursy dla nauczycieli';
