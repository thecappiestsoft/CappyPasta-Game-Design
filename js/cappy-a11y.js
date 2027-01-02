/* cappy-a11y v1 – fragmenty ze wzorca WCAG dla aplikacji CappySoft (kopia lokalna), ten sam plik we wszystkich CappyPastach.
   Działa na gotowym DOM-ie po każdym renderowaniu, więc nie wymaga zmian w app.js. Ładowany jako ostatni. */

// cappy-a11y v1 – announce (dostosowane: gdy otwarte jest okno, komunikat trafia do środka, bo reszta strony jest wtedy wyłączona)
const A11Y_LIVE = {};
const TYTUL = document.title, NAZWA = TYTUL.split(' – ')[0]; // stały tytuł strony startowej i sama nazwa kursu
function announce(text, urgent = false) {
  const id = urgent ? 'a11y-alert' : 'a11y-polite';
  const el = A11Y_LIVE[id] = A11Y_LIVE[id] || document.getElementById(id);
  if (!el || !text) return;
  clearTimeout(el._t);
  el._t = setTimeout(() => {
    const host = document.querySelector('#ov .modal') || document.body;
    if (el.parentNode !== host) host.append(el);
    el.textContent = '';
    // krótka przerwa, żeby czytnik ogłosił ten sam tekst ponownie
    el._t = setTimeout(() => { el.textContent = text; }, 50);
  }, 0);
}

(function () {
'use strict';
const T = (pl, en) => (window.S && S.lang === 'en' ? en : pl), $$ = (q, r = document) => [...r.querySelectorAll(q)], VW = () => (typeof V !== 'undefined' ? V : {});
const set = (e, k, v) => { if (v === null || v === undefined || v === false && !k.startsWith('aria-')) { if (e.hasAttribute(k)) e.removeAttribute(k); } else if (e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
const clean = h => { const d = document.createElement('div'); d.innerHTML = String(h).replace(/<br\s*\/?>/g, '. '); d.querySelectorAll('svg, .cpy').forEach(x => x.remove()); return d.textContent.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim(); };
/* komunikaty z tej samej chwili (Kapi + wynik testów) idą razem, żeby jeden nie zagłuszył drugiego */
let buf = [], bufT = 0; const say = t => { t = clean(t); if (!t || buf.includes(t)) return; buf.push(t); clearTimeout(bufT); bufT = setTimeout(() => { const x = buf.join('. '); buf = []; announce(x); }, 90); };

/* ---------- mniej ruchu (2.2.2, 2.3.3) ---------- */
const CALM = 'cappy.calm'; let calm; try { calm = localStorage.getItem(CALM); } catch (e) { calm = null; } calm = calm === null ? matchMedia('(prefers-reduced-motion: reduce)').matches : calm === '1';
const setCalm = v => { calm = v; document.documentElement.classList.toggle('calm', v); }; setCalm(calm);
const wrap = (n, f) => { const o = window[n]; if (typeof o === 'function') window[n] = function () { return f.call(this, o, arguments); }; };
wrap('confetti', (o, a) => (calm ? window.fanfara && window.fanfara(a[0]) : o.apply(null, a))); /* bez ruchu zostaje sam dźwięk */
wrap('kapiSay', (o, a) => { say(a[0]); return o.apply(null, a); });
wrap('toast', (o, a) => { say(a[0]); return o.apply(null, a); });
wrap('scrollToTask', (o, a) => { if (!calm) return o.apply(null, a); const t = document.querySelector('.task'); if (t) t.scrollIntoView({ block: 'start' }); });

/* ---------- opisy i role ---------- */
let scT = 0; const scrolls = () => { $$('#app div, #app ul, #app pre, #app aside, #app section, #app nav, #ov div, #ov pre').forEach(e => { if (e.scrollWidth <= e.clientWidth + 1 && e.scrollHeight <= e.clientHeight + 1 && !e.dataset.a11yS || e.matches('.editor-scroll') || e.closest('button, [role=button]')) return; const c = getComputedStyle(e), sc = /auto|scroll/.test(c.overflowX) && e.scrollWidth > e.clientWidth + 1 || /auto|scroll/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 1; if (sc && !e.querySelector(FOC)) { if (!e.hasAttribute('tabindex')) { e.tabIndex = 0; e.dataset.a11yS = '1'; const uk = e.closest('.scene [aria-hidden=true]'); if (uk) uk.removeAttribute('aria-hidden'); if (!e.hasAttribute('aria-label')) { e.setAttribute('role', 'group'); e.setAttribute('aria-label', e.matches('.code-body, pre') ? T('Kod, przewijany', 'Code, scrollable') : T('Fragment przewijany', 'Scrollable area')); } } } else if (e.dataset.a11yS && !sc) { e.removeAttribute('tabindex'); delete e.dataset.a11yS; } }); mo.takeRecords(); };
let uid = 0; const FOC = 'a[href], button:not([disabled]), input:not([disabled]):not([type=hidden]), select:not([disabled]), textarea:not([disabled]), summary, iframe, [tabindex="0"]';
const label = (q, role, t) => $$(q).forEach(e => { if (role) set(e, 'role', role); set(e, 'aria-label', t); });
const words = e => e.textContent.replace(/[^\p{L}\p{N}+]/gu, '');
const note = (e, t) => { let n = e.querySelector(':scope > .a11y-n'); if (!t) { if (n) n.remove(); return; } if (!n) { n = document.createElement('span'); n.className = 'sr-only a11y-n'; e.append(n); } if (n.textContent !== t) n.textContent = t; };
function fix() {
  const v = VW(), app = document.getElementById('app'); if (!app) return;
  /* obszary strony */
  $$('.editor-scroll').forEach(m => { set(m, 'role', 'main'); set(m, 'id', 'main'); if (!m.hasAttribute('tabindex')) m.tabIndex = -1; });
  label('.tabs', 'navigation', T('Otwarte karty', 'Open tabs')); label('.vstool', 'region', T('Pasek narzędzi', 'Toolbar')); label('.statusbar', 'region', T('Pasek stanu', 'Status bar')); label('.kp-rail', 'region', T('Pokaż lub schowaj tematy', 'Show or hide the topics'));
  label('aside.project', null, T('Tematy kursu', 'Course topics')); label('.kapi-panel', null, 'Kapi'); label('.menubar', null, T('Menu główne', 'Main menu')); label('.workspace > nav.stripe', null, T('Okna narzędzi', 'Tool windows')); label('.settings nav', null, T('Ustawienia', 'Settings')); label('.toasts', 'region', T('Powiadomienia', 'Notifications'));
  $$('.kp-deco, .menubar:not(.kp-menu) > span, .xpbar, .pbar, .tb-proj:not(button), .run-h .ri').forEach(e => set(e, 'aria-hidden', 'true'));
  /* klikalne elementy, które nie są przyciskami */
  $$('[data-act], [data-play], [data-reset]').forEach(e => {
    if (/^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(e.tagName)) return;
    if (e.parentElement.closest('button')) { set(e, 'aria-hidden', 'true'); return; }
    if (e.dataset.act === '') { set(e, 'role', null); set(e, 'tabindex', null); return; }
    if (e.tagName === 'LI' && /^(UL|OL)$/.test(e.parentElement.tagName)) { set(e.parentElement, 'role', 'tree'); set(e.parentElement, 'aria-label', T('Pliki', 'Files')); [...e.parentElement.children].forEach(x => { if (!x.dataset.act && !x.hasAttribute('role')) x.setAttribute('role', 'presentation'); }); } set(e, 'role', e.tagName === 'LI' ? 'treeitem' : 'button'); if (!e.classList.contains('ln') && !e.hasAttribute('tabindex')) e.tabIndex = 0;
  });
  $$('.tree [data-act=fold]').forEach(e => set(e, 'aria-expanded', e.parentElement.classList.contains('open'))); $$('.tree [data-act=lesson]').forEach(e => set(e, 'aria-current', e.classList.contains('sel') ? 'page' : null)); $$('.tree [data-act=locked], .proj[data-act=locked]').forEach(e => note(e, T(' (zablokowane)', ' (locked)')));
  $$('.tprog [data-act=gotask]').forEach((e, i) => { set(e, 'aria-label', T('Zadanie ', 'Task ') + (i + 1) + (e.classList.contains('ok') ? T(', zrobione', ', done') : e.classList.contains('fail') ? T(', do poprawy', ', to correct') : '')); set(e, 'aria-current', e.classList.contains('cur') ? 'step' : null); });
  const ln = $$('.ln[data-act=bugline]'); if (ln.length && !ln.some(e => e.tabIndex === 0)) ln.forEach((e, i) => { e.tabIndex = i ? -1 : 0; });
  $$('.ln[data-ln]').forEach(e => { if (e.dataset.act) set(e, 'aria-label', T('Linia ', 'Line ') + (+e.dataset.ln + 1) + ': ' + (e.textContent.trim() || T('pusta', 'empty')) + (e.classList.contains('wrong') ? T(' – to nie ta linia', ' – not this line') : '')); else set(e, 'aria-label', null); });
  $$('.opt').forEach(e => note(e, e.classList.contains('right') ? T(' – poprawna odpowiedź', ' – correct answer') : e.classList.contains('wrong') ? T(' – błędna odpowiedź', ' – wrong answer') : ''));
  /* stan przycisków */
  $$('.choice, .ccard2, .seg button, .lesson-nav button, .ftab, .settings nav button, .pv-ws button').forEach(e => set(e, 'aria-pressed', e.classList.contains('on')));
  $$('.tab, .kp-nav, .tb-btn[data-act=go]').forEach(e => set(e, 'aria-current', e.classList.contains('on') ? 'page' : null));
  $$('.tab .x[data-act=closetab]').forEach(e => { const b = e.closest('.tab'); set(b, 'aria-keyshortcuts', 'Delete'); set(b, 'title', T('Delete zamyka kartę', 'Delete closes the tab')); });
  $$('button, [role=button]').forEach(e => { if (e.matches('.ln, .tprog *') || words(e)) { if (e.dataset.a11yL && words(e)) { e.removeAttribute('aria-label'); delete e.dataset.a11yL; } return; } const x = e.textContent.trim(), n = e.title || (x === '✕' ? T('Zamknij', 'Close') : e.dataset.key ? T('Wstaw ', 'Insert ') + (e.dataset.key === '⇥' ? T('wcięcie', 'indent') : e.dataset.key) : ''); if (n && (!e.hasAttribute('aria-label') || e.dataset.a11yL)) { set(e, 'aria-label', n); e.dataset.a11yL = '1'; } });
  $$('.stars[title], .cpy-grad').forEach(e => { set(e, 'role', 'img'); const n = e.querySelectorAll('.star.full').length; set(e, 'aria-label', e.title || e.getAttribute('aria-label') || T('Gwiazdki: ', 'Stars: ') + n + '/3'); });
  /* pola */
  $$('label.lbl:not([for])').forEach(l => { let n = l.nextElementSibling; if (n && !n.matches('input, textarea, select')) n = n.querySelector('input, textarea, select'); if (n) { if (!n.id) n.id = 'a11y-f' + (++uid); l.htmlFor = n.id; } });
  $$('.blank').forEach((e, i) => { set(e, 'aria-label', T('Luka ', 'Gap ') + (i + 1)); set(e, 'aria-invalid', e.classList.contains('badb') ? 'true' : null); });
  $$('.switch').forEach(s => { const i = s.querySelector('input'), t = s.querySelector('span'); if (i && t) set(i, 'aria-label', t.textContent.trim()); });
  $$('textarea.ed').forEach(e => { const f = e.closest('.code') && e.closest('.code').querySelector('.code-head > span:not(.fi):not(.chip):not(.sp)'); set(e, 'aria-label', T('Edytor kodu', 'Code editor') + (f ? ': ' + f.textContent.trim() : '')); const w = e.closest('.ed-wrap') || e; let h = document.getElementById('a11y-ed'); if (!h) { h = document.createElement('p'); h.id = 'a11y-ed'; h.className = 'muted a11y-ed'; w.after(h); } const t = T('Tab wstawia wcięcie. Wyjście z edytora klawiaturą: Esc, potem Tab.', 'Tab inserts an indent. To leave the editor with the keyboard press Esc, then Tab.'); if (h.textContent !== t) h.textContent = t; set(e, 'aria-describedby', 'a11y-ed'); });
  $$('input:not([type=hidden]):not([type=file]), textarea, select').forEach(e => { if (e.hasAttribute('aria-label') || e.hasAttribute('aria-labelledby') || (e.labels && e.labels.length)) return; const p = e.placeholder || e.title || (e.previousElementSibling && e.previousElementSibling.textContent.trim().slice(0, 80)) || (e.parentElement && e.parentElement.textContent.trim().slice(0, 80)) || e.id; if (p) e.setAttribute('aria-label', p); });
  /* „Mniej ruchu” w Ustawieniach */
  $$('.settings .switch input[data-set=sound]').forEach(i => { const s = i.closest('.switch'); if (document.getElementById('a11y-calm')) return; const d = document.createElement('div'); d.className = 'switch'; const t = document.createElement('span'), c = document.createElement('input'); t.textContent = T('Mniej ruchu (bez animacji)', 'Less motion (no animations)'); c.type = 'checkbox'; c.id = 'a11y-calm'; c.checked = calm; c.setAttribute('aria-label', t.textContent); c.onchange = e => { e.stopPropagation(); setCalm(c.checked); try { localStorage.setItem(CALM, calm ? '1' : '0'); } catch (x) { /* tryb prywatny */ } }; d.append(t, c); s.after(d); });
  /* przewijane fragmenty bez przycisków w środku: dostępne z klawiatury */
  clearTimeout(scT); scT = setTimeout(scrolls, 120);
  /* nagłówki bez przeskoków */
  for (const r of [document.querySelector('.editor-scroll'), document.querySelector('#ov .modal')]) { if (!r) continue; let last = r.matches('.modal') ? 1 : 0; $$('.mh', r).forEach(e => { set(e, 'role', 'heading'); set(e, 'aria-level', 2); }); $$('h1, h2, h3, h4, h5, .mh', r).forEach((e, i) => { const own = e.matches('.mh') ? 2 : +e.tagName[1]; let l = own; if (own === 1 && last) l = 2; else if (own > last + 1) l = last + 1; last = l; if (!e.matches('.mh')) set(e, 'aria-level', l === own ? null : l); }); if (r.matches('.editor-scroll')) { let h = r.querySelector(':scope > .a11y-h1'); if (!r.querySelector('h1:not(.a11y-h1)')) { if (!h) { h = document.createElement('h1'); h.className = 'sr-only a11y-h1'; r.prepend(h); } const t = (document.querySelector('.tab.on') || r).textContent.replace('✕', '').trim().slice(0, 80); if (h.textContent !== t) h.textContent = t; } else if (h) h.remove(); } }
  const sk = document.querySelector('.skip-link'); if (sk) { const t = T('Przejdź do treści', 'Skip to content'); if (sk.textContent !== t) sk.textContent = t; }
}

/* ---------- fokus: po przerysowaniu wraca na ten sam przycisk, po zmianie ekranu idzie na treść ---------- */
const main = () => document.querySelector('.editor-scroll');
const keyOf = e => { if (e.id) return '#' + CSS.escape(e.id); for (const k of ['blank', 'key', 'k', 'set']) if (e.dataset[k] !== undefined) return '[data-' + k + '="' + CSS.escape(e.dataset[k]) + '"]'; if (e.dataset.act) return '[data-act="' + e.dataset.act + '"]' + (e.dataset.a !== undefined ? '[data-a="' + CSS.escape(e.dataset.a) + '"]' : ''); return ''; };
let last = null, screen_ = '', modalEl = null, opener = null, kbd = false, sig = '', sigTi = '', bad = 0;
addEventListener('keydown', () => { kbd = true; }, true); addEventListener('pointerdown', () => { kbd = false; }, true);
const mem = e => { if (!(e instanceof Element) || e === document.body) return; const k = keyOf(e), z = k ? $$(k) : []; last = { el: e, key: k, n: z.indexOf(e), s: 'selectionStart' in e ? [e.selectionStart, e.selectionEnd] : null }; };
document.addEventListener('focusin', e => mem(e.target)); for (const n of ['keyup', 'input', 'select']) document.addEventListener(n, e => { if (last && e.target === last.el) mem(e.target); });
const lost = () => document.activeElement === document.body || !document.activeElement;
function refocus() {
  const ov = document.querySelector('#ov .modal'), ide = document.getElementById('ide'); if (ide) ide.inert = !!ov;
  if (ov && ov !== modalEl) { if (!modalEl) opener = last; modalEl = ov; const t = ov.querySelector('.mh, h2, h1, p'); set(ov, 'role', 'dialog'); set(ov, 'aria-modal', 'true'); set(ov, 'aria-label', t ? clean(t.innerHTML).replace(/✕/g, '').trim() : 'CappyPasta'); ov.tabIndex = -1; const e = last && last.key && kbd && $$(last.key, ov)[0]; (e || ov).focus({ preventScroll: true }); return; }
  if (!ov && modalEl) { modalEl = null; last = opener; opener = null; if (lost()) { const e = last && last.key && $$(last.key).find(x => x.getClientRects().length) || main(); if (e) e.focus({ preventScroll: true }); } }
  const v = VW(), sc = [v.view, v.view === 'lesson' ? [v.ci, v.li, v.phase] : '', window.S && S.onboarded, window.S && S.course].join('|');
  if (sc !== screen_) { const first = !screen_; screen_ = sc; const h = main() && [...main().querySelectorAll('h1')][0]; const app = (document.querySelector('.tb-name') || {}).textContent || NAZWA; document.title = h && v.view !== 'welcome' ? clean(h.innerHTML) + ' – ' + app : document.documentElement.lang === 'en' ? app : TYTUL; if (!first && !ov) { if (h) say(h.innerHTML); if (lost() || last && !last.el.isConnected) { const m = main(); if (m) m.focus({ preventScroll: true }); } } return; }
  if (!ov && kbd && last && !last.el.isConnected && lost()) { const z = last.key ? $$(last.key) : [], e = z[Math.max(0, last.n)] || z[0]; let to = e && !e.disabled && e.getClientRects().length ? e : document.querySelector('.fb [data-act=nexttask], .task [data-act=nexttask]'); if (!to) { to = document.querySelector('.task') || main(); if (to && !to.hasAttribute('tabindex')) to.tabIndex = -1; } if (to) { const s = last.s; to.focus({ preventScroll: true }); if (s && to === e && to.setSelectionRange) try { to.setSelectionRange(...s); } catch (x) { /* pole bez zaznaczenia */ } } }
}
/* wynik uruchomienia i sprawdzania */
function results() { const v = VW(), ti = [screen_, v.ti].join(), t = $$('.task .tests, .task .tw-sum, .doc > .tw .tw-sum, .task .pybox').map(e => clean(e.innerHTML)).join('. '); const b = $$('.opt.wrong, .ln.wrong, .blank.badb').length; if (ti !== sigTi) { sigTi = ti; sig = t; bad = b; return; } if (b > bad) { say(T('Błędna odpowiedź', 'Wrong answer')); buf.unshift(buf.pop()); } bad = b; if (t !== sig) { sig = t; if (t) say(t.slice(0, 400)); } }

let q = 0; const run = () => { q = 0; try { fix(); refocus(); results(); } catch (e) { console.warn('cappy-a11y', e); } mo.takeRecords(); };
const mo = new MutationObserver(l => { if (q || l.every(m => { const e = m.target.nodeType === 1 ? m.target : m.target.parentElement; return e && e.closest('#a11y-polite, #a11y-alert, .statusbar .it, #ttimer, #tclipchip, [data-cnt]'); })) return; q = 1; queueMicrotask(run); });
const go_ = () => { mo.observe(document.body, { childList: true, subtree: true }); run(); };
if (document.readyState !== 'loading') go_(); else document.addEventListener('DOMContentLoaded', go_);

/* ---------- klawiatura ---------- */
let esc_ = false;
addEventListener('keydown', e => {
  const t = e.target; if (!(t instanceof Element)) return;
  /* 2.1.2: z edytora wychodzi się Esc, potem Tab */
  if (t.tagName === 'TEXTAREA') { if (e.key === 'Escape') { esc_ = true; return; } if (e.key === 'Tab' && esc_) { esc_ = false; e.stopImmediatePropagation(); return; } if (e.key !== 'Shift') esc_ = false; }
  const ov = document.querySelector('#ov .modal');
  if (ov && e.key === 'Tab') { const f = $$(FOC, ov).filter(x => x.getClientRects().length); if (!f.length) { e.preventDefault(); return; } const a = f[0], b = f[f.length - 1]; if (e.shiftKey && (t === a || t === ov)) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && t === b) { e.preventDefault(); a.focus(); } return; }
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if ((e.key === 'Enter' || e.key === ' ') && t.matches('[role=button], [role=treeitem]')) { e.preventDefault(); t.click(); return; }
  if (t.matches('.ln[data-act=bugline]') && /^(ArrowUp|ArrowDown|Home|End)$/.test(e.key)) { e.preventDefault(); const l = $$('.ln[data-act=bugline]'), i = l.indexOf(t), n = l[e.key === 'Home' ? 0 : e.key === 'End' ? l.length - 1 : Math.min(l.length - 1, Math.max(0, i + (e.key === 'ArrowDown' ? 1 : -1)))]; t.tabIndex = -1; n.tabIndex = 0; n.focus(); return; }
  if (e.key === 'Delete' && t.matches('.tab')) { const x = t.querySelector('.x'); if (x) { e.preventDefault(); x.click(); } }
}, true);
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.skip-link')) { e.preventDefault(); const m = main(); if (m) m.focus(); } }, true);
})();
