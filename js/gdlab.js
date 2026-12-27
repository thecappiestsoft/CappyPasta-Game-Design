/* ===== CappyLab: interaktywne dema w lekcjach CappyPasta - Game Design =====
   W treści: DEMO('nazwa') → <div class="gdemo" data-demo="nazwa">. Każde demo to LAB.nazwa = { ico, name, mount(el, o) }.
   Dema same kończą animacje, gdy znikną z ekranu (canvas.isConnected). */
window.LAB = {
  mountAll(root) {
    root.querySelectorAll('.gdemo:not([data-on])').forEach(el => {
      const d = LAB[el.dataset.demo]; el.dataset.on = 1; if (!d || !d.mount) return;
      let o = {}; try { o = JSON.parse(el.dataset.o || '{}'); } catch (e) { o = {}; }
      el.innerHTML = `<div class="gd-h"><span>${d.ico} ${LAB.t(d.name)}</span><span class="gd-tag">🧪 CappyLab</span></div><div class="gd-b"></div>`;
      const body = el.querySelector('.gd-b');
      try { d.mount(body, o); } catch (e) { body.textContent = 'Demo error: ' + e.message; console.error(e); }
      el.addEventListener('input', () => LAB.used(el.dataset.demo), { once: true });
      el.addEventListener('click', e => { if (e.target.closest('button,canvas,input,select')) LAB.used(el.dataset.demo); });
    });
  },
  list() { return Object.keys(LAB).filter(k => LAB[k] && LAB[k].mount).map(id => ({ id, ico: LAB[id].ico, name: LAB[id].name })); },
  used(id) { try { S.labs = S.labs || {}; if (!S.labs[id]) { S.labs[id] = 1; checkBadges(); save(); } } catch (e) { } },
  pl() { return typeof S === 'undefined' || S.lang !== 'en'; },
  t(x) { return x && typeof x === 'object' ? (LAB.pl() ? x.pl : x.en) : x; },
  L(pl, en) { return LAB.pl() ? pl : en; },
  col(v, d) { const s = getComputedStyle(document.body).getPropertyValue(v).trim(); return s || d; },
  canvas(el, w, h) {
    const c = document.createElement('canvas'); c.className = 'gd-cv'; c.setAttribute('role', 'img'); const D = LAB[el.closest('[data-demo]') ? el.closest('[data-demo]').dataset.demo : '']; c.setAttribute('aria-label', D && D.name ? LAB.t(D.name) : LAB.L('Rysunek', 'Drawing')); c.style.aspectRatio = w + '/' + h; el.appendChild(c);
    const dpr = Math.min(2, window.devicePixelRatio || 1); c.width = w * dpr; c.height = h * dpr; const g = c.getContext('2d'); g.scale(dpr, dpr); g.W = w; g.H = h; c.g = g; return c;
  },
  // opis rysunku dla czytnika ekranu i komunikat na głos
  opis(c, t) { if (c.getAttribute('aria-label') !== t) c.setAttribute('aria-label', t); },
  powiedz(t) { const e = document.getElementById('a11y-polite'); if (e) e.textContent = t; },
  // rysunek obsługiwany z klawiatury: on(klawisz) zwraca true, gdy klawisz coś zrobił
  klaw(c, on, rola) { c.tabIndex = 0; c.setAttribute('role', rola || 'application'); c.addEventListener('keydown', e => { if (e.ctrlKey || e.altKey || e.metaKey) return; if (on(e.key === 'Enter' ? ' ' : e.key, e)) { e.preventDefault(); e.stopPropagation(); } }); c.addEventListener('focus', () => on('')); c.addEventListener('blur', () => on('')); },
  // suwak: zwraca obiekt { el, get v }
  slider(el, label, min, max, step, val, fmt, on) {
    const w = document.createElement('label'); w.className = 'gd-sl';
    w.innerHTML = `<span class="gd-sll">${label}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}"><b class="gd-slv"></b>`;
    el.appendChild(w); const inp = w.querySelector('input'), out = w.querySelector('b');
    const f = () => { out.textContent = fmt ? fmt(+inp.value) : inp.value; on && on(+inp.value); };
    inp.addEventListener('input', f); out.textContent = fmt ? fmt(+inp.value) : inp.value;
    return { el: w, get v() { return +inp.value; }, set v(x) { inp.value = x; f(); } };
  },
  btns(el, list) { const r = document.createElement('div'); r.className = 'gd-row'; list.forEach(([lab, fn, cls]) => { const b = document.createElement('button'); b.className = 'btn sm ' + (cls || ''); b.innerHTML = lab; b.addEventListener('click', () => fn(b)); r.appendChild(b); }); el.appendChild(r); return r; },
  toggles(el, list, st) { const r = document.createElement('div'); r.className = 'gd-row'; list.forEach(([k, lab]) => { const l = document.createElement('label'); l.className = 'gd-tg'; l.innerHTML = `<input type="checkbox" ${st[k] ? 'checked' : ''}> ${lab}`; l.querySelector('input').addEventListener('change', e => { st[k] = e.target.checked; }); r.appendChild(l); }); el.appendChild(r); return r; },
  out(el, cls) { const d = document.createElement('div'); d.className = 'gd-out ' + (cls || ''); el.appendChild(d); return d; },
  loop(c, fn) { let last = performance.now(); const f = now => { if (!c.isConnected) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; fn(dt, now / 1000); requestAnimationFrame(f); }; requestAnimationFrame(f); },
  audio() { if (!LAB._ac) { try { LAB._ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { LAB._ac = null; } } return LAB._ac; },
  tone(f0, f1, dur, type, vol) { const ac = LAB.audio(); if (!ac || (typeof S !== 'undefined' && S.sound === false)) return; const o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f0, ac.currentTime); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), ac.currentTime + dur); g.gain.setValueAtTime(vol || 0.12, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur); o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + dur + 0.02); },
  capy(g, x, y, s, flip) { g.save(); g.translate(x, y); g.scale(flip ? -s : s, s); g.fillStyle = '#8d6e63'; g.beginPath(); g.ellipse(0, 0, 16, 11, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#a1887f'; g.beginPath(); g.arc(12, -6, 7, 0, Math.PI * 2); g.fill(); g.fillStyle = '#1f2937'; g.beginPath(); g.arc(14, -8, 1.4, 0, Math.PI * 2); g.fill(); g.fillStyle = '#5d4037'; g.fillRect(-10, 8, 4, 5); g.fillRect(6, 8, 4, 5); g.restore(); },
};

/* 🎲 Losowość: rozkład wyników kości */
LAB.dice = { ico: '🎲', name: { pl: 'Rzuty kośćmi – rozkład wyników', en: 'Dice rolls – distribution' }, mount(el) {
  const st = { n: 1, counts: {}, total: 0, last: [] };
  const top = LAB.out(el, 'gd-big');
  const c = LAB.canvas(el, 640, 240); const g = c.g;
  const reset = () => { st.counts = {}; st.total = 0; st.last = []; draw(); };
  const roll = k => { for (let i = 0; i < k; i++) { let s = 0; const r = []; for (let j = 0; j < st.n; j++) { const d = 1 + Math.floor(Math.random() * 6); s += d; r.push(d); } st.counts[s] = (st.counts[s] || 0) + 1; st.total++; st.last = r; } LAB.tone(600, 900, .05, 'triangle', .06); draw(); };
  const sel = LAB.btns(el, [['1k6', () => { st.n = 1; reset(); }], ['2k6', () => { st.n = 2; reset(); }], ['3k6', () => { st.n = 3; reset(); }], ['🎲 ×1', () => roll(1), 'pri'], ['×100', () => roll(100)], ['×1000', () => roll(1000)]]);
  const info = LAB.out(el);
  function draw() {
    const W = g.W, H = g.H; g.clearRect(0, 0, W, H); const lo = st.n, hi = st.n * 6, nb = hi - lo + 1, bw = (W - 40) / nb;
    const max = Math.max(1, ...Object.values(st.counts));
    g.strokeStyle = LAB.col('--line', '#ccc'); g.beginPath(); g.moveTo(20, H - 26); g.lineTo(W - 20, H - 26); g.stroke();
    for (let s = lo; s <= hi; s++) { const v = st.counts[s] || 0; const h = (H - 50) * v / max; const x = 20 + (s - lo) * bw; g.fillStyle = '#7c4dff'; g.fillRect(x + 2, H - 26 - h, bw - 4, h); g.fillStyle = LAB.col('--muted', '#888'); g.font = '11px Inter, sans-serif'; g.textAlign = 'center'; g.fillText(s, x + bw / 2, H - 10); if (st.total) { g.fillStyle = LAB.col('--text', '#222'); g.fillText(Math.round(v / st.total * 100) + '%', x + bw / 2, H - 30 - h); } }
    LAB.opis(c, LAB.L('Wykres słupkowy: ile razy wypadła każda suma. ', 'Bar chart: how many times each sum came up. ') + Array.from({ length: nb }, (_, i) => `${lo + i}: ${st.counts[lo + i] || 0}`).join('; ') + '.');
    top.innerHTML = st.last.length ? st.last.map(d => '⚀⚁⚂⚃⚄⚅'[d - 1]).join(' ') + ` = <b>${st.last.reduce((a, b) => a + b, 0)}</b>` : LAB.L('Rzuć kośćmi!', 'Roll the dice!');
    const mean = st.total ? Object.entries(st.counts).reduce((a, [k, v]) => a + k * v, 0) / st.total : 0;
    info.innerHTML = `${LAB.L('Rzutów', 'Rolls')}: <b>${st.total}</b> · ${LAB.L('średnia', 'mean')}: <b>${mean.toFixed(2)}</b> · ${st.n === 1 ? LAB.L('1k6: każdy wynik równie prawdopodobny (rozkład płaski).', '1d6: every result equally likely (flat).') : LAB.L(`${st.n}k6: wyniki środkowe są najczęstsze (krzywa dzwonowa) – łatwiej przewidzieć wynik.`, `${st.n}d6: middle results are most common (bell curve) – more predictable.`)}`;
  }
  draw();
} };

/* ✨ Game feel: ten sam klik z „sokiem” i bez */
LAB.juice = { ico: '✨', name: { pl: 'Game feel – dodaj „soku” (juice)', en: 'Game feel – add juice' }, mount(el) {
  const st = { shake: true, part: true, sound: true, squash: true, pop: true, stop: false };
  const c = LAB.canvas(el, 640, 260); const g = c.g;
  LAB.toggles(el, [['shake', LAB.L('drżenie ekranu', 'screen shake')], ['part', LAB.L('cząsteczki', 'particles')], ['sound', LAB.L('dźwięk', 'sound')], ['squash', LAB.L('rozciąganie i zgniatanie', 'squash & stretch')], ['pop', LAB.L('wyskakujące punkty', 'score pop-ups')], ['stop', LAB.L('hit-stop (zamrożenie)', 'hit-stop (freeze)')]], st);
  LAB.btns(el, [[LAB.L('Wszystko wył.', 'All off'), () => { Object.keys(st).forEach(k => st[k] = false); el.querySelectorAll('.gd-tg input').forEach(i => i.checked = false); }], [LAB.L('Wszystko wł.', 'All on'), () => { Object.keys(st).forEach(k => st[k] = true); el.querySelectorAll('.gd-tg input').forEach(i => i.checked = true); }]]);
  const info = LAB.out(el); info.innerHTML = LAB.L('Klikaj w pomarańcze. Wyłącz efekty i porównaj – mechanika jest ta sama, ale odczucia zupełnie inne!', 'Click the oranges. Turn the effects off and compare – same mechanic, totally different feel!');
  let tx = 320, ty = 130, vx = 120, vy = 90, sh = 0, sq = 0, freeze = 0, score = 0; const parts = [], pops = [];
  c.addEventListener('pointerdown', e => {
    const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * g.W, y = (e.clientY - r.top) / r.height * g.H;
    if (Math.hypot(x - tx, y - ty) < 30) { score += 10; if (st.shake) sh = 10; if (st.squash) sq = 1; if (st.stop) freeze = .08; if (st.sound) LAB.tone(520, 1040, .12, 'square', .08); if (st.part) for (let i = 0; i < 22; i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 200; parts.push({ x: tx, y: ty, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: .6 }); } if (st.pop) pops.push({ x: tx, y: ty, l: 1 }); vx *= -1.05; vy *= 1.05; }
    else if (st.sound) LAB.tone(200, 120, .08, 'sine', .05);
  });
  LAB.opis(c, LAB.L('Pomarańcza lata po planszy. Spacja trafia w nią, a włączone efekty pokazują się i grają.', 'An orange flies around the board. Space hits it, and the enabled effects play.'));
  LAB.klaw(c, k => { if (k !== ' ') return false; const r = c.getBoundingClientRect(); c.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + tx / g.W * r.width, clientY: r.top + ty / g.H * r.height })); LAB.powiedz(LAB.L('Punkty: ', 'Score: ') + score); return true; }, 'button');
  LAB.loop(c, dt => {
    if (freeze > 0) { freeze -= dt; return; }
    tx += vx * dt; ty += vy * dt; if (tx < 30 || tx > g.W - 30) vx *= -1; if (ty < 30 || ty > g.H - 30) vy *= -1; tx = Math.max(30, Math.min(g.W - 30, tx)); ty = Math.max(30, Math.min(g.H - 30, ty));
    sh *= .85; sq *= .85;
    g.save(); g.clearRect(0, 0, g.W, g.H); if (sh > .3) g.translate((Math.random() - .5) * sh, (Math.random() - .5) * sh);
    g.fillStyle = LAB.col('--editor', '#f5f5f5'); g.fillRect(-20, -20, g.W + 40, g.H + 40);
    parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; p.l -= dt; g.globalAlpha = Math.max(0, p.l / .6); g.fillStyle = '#ffa000'; g.fillRect(p.x - 3, p.y - 3, 6, 6); }); g.globalAlpha = 1;
    for (let i = parts.length - 1; i >= 0; i--) if (parts[i].l <= 0) parts.splice(i, 1);
    const sx = 1 + sq * .45, sy = 1 - sq * .35;
    g.save(); g.translate(tx, ty); g.scale(sx, sy); g.fillStyle = '#fb8c00'; g.beginPath(); g.arc(0, 0, 24, 0, 6.28); g.fill(); g.fillStyle = '#43a047'; g.beginPath(); g.ellipse(4, -24, 8, 4, -.5, 0, 6.28); g.fill(); g.restore();
    pops.forEach(p => { p.y -= 50 * dt; p.l -= dt; g.globalAlpha = Math.max(0, p.l); g.fillStyle = '#7c4dff'; g.font = '800 20px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('+10', p.x, p.y - 30); }); g.globalAlpha = 1;
    for (let i = pops.length - 1; i >= 0; i--) if (pops[i].l <= 0) pops.splice(i, 1);
    g.fillStyle = LAB.col('--text', '#222'); g.font = '700 16px Inter, sans-serif'; g.textAlign = 'left'; g.fillText('🍊 ' + score, 14, 26);
    g.restore();
  });
} };

/* ⚔️ Balans: pojedynek dwóch jednostek (TTK) */
LAB.duel = { ico: '⚔️', name: { pl: 'Pojedynek – czas do pokonania (TTK)', en: 'Duel – time to kill (TTK)' }, mount(el, o) {
  const box = document.createElement('div'); box.className = 'gd-2col'; el.appendChild(box);
  const mk = (title, d) => { const col = document.createElement('div'); col.className = 'gd-col'; col.innerHTML = `<h4>${title}</h4>`; box.appendChild(col); return { hp: LAB.slider(col, 'HP', 10, 500, 10, d[0], null, upd), dmg: LAB.slider(col, LAB.L('Obrażenia', 'Damage'), 1, 100, 1, d[1], null, upd), spd: LAB.slider(col, LAB.L('Ataki / s', 'Attacks / s'), .2, 4, .1, d[2], v => v.toFixed(1), upd), arm: LAB.slider(col, LAB.L('Pancerz (−obrażeń)', 'Armour (−damage)'), 0, 30, 1, d[3], null, upd) }; };
  let A, B; const out = LAB.out(el, 'gd-res');
  function stat(x, y) { const per = Math.max(1, y.dmg.v - x.arm.v); const hits = Math.ceil(x.hp.v / per); return { per, hits, ttk: (hits - 1) / y.spd.v, dps: per * y.spd.v }; }
  function upd() { if (!A || !B) return; const a = stat(B, A), b = stat(A, B); // a: A atakuje B
    const win = a.ttk < b.ttk ? 'A' : a.ttk > b.ttk ? 'B' : '=';
    out.innerHTML = `<div class="gd-kpis"><div><small>A → B</small><b>${a.hits}</b> ${LAB.L('ciosów', 'hits')} · <b>${a.ttk.toFixed(1)} s</b> · DPS ${a.dps.toFixed(1)}</div><div><small>B → A</small><b>${b.hits}</b> ${LAB.L('ciosów', 'hits')} · <b>${b.ttk.toFixed(1)} s</b> · DPS ${b.dps.toFixed(1)}</div></div><p>${win === '=' ? '🤝 ' + LAB.L('Remis – idealny balans lustrzany.', 'A draw – perfect mirror balance.') : '🏆 ' + LAB.L(`Wygrywa ${win}`, `${win} wins`) + (Math.abs(a.ttk - b.ttk) / Math.max(a.ttk, b.ttk, .01) < .15 ? LAB.L(' – ale niewielka przewaga: walka będzie emocjonująca.', ' – but by a small margin: an exciting fight.') : LAB.L(' – duża przewaga: rozważ zmianę statystyk.', ' – a big margin: consider tweaking the stats.'))}</p>`; }
  A = mk('🛡️ A – ' + LAB.L('Rycerz', 'Knight'), [200, 20, 1, 8]); B = mk('🗡️ B – ' + LAB.L('Łotrzyk', 'Rogue'), [120, 14, 2.2, 2]); upd();
} };

/* 📈 Progresja: krzywa doświadczenia */
LAB.curve = { ico: '📈', name: { pl: 'Krzywa doświadczenia (XP)', en: 'Experience curve (XP)' }, mount(el) {
  const st = { kind: 'pow' };
  LAB.btns(el, [[LAB.L('liniowa', 'linear'), () => { st.kind = 'lin'; draw(); }], [LAB.L('potęgowa', 'power'), () => { st.kind = 'pow'; draw(); }], [LAB.L('wykładnicza', 'exponential'), () => { st.kind = 'exp'; draw(); }]]);
  const base = LAB.slider(el, LAB.L('XP na 2. poziom', 'XP for level 2'), 10, 500, 10, 100, null, () => draw());
  const gr = LAB.slider(el, LAB.L('Wzrost', 'Growth'), 1.05, 2.5, .05, 1.5, v => v.toFixed(2), () => draw());
  const c = LAB.canvas(el, 640, 230); const g = c.g; const out = LAB.out(el);
  const need = lv => st.kind === 'lin' ? base.v * (lv - 1) : st.kind === 'pow' ? Math.round(base.v * Math.pow(lv - 1, gr.v)) : Math.round(base.v * (Math.pow(gr.v, lv - 1) - 1) / (gr.v - 1));
  function draw() {
    const N = 20, pts = []; for (let lv = 1; lv <= N; lv++) pts.push(need(lv)); const max = pts[N - 1] || 1;
    g.clearRect(0, 0, g.W, g.H); g.strokeStyle = LAB.col('--line', '#ccc'); g.beginPath(); g.moveTo(40, 10); g.lineTo(40, g.H - 24); g.lineTo(g.W - 10, g.H - 24); g.stroke();
    g.strokeStyle = '#7c4dff'; g.lineWidth = 3; g.beginPath(); pts.forEach((v, i) => { const x = 40 + i * (g.W - 60) / (N - 1), y = g.H - 24 - (g.H - 40) * v / max; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.lineWidth = 1;
    g.fillStyle = LAB.col('--muted', '#888'); g.font = '11px Inter, sans-serif'; g.textAlign = 'center'; [1, 5, 10, 15, 20].forEach(lv => g.fillText('Lv ' + lv, 40 + (lv - 1) * (g.W - 60) / (N - 1), g.H - 8));
    LAB.opis(c, LAB.L('Wykres łącznego doświadczenia. ', 'Chart of total experience. ') + [1, 5, 10, 15, 20].map(l => `${LAB.L('poziom', 'level')} ${l}: ${need(l)} XP`).join('; ') + '.');
    out.innerHTML = `${LAB.L('Łącznie XP na poziom', 'Total XP for level')} 5: <b>${need(5)}</b> · 10: <b>${need(10)}</b> · 20: <b>${need(20).toLocaleString()}</b><br><small>${st.kind === 'lin' ? LAB.L('Liniowa: każdy poziom kosztuje tyle samo – szybko robi się nudno, bo nagrody rosną szybciej niż wysiłek.', 'Linear: every level costs the same – it gets boring as rewards outgrow the effort.') : st.kind === 'pow' ? LAB.L('Potęgowa: koszt rośnie umiarkowanie – najczęstszy wybór w RPG.', 'Power: costs grow moderately – the most common RPG choice.') : LAB.L('Wykładnicza: koszt eksploduje – dobra dla gier idle i bardzo długiej rozgrywki.', 'Exponential: costs explode – fits idle games and very long play.')}</small>`;
  }
  draw();
} };

/* 💰 Ekonomia: źródła i ujścia waluty */
LAB.economy = { ico: '💰', name: { pl: 'Ekonomia – źródła i ujścia (faucets & sinks)', en: 'Economy – faucets & sinks' }, mount(el) {
  const inc = LAB.slider(el, LAB.L('Zarobek z misji / dzień', 'Quest income / day'), 0, 500, 10, 200, v => v + ' 🪙', () => draw());
  const drop = LAB.slider(el, LAB.L('Łup z potworów / dzień', 'Monster loot / day'), 0, 500, 10, 100, v => v + ' 🪙', () => draw());
  const sink = LAB.slider(el, LAB.L('Naprawy i opłaty / dzień', 'Repairs & fees / day'), 0, 600, 10, 150, v => v + ' 🪙', () => draw());
  const shop = LAB.slider(el, LAB.L('Zakupy w sklepie (% majątku)', 'Shop spending (% of wealth)'), 0, 50, 1, 10, v => v + '%', () => draw());
  const c = LAB.canvas(el, 640, 220); const g = c.g; const out = LAB.out(el);
  function draw() {
    let gold = 100; const pts = [gold]; for (let d = 1; d <= 60; d++) { gold += inc.v + drop.v - sink.v; gold -= gold * shop.v / 100; gold = Math.max(0, gold); pts.push(gold); }
    const max = Math.max(100, ...pts); g.clearRect(0, 0, g.W, g.H); g.strokeStyle = LAB.col('--line', '#ccc'); g.beginPath(); g.moveTo(40, 10); g.lineTo(40, g.H - 22); g.lineTo(g.W - 10, g.H - 22); g.stroke();
    g.strokeStyle = '#ffb300'; g.lineWidth = 3; g.beginPath(); pts.forEach((v, i) => { const x = 40 + i * (g.W - 50) / 60, y = g.H - 22 - (g.H - 34) * v / max; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.lineWidth = 1;
    g.fillStyle = LAB.col('--muted', '#888'); g.font = '11px Inter, sans-serif'; g.fillText(LAB.L('dzień', 'day') + ' 60', g.W - 60, g.H - 6); g.fillText(Math.round(max) + ' 🪙', 2, 18);
    LAB.opis(c, LAB.L('Wykres majątku gracza przez 60 dni. ', 'Chart of the player’s wealth over 60 days. ') + [0, 15, 30, 45, 60].map(d => `${LAB.L('dzień', 'day')} ${d}: ${Math.round(pts[d])}`).join('; ') + '.');
    const net = inc.v + drop.v - sink.v; const end = pts[60];
    out.innerHTML = `${LAB.L('Bilans dzienny przed zakupami', 'Daily balance before shopping')}: <b>${net >= 0 ? '+' : ''}${net}</b> · ${LAB.L('po 60 dniach', 'after 60 days')}: <b>${Math.round(end)}</b> 🪙<br><small>${end <= 0 ? LAB.L('😟 Gracze bankrutują – za dużo ujść.', '😟 Players go broke – too many sinks.') : shop.v === 0 && net > 0 ? LAB.L('📈 Waluta rośnie bez końca – inflacja: nagrody tracą wartość.', '📈 Currency grows forever – inflation: rewards lose value.') : LAB.L('⚖️ Majątek się stabilizuje – źródła i ujścia są w równowadze.', '⚖️ Wealth stabilises – faucets and sinks are in balance.')}</small>`;
  }
  draw();
} };

/* 🌊 Flow: umiejętności a wyzwanie */
LAB.flow = { ico: '🌊', name: { pl: 'Kanał flow – wyzwanie a umiejętności', en: 'Flow channel – challenge vs skill' }, mount(el) {
  const sk = LAB.slider(el, LAB.L('Umiejętności gracza', 'Player skill'), 0, 100, 1, 30, null, () => draw());
  const ch = LAB.slider(el, LAB.L('Trudność wyzwania', 'Challenge'), 0, 100, 1, 70, null, () => draw());
  const c = LAB.canvas(el, 420, 300); const g = c.g; const out = LAB.out(el);
  function draw() {
    const W = g.W, H = g.H, X = v => 40 + v / 100 * (W - 60), Y = v => H - 30 - v / 100 * (H - 50);
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(239,83,80,.18)'; g.beginPath(); g.moveTo(X(0), Y(20)); g.lineTo(X(0), Y(100)); g.lineTo(X(80), Y(100)); g.closePath(); g.fill();
    g.fillStyle = 'rgba(102,187,106,.25)'; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(0), Y(20)); g.lineTo(X(80), Y(100)); g.lineTo(X(100), Y(100)); g.lineTo(X(100), Y(80)); g.lineTo(X(20), Y(0)); g.closePath(); g.fill();
    g.fillStyle = 'rgba(66,165,245,.18)'; g.beginPath(); g.moveTo(X(20), Y(0)); g.lineTo(X(100), Y(80)); g.lineTo(X(100), Y(0)); g.closePath(); g.fill();
    g.fillStyle = LAB.col('--text', '#222'); g.font = '700 13px Inter, sans-serif'; g.fillText(LAB.L('LĘK / FRUSTRACJA', 'ANXIETY'), X(5), Y(90)); g.fillText('FLOW', X(52), Y(55)); g.fillText(LAB.L('NUDA', 'BOREDOM'), X(70), Y(12));
    g.font = '11px Inter, sans-serif'; g.fillStyle = LAB.col('--muted', '#888'); g.fillText(LAB.L('umiejętności →', 'skill →'), W - 110, H - 10); g.save(); g.translate(14, 120); g.rotate(-Math.PI / 2); g.fillText(LAB.L('wyzwanie →', 'challenge →'), 0, 0); g.restore();
    LAB.capy(g, X(sk.v), Y(ch.v), .9);
    const d = ch.v - sk.v; LAB.opis(c, LAB.L(`Wykres z trzema polami: lęk, flow i nuda. Kapi stoi w polu: ${d > 20 ? 'lęk' : d < -20 ? 'nuda' : 'flow'}. Umiejętności ${sk.v}, wyzwanie ${ch.v}.`, `Chart with three areas: anxiety, flow and boredom. Kapi stands in: ${d > 20 ? 'anxiety' : d < -20 ? 'boredom' : 'flow'}. Skill ${sk.v}, challenge ${ch.v}.`)); out.innerHTML = d > 20 ? LAB.L('😰 Za trudno – gracz się frustruje i porzuca grę. Dodaj samouczek, łatwiejszy poziom albo nagrodę za próbę.', '😰 Too hard – the player gets frustrated and quits. Add a tutorial, an easier level or a reward for trying.') : d < -20 ? LAB.L('🥱 Za łatwo – nuda. Podnieś poprzeczkę, dodaj nową mechanikę albo wyzwanie opcjonalne.', '🥱 Too easy – boredom. Raise the bar, add a new mechanic or an optional challenge.') : LAB.L('😄 Flow! Wyzwanie pasuje do umiejętności – gracz traci poczucie czasu.', '😄 Flow! The challenge matches the skill – the player loses track of time.');
  }
  draw();
} };

/* 🦘 Fizyka: skok (grawitacja, prędkość, zmienna wysokość) */
LAB.jump = { ico: '🦘', name: { pl: 'Fizyka skoku', en: 'Jump physics' }, mount(el) {
  const gv = LAB.slider(el, LAB.L('Grawitacja', 'Gravity'), 200, 3000, 50, 1400, v => v + ' px/s²');
  const jv = LAB.slider(el, LAB.L('Prędkość wybicia', 'Jump speed'), 200, 1200, 10, 620, v => v + ' px/s');
  const fall = LAB.slider(el, LAB.L('Mnożnik opadania', 'Fall multiplier'), 1, 3, .1, 1.6, v => '×' + v.toFixed(1));
  const st = { cut: true }; LAB.toggles(el, [['cut', LAB.L('krótki skok po puszczeniu klawisza', 'short hop on release')]], st);
  const c = LAB.canvas(el, 640, 260); const g = c.g; const out = LAB.out(el);
  out.innerHTML = LAB.L('Kliknij w obszar (albo naciśnij spację), żeby skoczyć. Przytrzymaj dłużej = wyższy skok.', 'Click the area (or press space) to jump. Hold longer = higher jump.');
  let y = 0, vy = 0, hold = false, x = 60, trail = [];
  const ground = () => y >= 0 && vy >= 0;
  const press = () => { if (ground()) { vy = -jv.v; hold = true; trail = []; LAB.tone(300, 600, .1, 'square', .05); } };
  c.addEventListener('pointerdown', press); c.addEventListener('pointerup', () => hold = false); c.tabIndex = 0; c.setAttribute('role', 'button');
  c.addEventListener('keydown', e => { if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) press(); } }); c.addEventListener('keyup', e => { if (e.code === 'Space') hold = false; });
  LAB.loop(c, dt => {
    let gg = gv.v; if (vy > 0) gg *= fall.v; if (vy < 0 && !hold && st.cut) gg *= 2.5;
    vy += gg * dt; y += vy * dt; if (y > 0) { y = 0; vy = 0; }
    x += 120 * dt; if (x > g.W - 40) { x = 60; trail = []; }
    if (y < 0) trail.push([x, y]);
    const G = g.H - 40; g.clearRect(0, 0, g.W, g.H); g.fillStyle = '#8bc34a'; g.fillRect(0, G + 10, g.W, 30);
    g.strokeStyle = 'rgba(124,77,255,.5)'; g.setLineDash([4, 4]); g.beginPath(); trail.forEach(([a, b], i) => i ? g.lineTo(a, G + b) : g.moveTo(a, G + b)); g.stroke(); g.setLineDash([]);
    const sq = ground() ? 1 : 1 + Math.min(.3, Math.abs(vy) / 3000);
    g.save(); g.translate(x, G + y); g.scale(1 / sq, sq); LAB.capy(g, 0, 0, 1); g.restore();
    LAB.opis(c, LAB.L(`Kapi biegnie po trawie i skacze. Spacja: skok. Najwyżej ${Math.round(jv.v * jv.v / (2 * gv.v))} px, czas w górę ${(jv.v / gv.v).toFixed(2)} s.`, `Kapi runs on the grass and jumps. Space: jump. At most ${Math.round(jv.v * jv.v / (2 * gv.v))} px high, rise time ${(jv.v / gv.v).toFixed(2)} s.`));
    const h = jv.v * jv.v / (2 * gv.v), t = 2 * jv.v / gv.v;
    g.fillStyle = LAB.col('--text', '#222'); g.font = '12px Inter, sans-serif'; g.fillText(LAB.L(`maks. wysokość ≈ ${Math.round(h)} px · czas w górę ≈ ${(jv.v / gv.v).toFixed(2)} s`, `max height ≈ ${Math.round(h)} px · rise time ≈ ${(jv.v / gv.v).toFixed(2)} s`), 12, 20);
  });
} };

/* 🎞️ Animacja: krzywe ruchu (easing), wyprzedzenie, rozciąganie */
LAB.easing = { ico: '🎞️', name: { pl: 'Animacja – krzywe ruchu (easing)', en: 'Animation – easing curves' }, mount(el) {
  const E = { linear: t => t, 'ease-in': t => t * t * t, 'ease-out': t => 1 - Math.pow(1 - t, 3), 'ease-in-out': t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, bounce: t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; }, elastic: t => t === 0 || t === 1 ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI / 3)) + 1 };
  const st = { e: 'ease-in-out', ant: false, sq: false, t: 0 };
  LAB.btns(el, Object.keys(E).map(k => [k, () => { st.e = k; st.t = 0; }]));
  LAB.toggles(el, [['ant', LAB.L('wyprzedzenie (anticipation)', 'anticipation')], ['sq', LAB.L('rozciąganie i zgniatanie', 'squash & stretch')]], st);
  const c = LAB.canvas(el, 640, 200); const g = c.g;
  LAB.loop(c, dt => {
    LAB.opis(c, LAB.L('Piłka jedzie od lewej do prawej. ', 'A ball moves from left to right. ') + LAB.t({ linear: { pl: 'Cały czas tą samą prędkością.', en: 'At a constant speed.' }, 'ease-in': { pl: 'Rusza powoli i przyspiesza.', en: 'It starts slowly and speeds up.' }, 'ease-out': { pl: 'Rusza szybko i zwalnia.', en: 'It starts fast and slows down.' }, 'ease-in-out': { pl: 'Rusza powoli, w środku jest najszybsza, na końcu zwalnia.', en: 'It starts slowly, is fastest in the middle and slows down at the end.' }, bounce: { pl: 'Na końcu kilka razy się odbija.', en: 'It bounces a few times at the end.' } }[st.e] || { pl: st.e, en: st.e }) + (st.ant ? LAB.L(' Najpierw cofa się odrobinę.', ' First it moves back a little.') : '') + (st.sq ? LAB.L(' W ruchu się rozciąga.', ' It stretches while moving.') : ''));
    st.t += dt / 1.6; if (st.t > 1.5) st.t = 0; const tt = Math.min(1, st.t);
    let p = E[st.e](tt); if (st.ant) { const a = .18; p = tt < a ? -0.12 * Math.sin(tt / a * Math.PI) : E[st.e]((tt - a) / (1 - a)); }
    const x0 = 60, x1 = g.W - 60, x = x0 + (x1 - x0) * p;
    g.clearRect(0, 0, g.W, g.H); g.strokeStyle = LAB.col('--line', '#ccc'); g.beginPath(); g.moveTo(x0, 150); g.lineTo(x1, 150); g.stroke();
    const v = Math.abs(E[st.e](Math.min(1, tt + .02)) - E[st.e](tt)) * 40; const s = st.sq ? Math.min(.5, v) : 0;
    g.save(); g.translate(x, 120); g.scale(1 + s, 1 - s * .6); g.fillStyle = '#ff7043'; g.beginPath(); g.arc(0, 0, 26, 0, 6.28); g.fill(); g.restore();
    g.strokeStyle = '#7c4dff'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 40; i++) { const t2 = i / 40; const yy = 70 - E[st.e](t2) * 55; i ? g.lineTo(20 + t2 * 120, yy) : g.moveTo(20, yy); } g.stroke(); g.lineWidth = 1;
    g.fillStyle = LAB.col('--text', '#222'); g.font = '700 13px Inter, sans-serif'; g.fillText(st.e, 160, 30);
  });
} };

/* 🧭 Typy graczy (Bartle) – mini quiz */
LAB.bartle = { ico: '🧭', name: { pl: 'Jakim typem gracza jesteś? (Bartle)', en: 'What player type are you? (Bartle)' }, mount(el) {
  const Q = LAB.pl() ? [['W nowej grze najpierw…', ['sprawdzam, jak zdobyć najwięcej punktów', 'chodzę po mapie i zaglądam w każdy kąt', 'szukam innych graczy i gildii', 'szukam, z kim się zmierzyć']], ['Najlepsza nagroda to…', ['rzadkie osiągnięcie', 'ukryta lokacja', 'nowy znajomy', 'wygrana w rankingu']], ['W grze najbardziej denerwuje mnie…', ['brak postępu', 'niewidzialne ściany', 'brak czatu', 'brak rywalizacji']], ['Ulubiona aktywność…', ['zbieranie i ulepszanie', 'odkrywanie sekretów i mechanik', 'rozmowy i wspólne questy', 'pojedynki PvP']]]
    : [['In a new game I first…', ['check how to score the most', 'wander the map and peek into every corner', 'look for other players and guilds', 'look for someone to challenge']], ['The best reward is…', ['a rare achievement', 'a hidden location', 'a new friend', 'winning the leaderboard']], ['What annoys me most…', ['no progress', 'invisible walls', 'no chat', 'no competition']], ['Favourite activity…', ['collecting and upgrading', 'discovering secrets and mechanics', 'chatting and group quests', 'PvP duels']]];
  const types = LAB.pl() ? [['🏆', 'Zdobywca (Achiever)'], ['🗺️', 'Odkrywca (Explorer)'], ['💬', 'Towarzyski (Socializer)'], ['⚔️', 'Zabójca (Killer)']] : [['🏆', 'Achiever'], ['🗺️', 'Explorer'], ['💬', 'Socializer'], ['⚔️', 'Killer']];
  const sc = [0, 0, 0, 0]; let qi = 0; const box = LAB.out(el, 'gd-quiz');
  const show = () => {
    if (qi >= Q.length) { const tot = sc.reduce((a, b) => a + b, 0) || 1; box.innerHTML = `<p><b>${LAB.L('Twój profil:', 'Your profile:')}</b></p>${types.map(([i, n], k) => `<div class="gd-bar"><span>${i} ${n}</span><i style="width:${sc[k] / tot * 100}%"></i><b>${Math.round(sc[k] / tot * 100)}%</b></div>`).join('')}<p class="muted small">${LAB.L('Większość osób ma mieszany profil – projektując grę, myśl o wszystkich czterech typach.', 'Most people are a mix – when designing, think of all four types.')}</p>`; const b = document.createElement('button'); b.className = 'btn sm'; b.textContent = '↺'; b.onclick = () => { sc.fill(0); qi = 0; show(); }; box.appendChild(b); return; }
    const [q, a] = Q[qi]; box.innerHTML = `<p><b>${qi + 1}/${Q.length}. ${q}</b></p>`; a.forEach((txt, k) => { const b = document.createElement('button'); b.className = 'btn sm gd-ans'; b.textContent = txt; b.onclick = () => { sc[k]++; qi++; LAB.tone(500 + k * 100, 700 + k * 100, .06, 'triangle', .05); show(); }; box.appendChild(b); });
  };
  show();
} };

/* 🤖 AI przeciwnika: maszyna stanów */
LAB.fsm = { ico: '🤖', name: { pl: 'AI przeciwnika – maszyna stanów', en: 'Enemy AI – state machine' }, mount(el) {
  const sight = LAB.slider(el, LAB.L('Zasięg wzroku', 'Sight range'), 40, 220, 5, 120, v => v + ' px');
  const spd = LAB.slider(el, LAB.L('Prędkość pościgu', 'Chase speed'), 40, 220, 5, 110, v => v + ' px/s');
  const c = LAB.canvas(el, 640, 280); const g = c.g; const out = LAB.out(el);
  const P = { x: 80, y: 220 }; const E = { x: 400, y: 140, s: 'patrol', wp: 0, t: 0 }; const WP = [[300, 80], [560, 80], [560, 220], [300, 220]];
  c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); P.x = (e.clientX - r.left) / r.width * g.W; P.y = (e.clientY - r.top) / r.height * g.H; });
  const names = LAB.pl() ? { patrol: 'Patrol', chase: 'Pościg', attack: 'Atak', ret: 'Powrót', search: 'Szukanie' } : { patrol: 'Patrol', chase: 'Chase', attack: 'Attack', ret: 'Return', search: 'Search' };
  let byl = '';
  LAB.klaw(c, k => { const q = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[k]; if (!q) return false; P.x = Math.max(10, Math.min(g.W - 10, P.x + q[0])); P.y = Math.max(40, Math.min(g.H - 10, P.y + q[1])); return true; });
  LAB.loop(c, dt => {
    if (E.s !== byl) { byl = E.s; LAB.opis(c, LAB.L(`Kapi i przeciwnik na planszy. Strzałki przesuwają Kapi. Stan przeciwnika: ${names[E.s]}.`, `Kapi and an enemy on a board. Arrows move Kapi. Enemy state: ${names[E.s]}.`)); if (document.activeElement === c) LAB.powiedz(names[E.s]); }
    const d = Math.hypot(P.x - E.x, P.y - E.y); const mv = (tx, ty, s) => { const dx = tx - E.x, dy = ty - E.y, l = Math.hypot(dx, dy) || 1; E.x += dx / l * Math.min(l, s * dt); E.y += dy / l * Math.min(l, s * dt); return l; };
    if (E.s === 'patrol') { if (mv(...WP[E.wp], 60) < 3) E.wp = (E.wp + 1) % WP.length; if (d < sight.v) { E.s = 'chase'; LAB.tone(800, 400, .15, 'sawtooth', .04); } }
    else if (E.s === 'chase') { mv(P.x, P.y, spd.v); if (d < 26) E.s = 'attack'; else if (d > sight.v * 1.4) { E.s = 'search'; E.t = 1.5; } }
    else if (E.s === 'attack') { E.t += dt; if (d > 34) { E.s = 'chase'; E.t = 0; } }
    else if (E.s === 'search') { E.t -= dt; if (d < sight.v) E.s = 'chase'; else if (E.t <= 0) E.s = 'ret'; }
    else if (E.s === 'ret') { if (mv(...WP[E.wp], 70) < 3) E.s = 'patrol'; if (d < sight.v) E.s = 'chase'; }
    g.clearRect(0, 0, g.W, g.H);
    g.strokeStyle = LAB.col('--line', '#ccc'); g.setLineDash([3, 5]); g.beginPath(); WP.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.stroke(); g.setLineDash([]);
    const col = { patrol: '#66bb6a', chase: '#ffa726', attack: '#ef5350', search: '#ab47bc', ret: '#42a5f5' }[E.s];
    g.fillStyle = col + '22'; g.beginPath(); g.arc(E.x, E.y, sight.v, 0, 6.28); g.fill();
    g.fillStyle = col; g.beginPath(); g.arc(E.x, E.y, 14, 0, 6.28); g.fill(); g.fillStyle = '#fff'; g.font = '700 11px Inter'; g.textAlign = 'center'; g.fillText('!', E.x, E.y + 4);
    LAB.capy(g, P.x, P.y, .8); g.textAlign = 'left';
    g.font = '700 12px Inter, sans-serif'; let x = 10; Object.keys(names).forEach(k => { g.fillStyle = k === E.s ? { patrol: '#66bb6a', chase: '#ffa726', attack: '#ef5350', search: '#ab47bc', ret: '#42a5f5' }[k] : LAB.col('--line', '#ccc'); g.fillRect(x, 8, 82, 22); g.fillStyle = k === E.s ? '#fff' : LAB.col('--muted', '#888'); g.fillText(names[k], x + 8, 23); x += 88; });
  });
  out.innerHTML = LAB.L('Poruszaj myszką albo strzałkami (kapibarą). Przeciwnik patroluje, a gdy Cię zobaczy – goni, atakuje, szuka i wraca na trasę.', 'Move the mouse or use the arrow keys (the capybara). The enemy patrols; when it sees you it chases, attacks, searches and returns to its route.');
} };

/* 🧱 Whiteboxing: edytor poziomu na siatce */
LAB.grid = { ico: '🧱', name: { pl: 'Whitebox – szkic poziomu na siatce', en: 'Whitebox – grid level sketch' }, mount(el, o) {
  const Wd = 16, Hd = 9, cs = 36; const T = { w: '#607d8b', f: '', s: '#66bb6a', g: '#ffca28', e: '#ef5350', c: '#ffa000', k: '#42a5f5', d: '#8d6e63' };
  let m = Array.from({ length: Hd }, (_, y) => Array.from({ length: Wd }, (_, x) => (x === 0 || y === 0 || x === Wd - 1 || y === Hd - 1) ? 'w' : 'f'));
  m[4][1] = 's'; m[4][14] = 'g'; for (let y = 1; y < 7; y++) m[y][7] = 'w'; m[7][7] = 'd'; m[2][4] = 'k'; m[6][11] = 'e'; m[2][12] = 'c';
  let tool = 'w'; const names = LAB.pl() ? { w: 'ściana', f: 'podłoga', s: 'start', g: 'meta', e: 'wróg', c: 'moneta', k: 'klucz', d: 'drzwi' } : { w: 'wall', f: 'floor', s: 'start', g: 'goal', e: 'enemy', c: 'coin', k: 'key', d: 'door' };
  const bar = document.createElement('div'); bar.className = 'gd-row'; el.appendChild(bar);
  Object.keys(names).forEach(k => { const b = document.createElement('button'); b.className = 'btn sm gd-tool'; b.innerHTML = `<i style="background:${T[k] || 'transparent'}"></i>${names[k]}`; b.onclick = () => { tool = k; bar.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); }; if (k === tool) b.classList.add('on'); bar.appendChild(b); });
  const c = LAB.canvas(el, Wd * cs, Hd * cs); const g = c.g; const out = LAB.out(el);
  let down = false; const paint = e => { const r = c.getBoundingClientRect(); const x = Math.floor((e.clientX - r.left) / r.width * Wd), y = Math.floor((e.clientY - r.top) / r.height * Hd); if (x < 0 || y < 0 || x >= Wd || y >= Hd) return; if (tool === 's' || tool === 'g') m.forEach(row => row.forEach((v, i) => { if (v === tool) row[i] = 'f'; })); m[y][x] = tool; draw(); };
  let kx = 1, ky = 4, kf = false; const pole = (x, y) => names[m[y][x]];
  LAB.klaw(c, k => { kf = document.activeElement === c; const q = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k]; if (q) { kx = Math.max(0, Math.min(Wd - 1, kx + q[0])); ky = Math.max(0, Math.min(Hd - 1, ky + q[1])); } else if (k === ' ') { const r = c.getBoundingClientRect(); paint({ clientX: r.left + (kx + .5) / Wd * r.width, clientY: r.top + (ky + .5) / Hd * r.height }); } draw(); if (q || k === ' ') LAB.powiedz(`${LAB.L('kolumna', 'column')} ${kx + 1}, ${LAB.L('wiersz', 'row')} ${ky + 1}: ${pole(kx, ky)}`); return !!q || k === ' '; });
  c.addEventListener('pointerdown', e => { down = true; paint(e); }); c.addEventListener('pointermove', e => { if (down) paint(e); }); window.addEventListener('pointerup', () => down = false);
  LAB.btns(el, [['▶ ' + LAB.L('Testuj poziom', 'Playtest the level'), test, 'pri'], ['🗑 ' + LAB.L('Wyczyść', 'Clear'), () => { m = m.map((row, y) => row.map((v, x) => (x === 0 || y === 0 || x === Wd - 1 || y === Hd - 1) ? 'w' : 'f')); draw(); }]]);
  let path = [];
  function bfs(from, passDoor) { const q = [from], prev = { [from]: null }; while (q.length) { const cur = q.shift(); const [x, y] = cur.split(',').map(Number); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = nx + ',' + ny; if (m[ny] && m[ny][nx] && m[ny][nx] !== 'w' && (m[ny][nx] !== 'd' || passDoor) && !(k in prev)) { prev[k] = cur; q.push(k); } } } return prev; }
  function find(t) { for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) if (m[y][x] === t) return x + ',' + y; return null; }
  function test() {
    const s = find('s'), gl = find('g'); path = []; if (!s || !gl) { out.innerHTML = '⚠️ ' + LAB.L('Postaw start i metę.', 'Place a start and a goal.'); draw(); return; }
    const k = find('k'); const r0 = bfs(s, false); const hasKey = k && (k in r0); const r = bfs(s, !!hasKey);
    if (!(gl in r)) { out.innerHTML = '❌ ' + LAB.L('Meta jest nieosiągalna! ', 'The goal is unreachable! ') + (find('d') && !hasKey ? LAB.L('Drzwi są zamknięte, a klucz jest niedostępny.', 'The door is locked and the key cannot be reached.') : ''); draw(); return; }
    let cur = gl; while (cur) { path.push(cur); cur = r[cur]; }
    const coins = m.flat().filter(v => v === 'c').length, enemies = m.flat().filter(v => v === 'e').length;
    const onPath = path.filter(p => { const [x, y] = p.split(',').map(Number); return m[y][x] === 'e'; }).length;
    out.innerHTML = `✅ ${LAB.L('Poziom przechodni', 'Level is beatable')} · ${LAB.L('najkrótsza droga', 'shortest path')}: <b>${path.length - 1}</b> ${LAB.L('kroków', 'steps')} · 🪙 ${coins} · 👾 ${enemies}${onPath ? ` (${onPath} ${LAB.L('na głównej ścieżce', 'on the main path')})` : ''}${find('d') ? ' · 🔑 ' + LAB.L('drzwi wymagają klucza', 'the door needs the key') : ''}`;
    LAB.tone(400, 800, .15, 'triangle', .06); draw();
  }
  function draw() {
    g.clearRect(0, 0, g.W, g.H); g.fillStyle = LAB.col('--editor', '#fafafa'); g.fillRect(0, 0, g.W, g.H);
    for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) { const v = m[y][x]; g.strokeStyle = LAB.col('--line', '#ddd'); g.strokeRect(x * cs, y * cs, cs, cs); if (T[v]) { g.fillStyle = T[v]; v === 'w' ? g.fillRect(x * cs + 1, y * cs + 1, cs - 2, cs - 2) : (g.beginPath(), g.arc(x * cs + cs / 2, y * cs + cs / 2, cs / 3, 0, 6.28), g.fill()); } const lab = { s: 'S', g: 'G', e: '👾', c: '🪙', k: '🔑', d: '🚪' }[v]; if (lab) { g.font = '16px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(lab, x * cs + cs / 2, y * cs + cs / 2 + 6); } }
    g.fillStyle = 'rgba(124,77,255,.35)'; path.forEach(p => { const [x, y] = p.split(',').map(Number); g.fillRect(x * cs + 12, y * cs + 12, cs - 24, cs - 24); });
    if (kf) { g.lineWidth = 4; g.strokeStyle = '#fff'; g.strokeRect(kx * cs + 2, ky * cs + 2, cs - 4, cs - 4); g.lineWidth = 2; g.strokeStyle = '#1a1a1a'; g.strokeRect(kx * cs + 2, ky * cs + 2, cs - 4, cs - 4); g.lineWidth = 1; }
    { const gdzie = []; m.forEach((r, y) => r.forEach((v, x) => { if (!'wf'.includes(v)) gdzie.push(`${names[v]}: ${LAB.L('kolumna', 'column')} ${x + 1}, ${LAB.L('wiersz', 'row')} ${y + 1}`); })); LAB.opis(c, LAB.L(`Siatka poziomu ${Wd} na ${Hd}. Strzałki: pole. Spacja: wstaw wybrany element (${names[tool]}). `, `Level grid ${Wd} by ${Hd}. Arrows: cell. Space: place the chosen item (${names[tool]}). `) + gdzie.join('; ') + '. ' + LAB.L('Ściany w wierszach: ', 'Walls by row: ') + m.map((r, y) => `${y + 1}: ${r.map((v, x) => (v === 'w' ? x + 1 : 0)).filter(Boolean).join(' ')}`).join('; ') + '.'); }
  }
  draw();
} };

/* 👁️ Czytelność HUD: kontrast, rozmiar, daltonizm, kolor + ikona */
LAB.hud = { ico: '👁️', name: { pl: 'Czytelność interfejsu (HUD)', en: 'HUD readability' }, mount(el) {
  const st = { contrast: true, big: true, icons: true, cb: false, clutter: false };
  LAB.toggles(el, [['contrast', LAB.L('dobry kontrast', 'good contrast')], ['big', LAB.L('duży tekst', 'large text')], ['icons', LAB.L('ikony obok kolorów', 'icons with colours')], ['clutter', LAB.L('przeładowany ekran', 'cluttered screen')], ['cb', LAB.L('symulacja daltonizmu (deuteranopia)', 'colour-blindness simulation (deuteranopia)')]], st);
  const box = document.createElement('div'); box.className = 'gd-hud'; el.appendChild(box);
  box.insertAdjacentHTML('afterend', '<svg width="0" height="0" style="position:absolute"><filter id="deut"><feColorMatrix type="matrix" values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"/></filter></svg>');
  const draw = () => {
    const fs = st.big ? 18 : 11, fg = st.contrast ? '#fff' : '#9e9e9e', bg = st.contrast ? 'rgba(0,0,0,.65)' : 'rgba(120,120,120,.35)';
    box.style.filter = st.cb ? 'url(#deut)' : 'none';
    box.innerHTML = `<div class="hud-scene">${st.clutter ? Array.from({ length: 14 }, (_, i) => `<span class="hud-junk" style="left:${(i * 37) % 90}%;top:${(i * 53) % 80}%">${['⭐', '📣', '🎁', '💬', '🔔', '⚡'][i % 6]} +${i * 7}</span>`).join('') : ''}
<div class="hud-p" style="font-size:${fs}px;color:${fg};background:${bg}"><span>${st.icons ? '❤️ ' : ''}HP</span><span class="hud-bar"><i style="width:35%;background:#e53935"></i></span><span>${st.icons ? '🛡️ ' : ''}${LAB.L('Tarcza', 'Shield')}</span><span class="hud-bar"><i style="width:80%;background:#43a047"></i></span></div>
<div class="hud-team" style="font-size:${fs}px"><span style="color:#43a047">${st.icons ? '🔺 ' : ''}${LAB.L('Sojusznik', 'Ally')}</span> <span style="color:#e53935">${st.icons ? '⬛ ' : ''}${LAB.L('Wróg', 'Enemy')}</span></div></div>`;
  };
  el.addEventListener('change', draw); draw();
  LAB.out(el).innerHTML = LAB.L('Włącz symulację daltonizmu i wyłącz ikony – czy nadal odróżnisz HP od tarczy i sojusznika od wroga? Ok. 8% mężczyzn ma zaburzenia widzenia barw.', 'Turn on the simulation and turn off the icons – can you still tell HP from shield and ally from enemy? About 8% of men have colour vision deficiency.');
} };

/* 🔁 Pętle rozgrywki znanych gier */
LAB.loops = { ico: '🔁', name: { pl: 'Pętle rozgrywki znanych gier', en: 'Core loops of famous games' }, mount(el) {
  const G = LAB.pl() ? { Minecraft: ['eksploruj', 'zbieraj surowce', 'craftuj', 'buduj', 'przetrwaj noc'], 'Vampire Survivors': ['przeżyj falę', 'zbieraj kryształy', 'awansuj', 'wybierz ulepszenie'], 'Stardew Valley': ['sadź', 'podlewaj', 'zbieraj plony', 'sprzedawaj', 'ulepszaj farmę'], Tetris: ['spada klocek', 'obróć i ułóż', 'wyczyść linię', 'szybsze tempo'], 'Hades': ['walcz w komnacie', 'wybierz dar', 'zgiń lub wygraj', 'ulepsz w domu'] }
    : { Minecraft: ['explore', 'gather', 'craft', 'build', 'survive the night'], 'Vampire Survivors': ['survive a wave', 'collect gems', 'level up', 'pick an upgrade'], 'Stardew Valley': ['plant', 'water', 'harvest', 'sell', 'upgrade the farm'], Tetris: ['a piece falls', 'rotate & place', 'clear a line', 'faster pace'], Hades: ['fight a chamber', 'pick a boon', 'die or win', 'upgrade at home'] };
  let cur = Object.keys(G)[0]; const c = LAB.canvas(el, 420, 300); const g = c.g;
  LAB.btns(el, Object.keys(G).map(k => [k, () => { cur = k; }]));
  const cols = ['#7c4dff', '#ff7043', '#29b6f6', '#66bb6a', '#ffca28'];
  LAB.loop(c, (dt, now) => {
    LAB.opis(c, `${cur}. ${LAB.L('Pętla rozgrywki', 'Core loop')}: ${G[cur].join(' → ')} → ${LAB.L('i znowu', 'and again')} ${G[cur][0]}.`);
    const it = G[cur], n = it.length, cx = 210, cy = 150, R = 105; g.clearRect(0, 0, g.W, g.H);
    g.strokeStyle = LAB.col('--line', '#ccc'); g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, R, 0, 6.28); g.stroke(); g.lineWidth = 1;
    const a = now * 1.1; LAB.capy(g, cx + R * Math.cos(a), cy + R * Math.sin(a), .7);
    it.forEach((s, i) => { const an = -Math.PI / 2 + i * 6.28 / n, x = cx + R * Math.cos(an), y = cy + R * Math.sin(an); g.font = '700 12px Inter, sans-serif'; const w = g.measureText(s).width + 18; g.fillStyle = cols[i % 5]; g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, y - 14, w, 28, 14) : g.rect(x - w / 2, y - 14, w, 28); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(s, x, y + 4); });
    g.fillStyle = LAB.col('--text', '#222'); g.font = '800 15px Inter, sans-serif'; g.fillText(cur, cx, cy + 5);
  });
} };

/* 🎁 Losowe nagrody: szansa na drop i system litości (pity) */
LAB.drop = { ico: '🎁', name: { pl: 'Szansa na rzadki łup', en: 'Chance of a rare drop' }, mount(el) {
  const p = LAB.slider(el, LAB.L('Szansa na drop', 'Drop chance'), .5, 50, .5, 5, v => v + '%', () => calc());
  const n = LAB.slider(el, LAB.L('Liczba prób', 'Number of tries'), 1, 200, 1, 20, null, () => calc());
  const pity = LAB.slider(el, LAB.L('Gwarancja (pity) po', 'Pity guarantee after'), 0, 200, 5, 0, v => v ? v + LAB.L(' próbach', ' tries') : LAB.L('brak', 'none'), () => calc());
  const out = LAB.out(el, 'gd-res'); const sim = LAB.out(el);
  LAB.btns(el, [['🎁 ' + LAB.L('Symuluj 1000 graczy', 'Simulate 1000 players'), () => { let unlucky = 0, sum = 0; for (let i = 0; i < 1000; i++) { let k = 0; while (true) { k++; if (Math.random() < p.v / 100 || (pity.v && k >= pity.v)) break; if (k > 5000) break; } sum += k; if (k > n.v) unlucky++; } sim.innerHTML = `${LAB.L('Średnio prób do dropu', 'Average tries to drop')}: <b>${(sum / 1000).toFixed(1)}</b> · ${LAB.L('pechowców (więcej niż', 'unlucky (more than')} ${n.v}): <b>${unlucky}</b>/1000`; LAB.tone(700, 1400, .1, 'triangle', .05); }]]);
  function calc() { let pr = 1 - Math.pow(1 - p.v / 100, n.v); if (pity.v && n.v >= pity.v) pr = 1; out.innerHTML = `${LAB.L('Szansa na co najmniej 1 drop', 'Chance of at least 1 drop')}: <b>${(pr * 100).toFixed(1)}%</b> <small class="muted">= 1 − (1 − ${p.v / 100})<sup>${n.v}</sup></small><br><small>${LAB.L('Nawet przy 5% i 20 próbach aż ~36% graczy nic nie dostanie! Dlatego gry dodają gwarancję (pity).', 'Even at 5% and 20 tries ~36% of players get nothing! That is why games add a pity timer.')}</small>`; }
  calc();
} };

/* 🔊 Generator efektów dźwiękowych */
LAB.sfx = { ico: '🔊', name: { pl: 'Generator efektów dźwiękowych', en: 'Sound effect generator' }, mount(el) {
  const P = { coin: [880, 1760, .15, 'square'], jump: [250, 700, .18, 'square'], hit: [300, 60, .2, 'sawtooth'], laser: [1400, 200, .25, 'sawtooth'], power: [200, 1600, .5, 'triangle'], hurt: [400, 120, .3, 'square'] };
  const f0 = LAB.slider(el, LAB.L('Częstotliwość startowa', 'Start frequency'), 50, 2000, 10, 880, v => v + ' Hz');
  const f1 = LAB.slider(el, LAB.L('Częstotliwość końcowa', 'End frequency'), 50, 2000, 10, 1760, v => v + ' Hz');
  const du = LAB.slider(el, LAB.L('Czas trwania', 'Duration'), .05, 1, .01, .15, v => v.toFixed(2) + ' s');
  let wave = 'square'; const nm = LAB.pl() ? { coin: 'moneta', jump: 'skok', hit: 'uderzenie', laser: 'laser', power: 'power-up', hurt: 'obrażenia' } : { coin: 'coin', jump: 'jump', hit: 'hit', laser: 'laser', power: 'power-up', hurt: 'hurt' };
  LAB.btns(el, Object.keys(P).map(k => ['🎵 ' + nm[k], () => { const [a, b, d, w] = P[k]; f0.v = a; f1.v = b; du.v = d; wave = w; LAB.tone(a, b, d, w, .12); }]));
  LAB.btns(el, [['square', () => wave = 'square'], ['sawtooth', () => wave = 'sawtooth'], ['triangle', () => wave = 'triangle'], ['sine', () => wave = 'sine'], ['▶ ' + LAB.L('Odtwórz', 'Play'), () => LAB.tone(f0.v, f1.v, du.v, wave, .12), 'pri']]);
  LAB.out(el).innerHTML = LAB.L('Dźwięk w górę (rosnąca częstotliwość) kojarzy się z nagrodą, w dół – z porażką lub obrażeniami. Krótkie dźwięki = szybki feedback.', 'Rising pitch feels like a reward, falling pitch like failure or damage. Short sounds = quick feedback.');
} };

/* 🖌️ Pixel art: mały edytor sprite'a */
LAB.pixel = { ico: '🖌️', name: { pl: 'Pixel art – narysuj sprite 16×16', en: 'Pixel art – draw a 16×16 sprite' }, mount(el) {
  const N = 16, pal = ['#00000000', '#1f2937', '#8d6e63', '#a1887f', '#5d4037', '#ffffff', '#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5', '#7c4dff'];
  const kol = LAB.pl() ? ['gumka', 'grafitowy', 'brązowy', 'jasnobrązowy', 'ciemnobrązowy', 'biały', 'czerwony', 'pomarańczowy', 'żółty', 'zielony', 'niebieski', 'fioletowy'] : ['eraser', 'graphite', 'brown', 'light brown', 'dark brown', 'white', 'red', 'orange', 'yellow', 'green', 'blue', 'purple'];
  let kx = 8, ky = 8, kf = false; let col = 2; const px = Array.from({ length: N * N }, () => 0);
  const seed = ['......2222......', '....22333322....', '...2333333332...', '..233313333332..', '..233333333332..', '..23333333333324', '..2222222222224.', '...2.2....2.2...'];
  seed.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') px[(y + 5) * N + x] = +ch === 1 ? 1 : ch === '4' ? 4 : ch === '3' ? 3 : 2; }));
  const bar = document.createElement('div'); bar.className = 'gd-row'; el.appendChild(bar);
  pal.forEach((p, i) => { const b = document.createElement('button'); b.className = 'gd-sw' + (i === col ? ' on' : ''); b.style.background = i ? p : 'repeating-conic-gradient(#ccc 0 25%, #fff 0 50%) 50%/8px 8px'; b.title = i ? p : 'gumka / eraser'; b.setAttribute('aria-label', kol[i]); b.setAttribute('aria-pressed', String(i === col)); b.onclick = () => { col = i; bar.querySelectorAll('.gd-sw').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); }); b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); }; bar.appendChild(b); });
  const wrap = document.createElement('div'); wrap.className = 'gd-pixwrap'; el.appendChild(wrap);
  const c = LAB.canvas(wrap, 320, 320); const g = c.g; const prev = LAB.canvas(wrap, 64, 64); prev.classList.add('gd-prev'); const pg = prev.g;
  let down = false; const put = e => { const r = c.getBoundingClientRect(); const x = Math.floor((e.clientX - r.left) / r.width * N), y = Math.floor((e.clientY - r.top) / r.height * N); if (x >= 0 && y >= 0 && x < N && y < N) { px[y * N + x] = col; draw(); } };
  prev.setAttribute('aria-label', LAB.L('Podgląd w małym rozmiarze', 'Small preview'));
  LAB.klaw(c, k => { kf = document.activeElement === c; const q = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k]; if (q) { kx = Math.max(0, Math.min(N - 1, kx + q[0])); ky = Math.max(0, Math.min(N - 1, ky + q[1])); } else if (k === ' ') px[ky * N + kx] = col; draw(); if (q || k === ' ') LAB.powiedz(`${LAB.L('kolumna', 'column')} ${kx + 1}, ${LAB.L('wiersz', 'row')} ${ky + 1}: ${px[ky * N + kx] ? kol[px[ky * N + kx]] : LAB.L('puste', 'empty')}`); return !!q || k === ' '; });
  c.addEventListener('pointerdown', e => { down = true; put(e); }); c.addEventListener('pointermove', e => down && put(e)); window.addEventListener('pointerup', () => down = false);
  LAB.btns(el, [['🗑', () => { px.fill(0); draw(); }], ['⬇️ PNG', () => { const t = document.createElement('canvas'); t.width = t.height = N * 8; const tg = t.getContext('2d'); px.forEach((v, i) => { if (v) { tg.fillStyle = pal[v]; tg.fillRect(i % N * 8, Math.floor(i / N) * 8, 8, 8); } }); t.toBlob(b => { try { if (typeof saveFile === 'function' && typeof canSave === 'function' && canSave()) { const fr = new FileReader(); fr.onload = () => { const a = document.createElement('a'); a.href = fr.result; a.download = 'sprite.png'; a.click(); }; fr.readAsDataURL(b); } } catch (e) { } }); }]]);
  function draw() {
    g.clearRect(0, 0, 320, 320); const s = 320 / N; for (let i = 0; i < N * N; i++) { const x = i % N, y = Math.floor(i / N); g.fillStyle = (x + y) % 2 ? '#eeeeee' : '#ffffff'; g.fillRect(x * s, y * s, s, s); if (px[i]) { g.fillStyle = pal[px[i]]; g.fillRect(x * s, y * s, s, s); } }
    if (kf) { g.lineWidth = 4; g.strokeStyle = '#fff'; g.strokeRect(kx * s + 1, ky * s + 1, s - 2, s - 2); g.lineWidth = 2; g.strokeStyle = '#1a1a1a'; g.strokeRect(kx * s + 1, ky * s + 1, s - 2, s - 2); g.lineWidth = 1; }
    { const w = []; for (let y = 0; y < N; y++) { const r = px.slice(y * N, y * N + N), o = []; r.forEach((v, x) => { const l = o[o.length - 1]; if (v) { if (l && l[0] === v && l[2] === x) l[2]++; else o.push([v, x + 1, x + 1]); } }); if (o.length) w.push(`${y + 1}: ${o.map(([v, a, b]) => `${kol[v]} ${a === b ? a : a + '–' + b}`).join(', ')}`); } LAB.opis(c, LAB.L('Obrazek 16 na 16 pikseli. Strzałki: piksel. Spacja: maluj wybranym kolorem. Wiersze: ', 'A picture of 16 by 16 pixels. Arrows: pixel. Space: paint with the chosen colour. Rows: ') + (w.join('; ') || LAB.L('pusto', 'empty')) + '.'); }
    pg.clearRect(0, 0, 64, 64); px.forEach((v, i) => { if (v) { pg.fillStyle = pal[v]; pg.fillRect(i % N * 4, Math.floor(i / N) * 4, 4, 4); } });
  }
  draw();
  LAB.out(el).innerHTML = LAB.L('Mała paleta i wyraźny kontur sprawiają, że postać jest czytelna nawet w małym rozmiarze (podgląd po prawej). Sprawdź sylwetkę: czy poznasz postać po samym kształcie?', 'A small palette and a clear outline keep the character readable even when small (preview on the right). Check the silhouette: can you recognise it by shape alone?');
} };

/* 🎨 Kolor: harmonie barw */
LAB.palette = { ico: '🎨', name: { pl: 'Harmonie kolorów w grafice gry', en: 'Colour harmonies in game art' }, mount(el) {
  let mode = 'comp'; const h = LAB.slider(el, LAB.L('Kolor bazowy (odcień)', 'Base hue'), 0, 359, 1, 20, v => v + '°', () => draw());
  LAB.btns(el, [[LAB.L('dopełniające', 'complementary'), () => { mode = 'comp'; draw(); }], [LAB.L('analogiczne', 'analogous'), () => { mode = 'ana'; draw(); }], [LAB.L('triada', 'triadic'), () => { mode = 'tri'; draw(); }], [LAB.L('monochromatyczne', 'monochrome'), () => { mode = 'mono'; draw(); }]]);
  const sw = document.createElement('div'); sw.className = 'gd-swatches'; el.appendChild(sw); const out = LAB.out(el);
  function draw() {
    const b = h.v; const hs = mode === 'comp' ? [b, b, (b + 180) % 360, (b + 180) % 360, b] : mode === 'ana' ? [b - 30, b - 15, b, b + 15, b + 30] : mode === 'tri' ? [b, (b + 120) % 360, (b + 240) % 360, b, (b + 120) % 360] : [b, b, b, b, b];
    const L = mode === 'mono' ? [20, 35, 50, 65, 80] : [35, 60, 50, 70, 85];
    sw.innerHTML = hs.map((x, i) => `<div style="background:hsl(${(x + 360) % 360},70%,${L[i]}%)"><span>hsl(${(x + 360) % 360},70%,${L[i]}%)</span></div>`).join('') + `<div class="gd-scene" style="background:linear-gradient(hsl(${hs[3]},60%,${L[3]}%),hsl(${hs[4]},50%,${L[4]}%))"><i style="background:hsl(${hs[0]},70%,${L[0]}%)"></i><b style="background:hsl(${hs[2]},80%,50%)"></b></div>`;
    out.innerHTML = { comp: LAB.L('Dopełniające: kontrast – bohater w kolorze przeciwnym do tła od razu przyciąga wzrok.', 'Complementary: contrast – a hero opposite to the background draws the eye.'), ana: LAB.L('Analogiczne: spokój i spójność – dobre dla tła i nastrojowych scen.', 'Analogous: calm and unity – good for backgrounds and moody scenes.'), tri: LAB.L('Triada: żywa, bajkowa paleta – częsta w grach dla młodszych.', 'Triadic: lively, cartoonish – common in games for kids.'), mono: LAB.L('Monochromatyczna: jeden odcień, różna jasność – minimalizm i klimat.', 'Monochrome: one hue, different lightness – minimalism and atmosphere.') }[mode];
  }
  draw();
} };

/* 📋 Kanban: ruch zadań w sprincie */
LAB.kanban = { ico: '📋', name: { pl: 'Tablica Kanban – zespół gamedev', en: 'Kanban board – game dev team' }, mount(el) {
  const cols = LAB.pl() ? ['Do zrobienia', 'W trakcie', 'Testy', 'Gotowe'] : ['To do', 'In progress', 'Testing', 'Done'];
  const cards = (LAB.pl() ? [['🎨', 'Sprite bohatera'], ['💻', 'Skok i grawitacja'], ['🔊', 'Dźwięk monety'], ['🧱', 'Whitebox poziomu 1'], ['📜', 'Dialog z NPC'], ['🐞', 'Bug: wpadanie w ścianę'], ['🎵', 'Muzyka menu']] : [['🎨', 'Hero sprite'], ['💻', 'Jump and gravity'], ['🔊', 'Coin sound'], ['🧱', 'Level 1 whitebox'], ['📜', 'NPC dialogue'], ['🐞', 'Bug: falling through walls'], ['🎵', 'Menu music']]).map((c, i) => ({ c, s: 0, i }));
  const wip = LAB.slider(el, LAB.L('Limit WIP (zadań „w trakcie”)', 'WIP limit (in progress)'), 1, 5, 1, 2, null, () => draw());
  const board = document.createElement('div'); board.className = 'gd-kanban'; el.appendChild(board); const out = LAB.out(el);
  function draw() {
    board.innerHTML = cols.map((n, k) => { const list = cards.filter(x => x.s === k); return `<div class="kb-col ${k === 1 && list.length > wip.v ? 'over' : ''}"><h5>${n} <small>${list.length}${k === 1 ? '/' + wip.v : ''}</small></h5>${list.map(x => `<button class="kb-card" data-i="${x.i}">${x.c[0]} ${x.c[1]}</button>`).join('')}</div>`; }).join('');
    board.querySelectorAll('.kb-card').forEach(b => b.onclick = () => { const x = cards[+b.dataset.i]; if (x.s === 0 && cards.filter(y => y.s === 1).length >= wip.v) { out.innerHTML = '⛔ ' + LAB.L('Limit WIP! Najpierw skończ coś, co już jest w trakcie.', 'WIP limit! Finish something already in progress first.'); LAB.tone(200, 150, .12, 'sine', .05); return; } x.s = (x.s + 1) % 4; out.innerHTML = cards.every(y => y.s === 3) ? '🎉 ' + LAB.L('Sprint ukończony!', 'Sprint complete!') : LAB.L('Klikaj karty, żeby przesuwać je w prawo.', 'Click cards to move them right.'); LAB.tone(500, 650, .05, 'triangle', .04); draw(); });
  }
  out.innerHTML = LAB.L('Klikaj karty, żeby przesuwać je w prawo. Limit WIP pilnuje, żeby zespół kończył zadania, zamiast zaczynać wciąż nowe.', 'Click cards to move them right. The WIP limit makes the team finish tasks instead of starting new ones.');
  draw();
} };

/* 📱 Platformy: jak wygląda ten sam HUD na różnych ekranach */
LAB.screens = { ico: '📱', name: { pl: 'Jedna gra – różne ekrany', en: 'One game – different screens' }, mount(el) {
  const D = LAB.pl() ? [['📱', 'Telefon', 360, 200, 'dotyk, krótkie sesje, duże przyciski'], ['📺', 'Konsola / TV', 640, 360, 'pad, odległość 2–3 m, bezpieczne marginesy'], ['💻', 'PC', 560, 350, 'mysz i klawiatura, dużo informacji'], ['🥽', 'VR', 400, 300, 'interfejs w świecie gry, brak klasycznego HUD']] : [['📱', 'Phone', 360, 200, 'touch, short sessions, big buttons'], ['📺', 'Console / TV', 640, 360, 'gamepad, 2–3 m away, safe margins'], ['💻', 'PC', 560, 350, 'mouse & keyboard, lots of information'], ['🥽', 'VR', 400, 300, 'diegetic UI, no classic HUD']];
  let cur = 0; const c = LAB.canvas(el, 640, 360); const g = c.g; const out = LAB.out(el);
  LAB.btns(el, D.map((d, i) => [d[0] + ' ' + d[1], () => { cur = i; draw(); }]));
  function draw() {
    const [ico, n, w, h, note] = D[cur]; const x0 = (640 - w) / 2, y0 = (360 - h) / 2; g.clearRect(0, 0, 640, 360);
    g.fillStyle = '#263238'; g.fillRect(x0 - 8, y0 - 8, w + 16, h + 16); g.fillStyle = '#4fc3f7'; g.fillRect(x0, y0, w, h); g.fillStyle = '#8bc34a'; g.fillRect(x0, y0 + h * .75, w, h * .25); LAB.capy(g, x0 + w * .3, y0 + h * .72, w / 400);
    if (cur === 1) { g.strokeStyle = '#ffeb3b'; g.setLineDash([6, 4]); g.strokeRect(x0 + w * .05, y0 + h * .05, w * .9, h * .9); g.setLineDash([]); }
    if (cur !== 3) { g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x0 + (cur === 1 ? w * .06 : 6), y0 + (cur === 1 ? h * .07 : 6), 90, 18); g.fillStyle = '#fff'; g.font = '11px Inter'; g.fillText('❤️❤️❤️ 🪙 12', x0 + (cur === 1 ? w * .06 : 6) + 6, y0 + (cur === 1 ? h * .07 : 6) + 13); }
    if (cur === 0) { g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(x0 + 40, y0 + h - 40, 26, 0, 6.28); g.arc(x0 + w - 40, y0 + h - 40, 22, 0, 6.28); g.fill(); }
    if (cur === 3) { g.fillStyle = '#fff'; g.font = '12px Inter'; g.fillText('⌚ ❤️❤️❤️', x0 + w * .55, y0 + h * .6); }
    LAB.opis(c, `${n}, ${w} × ${h}. ` + LAB.L(['Pasek życia w lewym górnym rogu, na dole po bokach dwa duże przyciski dotykowe.', 'Żółta ramka pokazuje bezpieczny obszar, pasek życia jest w środku ramki.', 'Mały pasek życia w lewym górnym rogu, dużo wolnego miejsca.', 'Nie ma paska na ekranie. Życie widać na zegarku na ręce Kapi.'][cur], ['Health bar in the top left corner, two big touch buttons at the bottom on both sides.', 'A yellow frame shows the safe area, the health bar is inside the frame.', 'A small health bar in the top left corner, a lot of free space.', 'No bar on the screen. The health is on a watch on Kapi’s wrist.'][cur]));
    out.innerHTML = `<b>${ico} ${n}</b>: ${note}${cur === 1 ? LAB.L(' (żółta ramka = bezpieczny obszar ekranu).', ' (yellow frame = safe area).') : ''}`;
  }
  draw();
} };

/* 🔷 Grafika 3D: siatka, wielokąty, cieniowanie */
LAB.mesh = { ico: '🔷', name: { pl: 'Model 3D – wierzchołki, wielokąty, cieniowanie', en: '3D model – vertices, polygons, shading' }, mount(el) {
  const st = { wire: true, fill: true, light: true, sub: 1, spin: true };
  const det = LAB.slider(el, LAB.L('Szczegółowość (podziały)', 'Detail (subdivisions)'), 0, 3, 1, 1, v => ['low-poly', LAB.L('średnio', 'medium'), LAB.L('dużo', 'high'), 'high-poly'][v], v => { st.sub = v; build(); });
  LAB.toggles(el, [['fill', LAB.L('ściany (wypełnienie)', 'faces (fill)')], ['wire', LAB.L('siatka (krawędzie)', 'wireframe (edges)')], ['light', LAB.L('oświetlenie', 'lighting')], ['spin', LAB.L('obrót', 'rotate')]], st);
  const c = LAB.canvas(el, 560, 300); const g = c.g; const out = LAB.out(el);
  let V = [], F = [];
  function build() {
    const t = (1 + Math.sqrt(5)) / 2; V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(v => { const l = Math.hypot(...v); return v.map(x => x / l); });
    F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    for (let s = 0; s < st.sub; s++) { const cache = {}; const mid = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; if (cache[k] !== undefined) return cache[k]; const m = V[a].map((x, i) => (x + V[b][i]) / 2); const l = Math.hypot(...m); V.push(m.map(x => x / l)); return (cache[k] = V.length - 1); }; const NF = []; F.forEach(([a, b, c2]) => { const ab = mid(a, b), bc = mid(b, c2), ca = mid(c2, a); NF.push([a, ab, ca], [b, bc, ab], [c2, ca, bc], [ab, bc, ca]); }); F = NF; }
    out.innerHTML = `${LAB.L('Wierzchołki', 'Vertices')}: <b>${V.length}</b> · ${LAB.L('trójkąty (wielokąty)', 'triangles (polygons)')}: <b>${F.length}</b><br><small>${LAB.L('Więcej wielokątów = gładszy kształt, ale większe obciążenie karty graficznej. Gry używają kilku wersji modelu (LOD) – prostszych dla obiektów w oddali.', 'More polygons = a smoother shape but more GPU load. Games use several versions (LOD) – simpler ones for distant objects.')}</small>`;
  }
  build(); let a = 0;
  LAB.loop(c, dt => {
    LAB.opis(c, LAB.L(`Bryła podobna do kuli. Trójkątów: ${F.length}. ${st.fill ? 'Ściany wypełnione' : 'Ściany puste'}, ${st.wire ? 'krawędzie widoczne' : 'krawędzie ukryte'}, ${st.fill && st.light ? 'jaśniejsza od strony światła' : 'bez światła'}, ${st.spin ? 'obraca się' : 'stoi'}.`, `A ball-like solid. Triangles: ${F.length}. ${st.fill ? 'Filled faces' : 'Empty faces'}, ${st.wire ? 'visible edges' : 'hidden edges'}, ${st.fill && st.light ? 'brighter on the lit side' : 'no light'}, ${st.spin ? 'rotating' : 'still'}.`));
    if (st.spin) a += dt * .6; const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(.5), sb = Math.sin(.5);
    const P = V.map(([x, y, z]) => { let X = x * ca + z * sa, Z = -x * sa + z * ca, Y = y * cb - Z * sb; Z = y * sb + Z * cb; return [X, Y, Z]; });
    g.clearRect(0, 0, g.W, g.H); const S = 110, cx = g.W / 2, cy = g.H / 2;
    const tri = F.map(f => { const [p, q, r] = f.map(i => P[i]); const z = (p[2] + q[2] + r[2]) / 3; const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2]; const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; const nl = Math.hypot(...n) || 1; return { p, q, r, z, n: n.map(x => x / nl) }; }).filter(t => t.n[2] < 0).sort((A, B) => B.z - A.z);
    tri.forEach(t => { g.beginPath(); [t.p, t.q, t.r].forEach(([x, y], i) => i ? g.lineTo(cx + x * S, cy - y * S) : g.moveTo(cx + x * S, cy - y * S)); g.closePath(); if (st.fill) { const L = st.light ? Math.max(.15, -(t.n[0] * -.4 + t.n[1] * .5 + t.n[2] * -.75)) : .75; g.fillStyle = `hsl(265,60%,${Math.round(25 + L * 45)}%)`; g.fill(); } if (st.wire) { g.strokeStyle = st.fill ? 'rgba(255,255,255,.55)' : '#7c4dff'; g.lineWidth = 1; g.stroke(); } });
  });
} };

/* 🔺 Język kształtów w projektowaniu postaci */
LAB.shapes = { ico: '🔺', name: { pl: 'Język kształtów – projekt postaci', en: 'Shape language – character design' }, mount(el) {
  const st = { shape: 'circle', hue: 30 };
  LAB.btns(el, [['⚪ ' + LAB.L('koło', 'circle'), () => { st.shape = 'circle'; draw(); }], ['⬛ ' + LAB.L('kwadrat', 'square'), () => { st.shape = 'square'; draw(); }], ['🔺 ' + LAB.L('trójkąt', 'triangle'), () => { st.shape = 'triangle'; draw(); }]]);
  LAB.slider(el, LAB.L('Kolor (odcień)', 'Colour (hue)'), 0, 359, 1, 30, v => v + '°', v => { st.hue = v; draw(); });
  const st2 = { sil: false }; LAB.toggles(el, [['sil', LAB.L('pokaż tylko sylwetkę', 'silhouette only')]], st2); el.addEventListener('change', () => draw());
  const c = LAB.canvas(el, 520, 260); const g = c.g; const out = LAB.out(el);
  function body(x, y, s, kind) { g.beginPath(); if (kind === 'circle') { g.ellipse(x, y, 52 * s, 60 * s, 0, 0, 6.28); } else if (kind === 'square') { g.rect(x - 55 * s, y - 62 * s, 110 * s, 124 * s); } else { g.moveTo(x, y - 75 * s); g.lineTo(x + 55 * s, y + 62 * s); g.lineTo(x - 55 * s, y + 62 * s); g.closePath(); } }
  function draw() {
    g.clearRect(0, 0, g.W, g.H); const col = st2.sil ? '#222' : `hsl(${st.hue},65%,55%)`, dark = st2.sil ? '#222' : `hsl(${st.hue},55%,35%)`;
    const x = 160, y = 140; g.fillStyle = col; body(x, y, 1, st.shape); g.fill();
    g.fillStyle = dark; if (st.shape === 'circle') { g.beginPath(); g.arc(x - 24, y + 62, 14, 0, 6.28); g.arc(x + 24, y + 62, 14, 0, 6.28); g.fill(); } else if (st.shape === 'square') { g.fillRect(x - 45, y + 60, 30, 26); g.fillRect(x + 15, y + 60, 30, 26); g.fillRect(x - 75, y - 30, 22, 60); g.fillRect(x + 53, y - 30, 22, 60); } else { g.beginPath(); g.moveTo(x - 30, y - 50); g.lineTo(x - 55, y - 95); g.lineTo(x - 15, y - 62); g.moveTo(x + 30, y - 50); g.lineTo(x + 55, y - 95); g.lineTo(x + 15, y - 62); g.fill(); }
    if (!st2.sil) { g.fillStyle = '#fff'; const ey = st.shape === 'triangle' ? y - 5 : y - 20; [[-18, ey], [18, ey]].forEach(([dx, yy]) => { g.beginPath(); st.shape === 'triangle' ? (g.moveTo(x + dx - 10, yy - 4), g.lineTo(x + dx + 10, yy + 2), g.lineTo(x + dx - 8, yy + 6)) : g.arc(x + dx, yy, st.shape === 'circle' ? 10 : 7, 0, 6.28); g.fill(); }); g.fillStyle = '#1f2937'; [[-18, ey], [18, ey]].forEach(([dx, yy]) => { g.beginPath(); g.arc(x + dx + (st.shape === 'triangle' ? 0 : 1), yy + 1, 3.5, 0, 6.28); g.fill(); }); }
    const D = LAB.pl() ? { circle: ['przyjazny', 'miękki', 'bezpieczny', 'zabawny'], square: ['silny', 'stabilny', 'godny zaufania', 'uparty'], triangle: ['niebezpieczny', 'dynamiczny', 'sprytny', 'agresywny'] } : { circle: ['friendly', 'soft', 'safe', 'playful'], square: ['strong', 'stable', 'trustworthy', 'stubborn'], triangle: ['dangerous', 'dynamic', 'cunning', 'aggressive'] };
    g.fillStyle = LAB.col('--text', '#222'); g.font = '700 15px Inter, sans-serif'; g.fillText(LAB.L('Gracz odczyta tę postać jako:', 'Players will read this character as:'), 290, 70); g.font = '14px Inter, sans-serif'; D[st.shape].forEach((w, i) => g.fillText('• ' + w, 300, 100 + i * 24));
    LAB.opis(c, LAB.L(`Postać z kształtu: ${{ circle: 'koło', square: 'kwadrat', triangle: 'trójkąt' }[st.shape]}${st2.sil ? ', sama sylwetka' : ''}. Gracz odczyta ją jako: `, `A character built from a ${st.shape}${st2.sil ? ', silhouette only' : ''}. Players will read it as: `) + D[st.shape].join(', ') + '.');
    out.innerHTML = { circle: LAB.L('Koła: przyjaźni bohaterowie i maskotki (np. Kirby).', 'Circles: friendly heroes and mascots (e.g. Kirby).'), square: LAB.L('Kwadraty: siłacze, obrońcy, „ściany” w drużynie.', 'Squares: strongmen, defenders, team “walls”.'), triangle: LAB.L('Trójkąty: złoczyńcy, drapieżniki, postacie szybkie i ostre.', 'Triangles: villains, predators, fast and sharp characters.') }[st.shape] + (st2.sil ? LAB.L(' Dobra postać jest rozpoznawalna po samej sylwetce!', ' A good character is recognisable by silhouette alone!') : '');
  }
  draw();
} };
