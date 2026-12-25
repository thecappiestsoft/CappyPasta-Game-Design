/* ===== CappyPasta - Game Design: lekcje, nowe typy zadań, Warsztat projektanta, źródła =====
   Nadpisuje ogólne widoki z js/app.js. Typy zadań: quiz, multi, tf, order, match, cat, num, fill, err, proj.
   Odpowiedzi sprawdzane są skrótami (js/seal.js) – tak jak w pozostałych CappyPastach. */
const PL = () => S.lang === 'pl';
const L2 = (pl, en) => (PL() ? pl : en);
const SEP = '\u0001';
const nrmF = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[\s ]+/g, ' ').replace(/^[\s.,;:!?"'„”]+|[\s.,;:!?"'„”]+$/g, '');
const nrmN = (v, dp) => (Math.round(+v * 10 ** dp) / 10 ** dp).toFixed(dp);
const wordsOf = s => (String(s || '').trim().match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;

/* nazwy kursów zależne od języka */
COURSE_IDS.forEach(c => { const I = CINFO[c]; const pl = I.name, en = I.nameEn || I.name; Object.defineProperty(I, 'name', { get: () => (S.lang === 'en' ? en : pl), configurable: true }); });
window.ENG = window.ENG || {}; COURSE_IDS.forEach(c => { ENG[c] = { label: 'Kapi Engine', state: 'ready', onState() { return () => { }; } }; });
IDE_NAME.pma = 'Kapi Engine Editor';
fileIco = function (name) { return /\.gdd$/.test(name) ? '<span class="fi">📜</span>' : /\.md$/.test(name) ? '<span class="fi">📝</span>' : '<span class="fi">🎮</span>'; };
Object.assign(BASE, { quiz: 10, multi: 12, tf: 10, order: 12, match: 12, cat: 12, num: 15, fill: 12, err: 12, proj: 25 });

/* odznaki tej aplikacji */
BADGES.length = 0;
BADGES.push(
  { id: 'first', ico: '🐣', pl: ['Pierwszy krok', 'Pierwsza poprawna odpowiedź'], en: ['First step', 'First correct answer'], f: s => s.okCount >= 1 },
  { id: 'ten', ico: '🎲', pl: ['Rzut kośćmi', '10 rozwiązanych zadań'], en: ['Dice roll', '10 tasks solved'], f: s => s.okCount >= 10 },
  { id: 'fifty', ico: '🕹️', pl: ['Pół setki', '50 rozwiązanych zadań'], en: ['Half a hundred', '50 tasks solved'], f: s => s.okCount >= 50 },
  { id: 'hundred', ico: '🏆', pl: ['Setka', '100 rozwiązanych zadań'], en: ['Century', '100 tasks solved'], f: s => s.okCount >= 100 },
  { id: 'fh', ico: '👑', pl: ['Final boss', '300 rozwiązanych zadań'], en: ['Final boss', '300 tasks solved'], f: s => s.okCount >= 300 },
  { id: 'combo5', ico: '🔥', pl: ['Combo ×5', '5 dobrych odpowiedzi z rzędu'], en: ['Combo ×5', '5 correct in a row'], f: s => s.bestCombo >= 5 },
  { id: 'combo15', ico: '⚡', pl: ['Combo ×15', '15 dobrych odpowiedzi z rzędu'], en: ['Combo ×15', '15 correct in a row'], f: s => s.bestCombo >= 15 },
  { id: 'order10', ico: '🧩', pl: ['Układacz', '10 zadań „Ułóż” i „Połącz”'], en: ['Puzzler', '10 “Order” and “Match” tasks'], f: s => s.puzOk >= 10 },
  { id: 'num10', ico: '🧮', pl: ['Balanser', '10 zadań z obliczeniami'], en: ['Balancer', '10 calculation tasks'], f: s => s.numOk >= 10 },
  { id: 'err5', ico: '🔍', pl: ['Krytyk projektu', '5 znalezionych błędów projektowych'], en: ['Design critic', '5 design flaws found'], f: s => s.errOk >= 5 },
  { id: 'proj1', ico: '📜', pl: ['Projektant', 'Pierwsze zadanie projektowe'], en: ['Designer', 'First design task'], f: s => s.projOk >= 1 },
  { id: 'proj10', ico: '🏛️', pl: ['Lead designer', '10 zadań projektowych'], en: ['Lead designer', '10 design tasks'], f: s => s.projOk >= 10 },
  { id: 'lab', ico: '🧪', pl: ['Laborant', 'Pobaw się 5 demami w lekcjach'], en: ['Lab rat', 'Play with 5 lesson demos'], f: s => s.labs >= 5 },
  { id: 'gdd', ico: '🗂️', pl: ['Pierwszy GDD', 'Zapisz one-pager w Warsztacie'], en: ['First GDD', 'Save a one-pager in the Workshop'], f: s => s.sbRuns >= 1 },
  { id: 'perfect', ico: '🌟', pl: ['Perfekcjonista', 'Lekcja na 3 gwiazdki'], en: ['Perfectionist', 'A 3-star lesson'], f: s => s.perfect >= 1 },
  { id: 'streak3', ico: '📅', pl: ['3 dni z rzędu', 'Nauka 3 dni pod rząd'], en: ['3-day streak', 'Learning 3 days in a row'], f: s => s.streak >= 3 },
  { id: 'streak7', ico: '🗓️', pl: ['Tydzień nauki', '7 dni z rzędu'], en: ['Week of learning', '7 days in a row'], f: s => s.streak >= 7 },
  { id: 'xp500', ico: '💎', pl: ['500 XP', 'Zdobądź 500 XP'], en: ['500 XP', 'Earn 500 XP'], f: s => s.xp >= 500 },
  { id: 'xp2000', ico: '💠', pl: ['2000 XP', 'Zdobądź 2000 XP'], en: ['2000 XP', 'Earn 2000 XP'], f: s => s.xp >= 2000 },
);
statsOf = function (st) {
  const C = course(); let okCount = 0, first = 0, puzOk = 0, numOk = 0, errOk = 0, projOk = 0;
  const types = {}; C.forEach(ch => ch.lessons.forEach(L => L.tasks.forEach(t => types[t.id] = t)));
  for (const id in st.done) { const d = st.done[id]; if (!d.ok) continue; okCount++; if (d.first) first++; const t = types[id]; if (!t) continue; if (t.t === 'order' || t.t === 'match' || t.t === 'cat') puzOk++; if (t.t === 'num') numOk++; if (t.t === 'err') errOk++; if (t.t === 'proj') projOk++; }
  const perfect = Object.values(st.stars || {}).filter(x => x >= 3).length;
  return { okCount, first, puzOk, numOk, errOk, projOk, perfect, bestCombo: st.bestCombo || 0, streak: (S.streak && S.streak.n) || 0, xp: st.xp || 0, sbRuns: st.sbRuns || 0, labs: Object.keys(S.labs || {}).length };
};

/* ---------- lekcja ---------- */
lessonView = function () {
  const C = course(), ch = C[V.ci], L = ch && ch.lessons[V.li]; if (!L) { V.view = 'welcome'; return welcomeView(); }
  const ts = stageTasks(L), lp = lessonProg(L);
  const head = `<div class="crumb">// ${esc(chName(ch))} › ${esc(fname(V.ci, V.li, L))}</div><h1>${chIcon(ch)} ${W().les} ${V.ci + 1}.${V.li + 1}: ${esc(L.title)}</h1>
<div class="lesson-nav"><button class="${V.phase === 'theory' ? 'on' : ''}" data-act="phase" data-a="theory">📖 ${tr('theory')}</button><button class="${V.phase !== 'theory' ? 'on' : ''}" data-act="phase" data-a="tasks">🧩 ${tr('tasks')} (${lp.d}/${lp.n})</button></div>`;
  if (V.phase === 'theory') {
    let h = `<div class="readme gd">${L.theory}</div>`;
    if (L.more) h += S.stage >= 2 ? `<div class="readme more"><b>${tr('more')}</b>${L.more}</div>` : `<details class="readme more"><summary>${tr('more')}</summary>${L.more}</details>`;
    h += `<div class="row-btns"><button class="btn pri" data-act="phase" data-a="tasks">${tr('toTasks', { n: ts.length })}</button></div>`;
    return `<div class="doc">${head}${h}</div>`;
  }
  if (V.phase === 'done') return `<div class="doc">${head}${doneView(L)}</div>`;
  if (!ts.length) return `<div class="doc">${head}<p class="muted">—</p></div>`;
  if (V.ti >= ts.length || V.ti < 0) V.ti = 0;
  const t = ts[V.ti];
  const dots = ts.map((x, i) => { const d = S.done[x.id]; return `<i class="${d && d.ok ? 'ok' : d && d.tries ? 'fail' : ''} ${i === V.ti ? 'cur' : ''}" data-act="gotask" data-a="${i}" title="${i + 1}"></i>`; }).join('');
  return `<div class="doc">${head}<div class="tprog">${dots}</div>${taskView(t, ts)}</div>`;
};

/* ---------- zadania ---------- */
const TICO3 = { quiz: '❓', multi: '☑️', tf: '⚖️', order: '🔢', match: '🔗', cat: '🗂️', num: '🧮', fill: '✍️', err: '🔍', proj: '📜' };
typeChip = function (t) { return `<span class="chip acc">${TICO3[t.t] || '❓'} ${tr('t_' + t.t)}</span>`; };
const tries = t => (S.done[t.id] && S.done[t.id].tries) || 0;
const canReveal = t => tries(t) >= 2 && !(S.done[t.id] && S.done[t.id].ok);
function revealBtn(t, A) { return (!A.right && canReveal(t) && !A.shown) ? `<button class="btn ghost" data-act="gdreveal">${tr('showAns')}</button>` : ''; }
function hintBtn(t, A) { return t.hint && !A.right ? `<button class="btn ghost" data-act="hint">${tr('hint')}</button>` : ''; }
function checkRow(t, A, extra) { return A.right ? '' : `<div class="row-btns"><button class="btn pri" data-act="gdcheck">${tr('check')}</button>${hintBtn(t, A)}${revealBtn(t, A)}${extra || ''}</div>`; }
function orderOf(t, A) { if (!A.ord || A.ord.length !== t.items.length) A.ord = t.items.map((_, i) => i); return A.ord; }
function rightOf(t, A) { if (!A.pair || A.pair.length !== t.left.length) A.pair = t.left.map(() => -1); return A.pair; }
function catOf(t, A) { if (!A.cat || A.cat.length !== t.items.length) A.cat = t.items.map(() => -1); return A.cat; }

taskView = function (t, ts) {
  const A = V.ans[t.id] || (V.ans[t.id] = {});
  const done = S.done[t.id] && S.done[t.id].ok;
  const lock = A.right || A.shown;
  let h = `<div class="task gdt gdt-${t.t}"><div class="qh">${typeChip(t)}<span class="chip">${tr('q', { i: V.ti + 1, n: ts.length })}</span><span class="chip">${'●'.repeat(t.l)}${'○'.repeat(3 - t.l)}</span>${done ? `<span class="chip" style="color:var(--ok)">✔</span>${taskSec(t.id) ? `<span class="chip" title="${esc(tr('timeSpent'))}">⏱ ${fmtDur(taskSec(t.id))}</span>` : ''}` : `<span class="chip ttimer" id="ttimer" data-id="${t.id}" title="${esc(tr('timeLive'))}">⏱ ${fmtDur(liveSec(t.id))}</span>${awayOf(t.id).n ? `<span class="chip" id="tawaychip" title="${esc(tr('awayLive'))}">👀 ${awayOf(t.id).n}</span>` : ''}`}</div>`;
  h += `<div class="qtext">${t.q}</div>`;
  if (t.img) h += `<div class="gfig">${t.img}</div>`;
  const solShown = (done || A.shown) ? sec(t) : null;
  switch (t.t) {
    case 'quiz': {
      const rnd = seeded(t.id), order = t.opts.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      h += `<div class="opts">${order.map((oi, k) => { const cls = (A.right || done) && isRightOpt(t, oi) ? 'right' : (A.wrong || []).includes(oi) ? 'wrong' : '';
        return `<button class="opt ${cls}" data-act="quiz" data-a="${oi}" ${A.right ? 'disabled' : ''}><span class="lt">${'ABCDE'[k]}</span><span class="ot">${t.opts[oi]}</span></button>`; }).join('')}</div>`;
      if (hintBtn(t, A)) h += `<div class="row-btns">${hintBtn(t, A)}</div>`;
      break;
    }
    case 'multi': {
      const sel = A.sel || (A.sel = []); const good = solShown ? solShown.sol || [] : null;
      h += `<div class="muted small">${tr('pickAll')}</div><div class="opts multi">${t.opts.map((o, i) => { const on = sel.includes(i); const cls = good ? (good.includes(o) ? 'right' : on ? 'wrong' : '') : (A.res && on ? (A.res[i] ? 'right' : 'wrong') : '');
        return `<button class="opt ${on ? 'on' : ''} ${cls}" data-act="gdsel" data-a="${i}" ${lock ? 'disabled' : ''}><span class="lt">${on ? '✔' : ''}</span><span class="ot">${o}</span></button>`; }).join('')}</div>`;
      h += checkRow(t, A); break;
    }
    case 'tf': {
      const v = A.tf || (A.tf = t.stmts.map(() => null)); const sol = solShown ? String(solShown.sol || '') : '';
      h += `<div class="tflist">${t.stmts.map((s, i) => { const res = sol ? (String(v[i] ? 1 : 0) === sol[i] && v[i] !== null ? 'okb' : 'badb') : A.res ? (A.res[i] ? 'okb' : 'badb') : '';
        return `<div class="tfrow ${res}"><span class="tfs">${s}</span><span class="tfbtns"><button class="tfb ${v[i] === true ? 'on' : ''} ${sol && sol[i] === '1' ? 'sol' : ''}" data-act="gdtf" data-a="${i}:1" ${lock ? 'disabled' : ''}>✔ ${tr('true')}</button><button class="tfb ${v[i] === false ? 'on' : ''} ${sol && sol[i] === '0' ? 'sol' : ''}" data-act="gdtf" data-a="${i}:0" ${lock ? 'disabled' : ''}>✘ ${tr('false')}</button></span></div>`; }).join('')}</div>`;
      h += checkRow(t, A); break;
    }
    case 'order': {
      const ord = orderOf(t, A); const sol = solShown ? solShown.sol : null;
      const list = sol || ord.map(i => t.items[i]);
      h += `<div class="muted small">${tr('dragHint')}</div><ol class="ordlist ${lock ? 'lock' : ''}" id="ordlist">${list.map((it, k) => `<li class="orditem ${A.res ? (A.res[k] ? 'okb' : 'badb') : ''} ${sol ? 'okb' : ''}" draggable="${lock ? 'false' : 'true'}" data-k="${k}"><span class="ordn">${k + 1}</span><span class="ordt">${it}</span>${lock ? '' : `<span class="ordb"><button data-act="gdmove" data-a="${k}:-1" ${k === 0 ? 'disabled' : ''} aria-label="up">▲</button><button data-act="gdmove" data-a="${k}:1" ${k === list.length - 1 ? 'disabled' : ''} aria-label="down">▼</button></span>`}</li>`).join('')}</ol>`;
      h += checkRow(t, A); break;
    }
    case 'match': {
      const pr = rightOf(t, A); const sol = solShown ? solShown.sol : null; const cols = ['#7c4dff', '#ff7043', '#29b6f6', '#66bb6a', '#ffb300', '#ec407a', '#26a69a'];
      h += `<div class="muted small">${tr('matchHint')}</div><div class="matchbox">${t.left.map((l, i) => { const ri = sol ? t.right.indexOf(sol[i]) : pr[i]; const res = sol ? 'okb' : A.res ? (A.res[i] ? 'okb' : 'badb') : '';
        return `<div class="mrow ${res}"><div class="mleft ${A.pick === i ? 'pick' : ''}" data-act="gdpick" data-a="${i}" style="--mc:${cols[i % cols.length]}"><span class="mdot"></span>${l}</div><div class="marrow">➜</div><div class="mright">${lock ? `<span class="mval">${ri >= 0 ? t.right[ri] : '—'}</span>` : `<select class="msel" data-m="${i}"><option value="-1">${tr('choose')}</option>${t.right.map((r, k) => `<option value="${k}" ${ri === k ? 'selected' : ''}>${esc(r.replace(/<[^>]+>/g, ''))}</option>`).join('')}</select>`}</div></div>`; }).join('')}</div>`;
      h += checkRow(t, A); break;
    }
    case 'cat': {
      const cv = catOf(t, A); const sol = solShown ? solShown.sol : null;
      h += `<div class="muted small">${tr('catHint')}</div><div class="catbox">${t.items.map((it, i) => { const c = sol ? sol[i] : cv[i]; const res = sol ? 'okb' : A.res ? (A.res[i] ? 'okb' : 'badb') : '';
        return `<div class="catrow ${res}"><span class="catit">${it}</span><span class="catbtns">${t.cats.map((cn, k) => `<button class="catb cat${k} ${c === k ? 'on' : ''}" data-act="gdcat" data-a="${i}:${k}" ${lock ? 'disabled' : ''}>${cn}</button>`).join('')}</span></div>`; }).join('')}</div>`;
      h += checkRow(t, A); break;
    }
    case 'num': {
      const v = A.num != null ? A.num : '';
      h += `<div class="numbox"><input class="inp numin ${A.res === false ? 'badb' : A.right ? 'okb' : ''}" id="numin" inputmode="decimal" value="${esc(solShown && !A.num ? solShown.sol : v)}" placeholder="${tr('yourAnswer')}" ${lock ? 'disabled' : ''}>${t.unit ? `<span class="numunit">${esc(t.unit)}</span>` : ''}</div>${t.dp ? `<div class="muted small">${tr('dpHint', { n: t.dp })}</div>` : `<div class="muted small">${tr('intHint')}</div>`}`;
      if (solShown && solShown.calc) h += `<div class="pybox l">🧮 ${solShown.calc}</div>`;
      h += checkRow(t, A); break;
    }
    case 'fill': {
      const parts = String(t.text).split('___'); const sol = solShown ? solShown.sol : null; let html = '';
      parts.forEach((p, i) => { html += p; if (i < parts.length - 1) { const val = sol && !A.right ? sol[i] : (A.vals ? A.vals[i] || '' : ''); html += `<input class="blank ${A.res ? (A.res[i] ? 'okb' : 'badb') : ''} ${sol ? 'okb' : ''}" data-blank="${i}" style="width:${Math.max(6, (t.answ || [])[i] || 6) + 2}ch" value="${esc(val)}" autocapitalize="off" autocomplete="off" spellcheck="false" ${lock ? 'disabled' : ''}>`; } });
      h += `<div class="filltext">${html}</div>`;
      h += checkRow(t, A); break;
    }
    case 'err': {
      h += `<div class="muted small">${tr('errHint')}</div><div class="errdoc"><div class="errhead">📜 ${tr('errDoc')}</div>${t.lines.map((ln, i) => { const right = (A.right || done) && Seal.h(t.id, i) === t.lh; return `<div class="errln ${right ? 'right' : (A.wrong || []).includes(i) ? 'wrong' : ''}" data-act="${A.right ? '' : 'gderr'}" data-a="${i}"><span class="errn">${i + 1}</span><span>${ln}</span></div>`; }).join('')}</div>`;
      if (hintBtn(t, A)) h += `<div class="row-btns">${hintBtn(t, A)}</div>`;
      break;
    }
    case 'proj': {
      const d = projDraft(t);
      h += `<div class="projbox">${t.fields.map((f, i) => { const n = wordsOf(d.f[i]); return `<label class="projf"><span class="projl">${i + 1}. ${f.label} <small class="muted">(${tr('minWords', { n: f.min })})</small><span class="wc ${n >= f.min ? 'ok' : ''}" id="wc${i}">${n}/${f.min}</span></span><textarea class="inp projta" data-pf="${i}" rows="${f.min > 40 ? 6 : f.min > 15 ? 4 : 2}" placeholder="${esc(f.hint)}" ${done && !A.editing ? 'readonly' : ''}>${esc(d.f[i] || '')}</textarea></label>`; }).join('')}</div>`;
      h += `<div class="projcheck"><b>✅ ${tr('selfCheck')}</b>${t.check.map((c, i) => `<label class="pcl"><input type="checkbox" data-pc="${i}" ${d.c[i] ? 'checked' : ''} ${done && !A.editing ? 'disabled' : ''}> ${c}</label>`).join('')}</div>`;
      h += `<div class="muted small">👩‍🏫 ${tr('projTeacher')}</div>`;
      if (!done) h += `<div class="row-btns"><button class="btn pri" data-act="gdcheck">📤 ${tr('projSubmit')}</button>${hintBtn(t, A)}</div>`;
      else if (A.editing) h += `<div class="row-btns"><button class="btn pri" data-act="gdprojsave">💾 ${tr('projSave')}</button></div>`;
      else h += `<div class="row-btns"><button class="btn ghost" data-act="gdprojcopy">📋 ${tr('projCopy')}</button><button class="btn ghost" data-act="gdprojedit">✏️ ${tr('projEdit')}</button></div>`;
      if (done && sec(t).sol) h += `<details class="readme more"><summary>💡 ${tr('projExample')}</summary>${sec(t).sol}</details>`;
      break;
    }
  }
  if (A.hint && t.hint) h += `<div class="pybox l">💡 ${t.hint}</div>`;
  if (A.shown && !A.right) h += `<div class="fb shownf"><div class="big">👀 ${tr('shownTitle')}</div>${sec(t).why ? `<div><b>${tr('why')}</b> ${sec(t).why}</div>` : ''}${t.t === 'err' && sec(t).fix ? `<div style="margin-top:6px"><b>${tr('fixIs')}</b> ${sec(t).fix}</div>` : ''}<div class="row-btns"><button class="btn" data-act="gdretry">↺ ${tr('tryAgain')}</button></div></div>`;
  if (A.right || (done && A.showDone)) h += feedback(t, A);
  else if (A.badMsg && !A.shown) h += `<div class="fb badf"><div class="big">🙈 ${A.badMsg}</div>${tr('retry')}</div>`;
  if (done && !A.right) h += `<div class="row-btns"><button class="btn pri" data-act="nexttask">${V.ti === ts.length - 1 ? tr('finish') : tr('next')}</button></div>`;
  return h + '</div>';
};
feedback = function (t, A) {
  const s = sec(t);
  return `<div class="fb good"><div class="big">🎉 ${A.praise || ''} ${A.xp ? `<span class="xpfly">+${A.xp} XP</span>` : ''}</div>${s.why ? `<div><b>${tr('why')}</b> ${s.why}</div>` : ''}${t.t === 'err' && s.fix ? `<div style="margin-top:6px"><b>${tr('fixIs')}</b> ${s.fix}</div>` : ''}${t.t === 'num' && s.calc ? `<div style="margin-top:6px">🧮 ${s.calc}</div>` : ''}
<div class="row-btns"><button class="btn pri" data-act="nexttask">${V.ti === stageTasks(course()[V.ci].lessons[V.li]).length - 1 ? tr('finish') : tr('next')}</button></div></div>`;
};
function projDraft(t) { const d = S.drafts[t.id]; if (d && typeof d === 'object' && d.f) return d; return { f: t.fields.map(() => ''), c: t.check.map(() => false) }; }
function syncInputs(t, A) {
  if (!t) return;
  if (t.t === 'fill') document.querySelectorAll('.blank').forEach(b => { A.vals = A.vals || []; A.vals[+b.dataset.blank] = b.value; });
  if (t.t === 'num') { const i = document.getElementById('numin'); if (i && !i.disabled) A.num = i.value; }
  if (t.t === 'match') document.querySelectorAll('.msel').forEach(s => { rightOf(t, A)[+s.dataset.m] = +s.value; });
  if (t.t === 'proj' && (!(S.done[t.id] && S.done[t.id].ok) || A.editing)) { const d = projDraft(t); document.querySelectorAll('.projta').forEach(x => { d.f[+x.dataset.pf] = x.value; }); document.querySelectorAll('[data-pc]').forEach(x => { d.c[+x.dataset.pc] = x.checked; }); S.drafts[t.id] = d; saveSoon(); }
}
syncEditor = function () { const t = curTask(); if (t) syncInputs(t, V.ans[t.id] || (V.ans[t.id] = {})); };

/* sprawdzanie */
function gdCheck() {
  const t = curTask(); if (!t) return; const A = V.ans[t.id] || (V.ans[t.id] = {}); syncInputs(t, A);
  const ok = () => { A.badMsg = null; A.res = null; good(t, A); };
  switch (t.t) {
    case 'multi': { const sel = (A.sel || []).slice(); if (!sel.length) return toast('☝️ ' + tr('pickSome')); const txt = sel.map(i => t.opts[i]).sort().join(SEP); if (Seal.h(t.id, txt) === t.ah) ok(); else bad(t, A, tr('multiBad')); break; }
    case 'tf': { const v = A.tf || []; if (v.some(x => x === null || x === undefined)) return toast('☝️ ' + tr('tfAll')); const bits = v.map(x => (x ? 1 : 0)).join(''); if (Seal.h(t.id, bits) === t.ah) ok(); else bad(t, A, tr('tfBad')); break; }
    case 'order': { const ord = orderOf(t, A); if (Seal.h(t.id, ord.map(i => t.items[i]).join(SEP)) === t.ah) ok(); else bad(t, A, tr('orderBad')); break; }
    case 'match': { const pr = rightOf(t, A); if (pr.some(x => x < 0)) return toast('☝️ ' + tr('matchAll')); if (new Set(pr).size !== pr.length) return toast('☝️ ' + tr('matchDup')); if (Seal.h(t.id, pr.map(i => t.right[i]).join(SEP)) === t.ah) ok(); else bad(t, A, tr('matchBad')); break; }
    case 'cat': { const cv = catOf(t, A); if (cv.some(x => x < 0)) return toast('☝️ ' + tr('catAll')); if (Seal.h(t.id, cv.join(',')) === t.ah) ok(); else bad(t, A, tr('catBad')); break; }
    case 'num': { const raw = String(A.num || '').trim().replace(/\s/g, '').replace(',', '.').replace(/[^\d.\-]/g, ''); if (raw === '' || isNaN(+raw)) return toast('☝️ ' + tr('numNeed')); if (Seal.h(t.id, nrmN(+raw, t.dp || 0)) === t.ah) ok(); else { A.res = false; bad(t, A, tr('numBad')); } break; }
    case 'fill': { A.res = t.ansh.map((acc, i) => acc.includes(Seal.h(t.id + '#' + i, nrmF((A.vals || [])[i])))); if (A.res.every(Boolean)) ok(); else bad(t, A, tr('fillBad', { n: A.res.filter(x => !x).length })); break; }
    case 'proj': {
      const d = projDraft(t); const short = t.fields.map((f, i) => wordsOf(d.f[i]) < f.min ? i + 1 : 0).filter(Boolean);
      if (short.length) { A.badMsg = tr('projShort', { n: short.join(', ') }); kapiSay(A.badMsg, 'think'); renderMain(); return; }
      if (d.c.filter(Boolean).length < t.check.length) { A.badMsg = tr('projCheck'); kapiSay(A.badMsg, 'think'); renderMain(); return; }
      S.proofs = S.proofs || {}; S.proofs[t.id] = t.fields.map((f, i) => `## ${f.label.replace(/<[^>]+>/g, '')}\n${d.f[i].trim()}`).join('\n\n');
      ok(); A.praise = tr('projOk') + ' ' + A.praise; break;
    }
  }
  renderMain();
}
// które elementy są na dobrym miejscu (podpowiedź po 2 nieudanych próbach)
function markParts(t, A) {
  const s = sec(t).sol; if (!s) return;
  if (t.t === 'order') A.res = orderOf(t, A).map((i, k) => t.items[i] === s[k]);
  if (t.t === 'match') A.res = rightOf(t, A).map((ri, k) => t.right[ri] === s[k]);
  if (t.t === 'cat') A.res = catOf(t, A).map((c, k) => c === s[k]);
  if (t.t === 'tf') A.res = (A.tf || []).map((v, k) => String(v ? 1 : 0) === String(s)[k]);
  if (t.t === 'multi') A.res = t.opts.map(o => s.includes(o));
}
const _bad0 = bad;
bad = function (t, A, msg) { _bad0(t, A, msg); if (tries(t) >= 2 && ['order', 'match', 'cat', 'tf', 'multi'].includes(t.t)) { markParts(t, A); if (t.t !== 'multi') A.badMsg += ' ' + tr('partsShown'); } };
function errAnswer(n) { const t = curTask(), A = V.ans[t.id]; if (Seal.h(t.id, n) === t.lh) { A.badMsg = null; good(t, A); } else { A.wrong = (A.wrong || []).concat(n); bad(t, A, tr('errBad')); } renderMain(); }

/* przeciąganie w zadaniu „Ułóż” */
function wireOrder() {
  const list = document.getElementById('ordlist'); if (!list || list.classList.contains('lock')) return;
  let from = null;
  list.querySelectorAll('.orditem').forEach(li => {
    li.addEventListener('dragstart', e => { from = +li.dataset.k; li.classList.add('drag'); try { e.dataTransfer.setData('text/plain', String(from)); e.dataTransfer.effectAllowed = 'move'; } catch (x) { } });
    li.addEventListener('dragend', () => li.classList.remove('drag'));
    li.addEventListener('dragover', e => { e.preventDefault(); li.classList.add('over'); });
    li.addEventListener('dragleave', () => li.classList.remove('over'));
    li.addEventListener('drop', e => { e.preventDefault(); li.classList.remove('over'); const to = +li.dataset.k; if (from === null || from === to) return; const t = curTask(); const A = V.ans[t.id]; const ord = orderOf(t, A); const [x] = ord.splice(from, 1); ord.splice(to, 0, x); A.res = null; beep('click'); renderMain(); });
  });
}
const _afterRender1 = afterRender;
afterRender = function () {
  _afterRender1(); wireOrder();
  if (window.LAB) LAB.mountAll(document);
  document.querySelectorAll('.projta').forEach(x => x.addEventListener('input', () => { const t = curTask(); if (!t) return; const f = t.fields[+x.dataset.pf]; const n = wordsOf(x.value); const wc = document.getElementById('wc' + x.dataset.pf); if (wc) { wc.textContent = n + '/' + f.min; wc.classList.toggle('ok', n >= f.min); } syncInputs(t, V.ans[t.id] || (V.ans[t.id] = {})); }));
  document.querySelectorAll('.msel').forEach(s => s.addEventListener('change', () => { const t = curTask(); const A = V.ans[t.id]; rightOf(t, A)[+s.dataset.m] = +s.value; A.res = null; }));
  const ni = document.getElementById('numin'); if (ni) ni.addEventListener('keydown', e => { if (e.key === 'Enter') gdCheck(); });
};

/* ---------- Warsztat projektanta (zamiast placu zabaw) ---------- */
const WS = { tab: 'gdd' };
const GDD_FIELDS = () => [
  ['title', L2('Tytuł roboczy', 'Working title'), L2('np. Kapi i Zaginiona Pomarańcza', 'e.g. Kapi and the Lost Orange')],
  ['pitch', L2('Pitch (1–2 zdania)', 'Pitch (1–2 sentences)'), L2('Gra o… w której gracz…', 'A game about… where the player…')],
  ['genre', L2('Gatunek i platforma', 'Genre and platform'), L2('np. platformówka 2D, PC + Switch', 'e.g. 2D platformer, PC + Switch')],
  ['player', L2('Grupa docelowa', 'Target audience'), L2('Kto zagra? Ile ma lat, jaki typ gracza?', 'Who will play? Age, player type?')],
  ['goal', L2('Cel gracza', 'Player goal'), L2('Co gracz chce osiągnąć?', 'What does the player want to achieve?')],
  ['loop', L2('Pętla rozgrywki (core loop)', 'Core loop'), L2('np. zbieraj → ulepszaj → walcz → zbieraj', 'e.g. gather → upgrade → fight → gather')],
  ['mech', L2('Kluczowe mechaniki (3)', 'Key mechanics (3)'), L2('Czasowniki gracza: skacz, buduj, handluj…', 'Player verbs: jump, build, trade…')],
  ['usp', L2('Co wyróżnia grę (USP)', 'What makes it unique (USP)'), L2('Dlaczego ktoś wybierze właśnie ją?', 'Why would someone pick it?')],
  ['art', L2('Styl graficzny i dźwięk', 'Art style and sound'), L2('np. pixel art, ciepłe kolory, chiptune', 'e.g. pixel art, warm colours, chiptune')],
  ['risk', L2('Największe ryzyko', 'Biggest risk'), L2('Co może pójść nie tak i jak to sprawdzisz?', 'What may go wrong and how will you test it?')],
];
const JAM = {
  pl: { theme: ['Tylko jedno życie', 'Małe jest piękne', 'Wszystko jest połączone', 'Na krawędzi', 'Odwrócone role', 'Ostatnia szansa', 'Pod powierzchnią', 'Ciągle rośnie', 'Dwa światy', 'Nie jesteś sam', 'Koniec to początek', 'Ucieczka', 'Zbyt wiele', 'Cień', 'Pętla czasu', 'Pokrętło głośności', 'Kapibara ratuje świat', 'Zrób to bez skakania'],
        rule: ['tylko 2 przyciski', 'maksymalnie 4 kolory', 'cała gra w jednym pomieszczeniu', 'bez tekstu w grze', 'gra trwa 3 minuty', 'sterowanie tylko myszką', 'losowa mapa przy każdej rozgrywce', 'gracz nie może zaatakować', 'tryb dla 2 graczy na jednym ekranie', 'dźwięk jest częścią mechaniki', 'gracz zaczyna jako najsilniejszy i słabnie'],
        genre: ['platformówka', 'gra logiczna', 'roguelike', 'symulator', 'gra rytmiczna', 'tower defense', 'przygodówka point-and-click', 'gra karciana', 'wyścigi', 'survival', 'gra narracyjna', 'puzzle fizyczne'] },
  en: { theme: ['Only one life', 'Small is beautiful', 'Everything is connected', 'On the edge', 'Roles reversed', 'Last chance', 'Beneath the surface', 'It keeps growing', 'Two worlds', 'You are not alone', 'The end is the beginning', 'Escape', 'Too many', 'Shadow', 'Time loop', 'Volume knob', 'A capybara saves the world', 'Do it without jumping'],
        rule: ['only 2 buttons', 'at most 4 colours', 'the whole game in one room', 'no text in the game', 'a session lasts 3 minutes', 'mouse-only controls', 'a random map every run', 'the player cannot attack', '2 players on one screen', 'sound is part of the mechanics', 'you start strongest and get weaker'],
        genre: ['platformer', 'puzzle game', 'roguelike', 'simulator', 'rhythm game', 'tower defense', 'point-and-click adventure', 'card game', 'racing', 'survival', 'narrative game', 'physics puzzle'] },
};
sandboxView = function () {
  const tabs = [['gdd', '📜 ' + L2('One-pager GDD', 'GDD one-pager')], ['jam', '🎲 ' + L2('Losowanie game jamu', 'Game jam roller')], ['bal', '⚔️ ' + L2('Kalkulator balansu', 'Balance calculator')], ['lab', '🧪 ' + L2('Laboratorium', 'Lab')]];
  let h = `<div class="doc"><h1>🛠️ ${tr('sandbox')}</h1><p class="muted">${tr('sbDescA')}</p><div class="ftabs wstabs">${tabs.map(([k, n]) => `<button class="ftab ${WS.tab === k ? 'on' : ''}" data-act="wstab" data-a="${k}">${n}</button>`).join('')}</div>`;
  if (WS.tab === 'gdd') {
    const g = S.gdd || {};
    h += `<div class="readme gd"><p>${L2('Jednostronicowy dokument projektu – szybki sposób, żeby opisać pomysł na grę przed prototypem. Zapisuje się na tym urządzeniu; możesz go pobrać jako plik .md.', 'A one-page design document – a quick way to describe a game idea before prototyping. It is saved on this device; you can download it as a .md file.')}</p></div><div class="projbox">${GDD_FIELDS().map(([k, l, ph]) => `<label class="projf"><span class="projl">${l}</span><textarea class="inp" data-gdd="${k}" rows="${k === 'title' ? 1 : 2}" placeholder="${esc(ph)}">${esc(g[k] || '')}</textarea></label>`).join('')}</div>
<div class="row-btns"><button class="btn pri" data-act="gddsave">💾 ${L2('Zapisz', 'Save')}</button>${canSave() ? `<button class="btn" data-act="gdddl">⬇️ ${L2('Pobierz .md', 'Download .md')}</button>` : ''}<button class="btn ghost" data-act="gddcopy">📋 ${L2('Kopiuj', 'Copy')}</button><button class="btn ghost" data-act="gddclear">🗑 ${L2('Wyczyść', 'Clear')}</button></div>`;
  } else if (WS.tab === 'jam') {
    const r = WS.jam;
    h += `<div class="readme gd"><p>${L2('Wylosuj temat, gatunek i ograniczenie – jak na prawdziwym game jamie. Ograniczenia pobudzają kreatywność!', 'Roll a theme, a genre and a constraint – just like at a real game jam. Constraints boost creativity!')}</p></div><div class="row-btns"><button class="btn pri" data-act="jamroll">🎲 ${L2('Losuj', 'Roll')}</button></div>
${r ? `<div class="gcards" style="--cols:3"><div class="gcard jamc"><div class="gi">🎯</div><b>${L2('Temat', 'Theme')}</b><p class="big">${esc(r[0])}</p></div><div class="gcard jamc"><div class="gi">🎮</div><b>${L2('Gatunek', 'Genre')}</b><p class="big">${esc(r[1])}</p></div><div class="gcard jamc"><div class="gi">⛓️</div><b>${L2('Ograniczenie', 'Constraint')}</b><p class="big">${esc(r[2])}</p></div></div>${KAPI_INLINE(L2('Masz 48 godzin. Zacznij od najmniejszej grywalnej wersji (MVP), a dopiero potem dodawaj ozdobniki!', 'You have 48 hours. Start with the smallest playable version (MVP), then add the polish!'))}` : ''}`;
  } else if (WS.tab === 'bal') {
    h += `<div class="readme gd"><p>${L2('Porównaj dwie jednostki: ile ciosów i sekund potrzeba, żeby pokonać przeciwnika (TTK – time to kill)?', 'Compare two units: how many hits and seconds to defeat the opponent (TTK – time to kill)?')}</p></div><div class="gdemo" data-demo="duel" data-o='{"big":1}'></div><div class="gdemo" data-demo="curve" data-o='{}'></div>`;
  } else {
    h += `<div class="readme gd"><p>${L2('Wszystkie interaktywne dema z lekcji w jednym miejscu.', 'All interactive lesson demos in one place.')}</p></div>${(window.LAB ? LAB.list() : []).map(d => `<h3>${d.ico} ${esc(d.name[S.lang] || d.name.pl)}</h3><div class="gdemo" data-demo="${d.id}" data-o='{}'></div>`).join('')}`;
  }
  return h + '</div>';
};
const KAPI_INLINE = t => `<div class="kapisay"><i class="cpy"></i><div class="bubble">${t}</div></div>`;
function gddText() { const g = S.gdd || {}; return `# ${g.title || 'GDD'}\n\n` + GDD_FIELDS().filter(([k]) => k !== 'title').map(([k, l]) => `## ${l}\n${(g[k] || '').trim() || '—'}`).join('\n\n') + `\n\n— CappyPasta - Game Design · ${S.name || ''} · ${todayStr()}\n`; }
function gddSync() { S.gdd = S.gdd || {}; document.querySelectorAll('[data-gdd]').forEach(x => { S.gdd[x.dataset.gdd] = x.value; }); }

/* ---------- źródła (bibliografia) ---------- */
function sourcesHtml() {
  const B = window.GD_BIB || [];
  return `<p class="muted">${L2('Treści kursu zostały napisane na podstawie poniższych materiałów (parafraza i opracowanie własne). Przykłady gier i dane rynkowe pochodzą z publicznie dostępnych źródeł.', 'The course content is based on the materials below (paraphrased and adapted). Game examples and market data come from publicly available sources.')}</p><ol class="biblist">${B.map(b => `<li>${b[S.lang] || b.pl}</li>`).join('')}</ol>
<p class="muted small">${L2('Licencje: kod aplikacji – MIT; treść kursu – CC BY-SA 4.0 (utwór zależny od „Gamebook” P. Milewskiego i M. Tymińskiej, CC BY-SA 4.0).', 'Licences: app code – MIT; course content – CC BY-SA 4.0 (a derivative of “Gamebook” by P. Milewski and M. Tymińska, CC BY-SA 4.0).')}</p>`;
}
function sourcesModal() { modal(`<div class="mh">📚 ${tr('sources')}<button class="btn sm ghost" data-act="close">✕</button></div><div class="mb">${sourcesHtml()}</div>`); }
const _welcome0 = welcomeView;
welcomeView = function () { return _welcome0().replace(/<\/div>\s*$/, `<div class="quick"><button class="qk" data-act="gdsources"><span class="e">📚</span><span><b>${tr('sources')}</b><small>${tr('sourcesD')}</small></span></button></div></div>`); };

/* ---------- panel nauczyciela: odpowiedzi w zadaniach projektowych ---------- */
if (typeof studentDetails === 'function') {
  const _sd0 = studentDetails;
  studentDetails = function (k) {
    _sd0(k); const o = (typeof T !== 'undefined' && T.students) ? T.students[k] : null; if (!o) return;
    const ix = taskIndex(); const items = Object.keys(o.proof || {}).filter(id => ix[id] && ix[id].t === 'proj');
    const mb = document.querySelector('#ov .mb'); if (!mb) return;
    mb.insertAdjacentHTML('beforeend', `<h3 style="margin-top:14px">📜 ${tr('projAnswers')} (${items.length})</h3>${items.length ? items.map(id => `<details class="readme more"><summary>${esc(id.replace(/^\w+:/, ''))} – ${ix[id].q.replace(/<[^>]+>/g, '').slice(0, 90)}…</summary><pre class="projpre">${esc(o.proof[id])}</pre></details>`).join('') : `<p class="muted">${tr('tNone')}</p>`}`);
  };
}

/* ---------- zdarzenia (przed ogólną obsługą z app.js) ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, a = el.dataset.a;
  const own = ['gdcheck', 'gdsel', 'gdtf', 'gdmove', 'gdcat', 'gdpick', 'gderr', 'gdreveal', 'gdretry', 'gdprojcopy', 'gdprojedit', 'gdprojsave', 'hint', 'wstab', 'gddsave', 'gdddl', 'gddcopy', 'gddclear', 'jamroll', 'gdsources', 'runcur', 'checkfill', 'revealfill'];
  if (!own.includes(act)) return;
  e.stopImmediatePropagation();
  const t = V.view === 'lesson' && V.phase === 'tasks' ? curTask() : null; const A = t ? (V.ans[t.id] || (V.ans[t.id] = {})) : null;
  if (t && A) syncInputs(t, A);
  switch (act) {
    case 'gdcheck': case 'checkfill': return gdCheck();
    case 'gdsel': { const i = +a; A.sel = A.sel || []; A.sel = A.sel.includes(i) ? A.sel.filter(x => x !== i) : A.sel.concat(i); A.res = null; beep('click'); return renderMain(); }
    case 'gdtf': { const [i, v] = a.split(':').map(Number); A.tf = A.tf || t.stmts.map(() => null); A.tf[i] = !!v; A.res = null; return renderMain(); }
    case 'gdmove': { const [k, d] = a.split(':').map(Number); const ord = orderOf(t, A); const j = k + d; if (j < 0 || j >= ord.length) return; [ord[k], ord[j]] = [ord[j], ord[k]]; A.res = null; beep('click'); return renderMain(); }
    case 'gdcat': { const [i, c] = a.split(':').map(Number); catOf(t, A)[i] = c; A.res = null; beep('click'); return renderMain(); }
    case 'gdpick': { A.pick = A.pick === +a ? null : +a; const s = document.querySelector(`.msel[data-m="${a}"]`); if (s) s.focus(); return; }
    case 'gderr': return errAnswer(+a);
    case 'hint': if (A) { A.hint = true; renderMain(); } return;
    case 'gdreveal': case 'revealfill': { if (!t) return; reveal(t); A.shown = true; A.badMsg = null; return renderMain(); }
    case 'gdretry': { V.ans[t.id] = {}; return renderMain(); }
    case 'gdprojcopy': return copyText((S.proofs || {})[t.id] || '');
    case 'gdprojedit': { const d = projDraft(t); if (!S.drafts[t.id] && S.proofs && S.proofs[t.id]) { const parts = S.proofs[t.id].split(/^## .*$/m).slice(1).map(x => x.trim()); d.f = t.fields.map((_, i) => parts[i] || ''); d.c = t.check.map(() => true); S.drafts[t.id] = d; } A.editing = true; return renderMain(); }
    case 'gdprojsave': { const d = projDraft(t); const short = t.fields.map((f, i) => wordsOf(d.f[i]) < f.min ? i + 1 : 0).filter(Boolean); if (short.length) return toast('☝️ ' + tr('projShort', { n: short.join(', ') })); S.proofs = S.proofs || {}; S.proofs[t.id] = t.fields.map((f, i) => `## ${f.label.replace(/<[^>]+>/g, '')}\n${d.f[i].trim()}`).join('\n\n'); A.editing = false; save(); toast('✔ ' + tr('saved')); return renderMain(); }
    case 'wstab': WS.tab = a; return renderMain();
    case 'gddsave': gddSync(); S.sbRuns = (S.sbRuns || 0) + 1; checkBadges(); save(); toast('✔ ' + tr('saved')); return;
    case 'gdddl': gddSync(); save(); saveFile(`gdd-${slug((S.gdd && S.gdd.title) || 'kapi') || 'kapi'}.md`, gddText(), 'text/markdown').then(() => toast('✔ ' + tr('saved')), () => { }); return;
    case 'gddcopy': gddSync(); save(); return copyText(gddText());
    case 'gddclear': confirmBox(L2('Wyczyścić one-pager?', 'Clear the one-pager?'), () => { S.gdd = {}; save(); closeModal(); renderMain(); }); return;
    case 'jamroll': { const J = JAM[S.lang] || JAM.pl; WS.jam = [pick(J.theme), pick(J.genre), pick(J.rule)]; beep('lvl'); confetti(20); return renderMain(); }
    case 'gdsources': return sourcesModal();
    case 'runcur': if (V.view === 'lesson' && V.phase === 'tasks' && t) return gdCheck(); return go('sandbox');
  }
}, true);
document.addEventListener('change', e => { if (e.target.matches('[data-pc]')) { const t = curTask(); if (t) syncInputs(t, V.ans[t.id] || (V.ans[t.id] = {})); } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('blank')) { e.preventDefault(); gdCheck(); } }, true);
