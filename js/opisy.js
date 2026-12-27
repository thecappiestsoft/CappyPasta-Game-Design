/* Opisy scenek i rysunków dla czytnika ekranu (WCAG 1.1.1).
   Opis powstaje z tych samych danych co rysunek, więc zawsze się z nim zgadza. Wygląd się nie zmienia. */
(() => {
  'use strict';
  const EN = () => (typeof S !== 'undefined' && S.lang ? S.lang : document.documentElement.lang) === 'en';
  const T = (pl, en) => (EN() ? en : pl);
  const E = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const kr = s => { s = String(s).trim(); return /[.!?:…]$/.test(s) ? s : s + '.'; };
  const poj = v => (v === '' || v == null ? T('pusto', 'empty') : v === ' ' ? T('spacja', 'space') : v);
  const lista = a => (a.length ? a.map(poj).join(', ') : T('nic', 'nothing'));
  const kroki = (wstep, a) => [wstep, a.map((x, i) => `${i + 1}. ${x}`)];
  const ST = { pass: ['zaliczony', 'passed'], fail: ['niezaliczony', 'failed'], error: ['błąd', 'error'], skip: ['pominięty', 'skipped'] };
  const stan = s => T(...(ST[s] || [s, s]));

  /* typ scenki → [zdanie, lista punktów]; dane jak w renderScene (js/scenes.js) */
  const O = {
    tests: (s, ex) => kroki(T('Tablica wyników testów. Lampki zapalają się po kolei.', 'Test results board. The lamps light up one by one.'), ((ex.res && ex.res.tests) || (s.items || []).map(([name, status]) => ({ name, status }))).map(x => `${x.name}: ${stan(x.status)}`)),
    aaa: s => kroki(T('Trzy części testu, jedna po drugiej.', 'The parts of a test, one after another.'), (s.steps || [['Arrange', ''], ['Act', ''], ['Assert', '']]).map(x => [x[0], x[1], x[2]].filter(Boolean).join(': '))),
    bva: s => [T(`Oś liczbowa. Zakres poprawny: od ${s.lo} do ${s.hi}. Punkty testowe:`, `Number line. Valid range: from ${s.lo} to ${s.hi}. Test points:`), (s.pts || []).map(v => `${v}: ${v >= s.lo && v <= s.hi ? T('w zakresie', 'inside the range') : T('poza zakresem', 'outside the range')}`)],
    say: (s, ex) => [ex.err ? T('Smutny Kapi trzyma tabliczkę z błędem:', 'Sad Kapi holds a sign with an error:') : T('Kapi trzyma tabliczkę z wynikiem programu:', 'Kapi holds a sign with the program output:')],
    cards: s => [T('Karty: po lewej zapis, po prawej to, co z niego wynika.', 'Cards: the code on the left, its result on the right.'), s.items.map(c => `${c[0]} → ${c[1]}${c[2] ? ` (${c[2]})` : ''}`)],
    boxes: s => [T('Zmienne jako pudełka z podpisem. W środku jest wartość.', 'Variables as labelled boxes. The value is inside.'), s.vars.map(v => `${v[0]} = ${poj(v[1])}${v[2] ? ', ' + T('typ', 'type') + ' ' + v[2] : ''}`)],
    row: s => { const n = s.items.length, h = s.hl || [-1, -1], ujemne = !!stary && stary.toString().includes('class="neg"'); return [`${T('Rząd ponumerowanych pól', 'A row of numbered cells')}${s.label ? `, ${s.label}` : ''}. ${T('Pól', 'Cells')}: ${n}.${h[1] > h[0] ? ` ${T('Wyróżnione', 'Highlighted')}: ${s.items.slice(h[0], h[1]).map(poj).join(', ')} (${h[1] - h[0] > 1 ? `${T('indeksy', 'indexes')} ${h[0]}–${h[1] - 1}` : `${T('indeks', 'index')} ${h[0]}`}).` : ''}`, s.items.map((x, i) => `${T('indeks', 'index')} ${i}${ujemne ? ` ${T('albo', 'or')} ${i - n}` : ''}: ${poj(x)}`)]; },
    pipe: s => kroki(T('Dane przechodzą przez kolejne etapy.', 'The data goes through the stages in order.'), s.stages.map(x => `${x[0]}: ${lista([].concat(x[1]))}`)),
    tree: s => { const w = [], go = (n, r) => { w.push(`<${n[0]}>${n[1] ? ` (${n[1]})` : ''}${r ? `, ${T('w środku', 'inside')} <${r}>` : `, ${T('na samej górze', 'at the top')}`}`); (n[2] || []).forEach(c => go(c, n[0])); }; go(s.root); return [T('Drzewo komponentów.', 'Component tree.'), w]; },
    flow: s => kroki(T('Kapi idzie przez kolejne kroki.', 'Kapi walks through the steps.'), s.steps.map(x => `${x[0]}${x[1] ? `: ${x[1]}` : ''}`)),
    db: s => [T(`Kolekcja „${s.name}”. Liczba dokumentów: ${s.docs.length}.`, `Collection “${s.name}”. Number of documents: ${s.docs.length}.`)],
    http: s => [T(`Zapytanie ${s.req[0]} ${s.req[1]} idzie do serwera, a serwer odsyła odpowiedź ${s.res[0]}.`, `The request ${s.req[0]} ${s.req[1]} goes to the server and the server answers ${s.res[0]}.`)],
    preview: () => [T('Kapi pokazuje na podgląd strony.', 'Kapi points at the page preview.')],
    wpf: () => [T('Kapi pokazuje na okno programu.', 'Kapi points at the program window.')],
    share: s => { const q = Math.floor(s.n / s.k), r = s.n % s.k; return [T(`Kapi rozkłada pomarańcze po równo. Pomarańczy: ${s.n}, koszyków: ${s.k}. W każdym koszyku: ${q}. Zostaje: ${r}.`, `Kapi shares oranges equally. Oranges: ${s.n}, baskets: ${s.k}. In each basket: ${q}. Left over: ${r}.`), [`${s.n} / ${s.k} = ${q}`, `${s.n} % ${s.k} = ${r}`]]; },
    fork: s => { const t = /^true$/i.test(String(s.val)); return [T(`Rozwidlenie drogi. Warunek ${s.cond} daje ${s.val}. Kapi idzie drogą ${t ? 'True' : 'else'}.`, `A fork in the road. The condition ${s.cond} gives ${s.val}. Kapi takes the ${t ? 'True' : 'else'} path.`), [`True: ${s.yes}`, `else: ${s.no}`]]; },
    ladder: s => kroki(T(`Warunki sprawdzane po kolei. Wynik: ${s.res}.`, `Conditions checked in order. Result: ${s.res}.`), s.steps.map(x => `${x[0]}: ${x[1] === true ? 'True' : x[1] === false ? 'False' : T('pominięty', 'skipped')}`)),
    grid: s => [T(`${s.tri ? 'Schodki' : 'Prostokąt'} ze znaków ${s.emo}. Wierszy: ${s.rows}. ${s.tri ? 'W każdym wierszu jest o jeden znak więcej.' : `W każdym wierszu: ${s.cols}.`}`, `A ${s.tri ? 'staircase' : 'rectangle'} of ${s.emo} signs. Rows: ${s.rows}. ${s.tri ? 'Each row has one more sign.' : `In each row: ${s.cols}.`}`), Array.from({ length: s.rows }, (_, r) => `${T('wiersz', 'row')} ${r + 1}: ${s.tri ? Math.min(r + 1, s.cols) : s.cols}`)],
    venn: s => [T('Dwa zbiory, które się nakładają.', 'Two overlapping sets.'), [`${T('tylko', 'only')} ${s.la}: ${lista(s.a)}`, `${T('w obu zbiorach', 'in both sets')}: ${lista(s.both)}`, `${T('tylko', 'only')} ${s.lb}: ${lista(s.b)}`]],
    dict: s => [T('Szafki z etykietami: klucz i jego wartość.', 'Labelled lockers: a key and its value.'), s.pairs.map(p => `${p[0]}: ${poj(p[1])}${p[0] === s.hl ? ` (${T('wyróżnione', 'highlighted')})` : ''}`)],
    machine: s => kroki(T(`Funkcja ${s.name} jako maszyna.`, `The function ${s.name} as a machine.`), [`${T('wchodzi', 'goes in')}: ${lista(s.inp)}`, `${T('pracuje', 'works')}: ${s.name}`, `${T('zwraca', 'returns')}: ${poj(s.out)}`]),
    scope: s => { const v = a => (a.length ? a.map(x => `${x[0]} = ${poj(x[1])}`).join(', ') : T('nic własnego, korzysta ze zmiennych globalnych', 'nothing of its own, it uses the global variables')); return [T('Dwa pomieszczenia: zmienne globalne i lokalne.', 'Two rooms: global and local variables.'), [`${T('globalne', 'global')}: ${v(s.glob)}`, `${T('lokalne w', 'local in')} ${s.fn}: ${v(s.loc)}`]]; },
    dice: () => [T('Kostka do gry. Przycisk rzuca kostką.', 'A die. The button rolls it.')],
    file: s => [T(`Zwój, czyli plik ${s.name}. Wierszy: ${s.lines.length}.`, `A scroll, that is the file ${s.name}. Lines: ${s.lines.length}.`)],
    err: s => [s.caught ? T(`Tarcza zatrzymuje błąd ${s.err}. Program działa dalej.`, `A shield stops the error ${s.err}. The program goes on.`) : T(`Wybuch. Błąd ${s.err} przerywa program.`, `An explosion. The error ${s.err} stops the program.`)],
    search: s => { const t = s.items.indexOf(s.target); return kroki(T(`Kapi szuka „${s.target}” w norach, od pierwszej.`, `Kapi looks for “${s.target}” in the burrows, from the first one.`), s.items.slice(0, t < 0 ? s.items.length : t + 1).map((x, i) => `${T('indeks', 'index')} ${i}: ${x}, ${i === t ? T('znalezione', 'found') : T('to nie to', 'not this one')}`)); },
    sort: s => { const a = s.arr.slice(), w = []; for (let i = 0; i < a.length - 1; i++) { let z = 0; for (let j = 0; j < a.length - 1 - i; j++) if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; z++; } w.push(`${a.join(', ')} (${T('zamian', 'swaps')}: ${z})`); } return [T(`Słupki sortowane bąbelkowo. Na początku: ${s.arr.join(', ')}. Po kolejnych przejściach:`, `Bars sorted with bubble sort. At the start: ${s.arr.join(', ')}. After each pass:`), w.map((x, i) => `${i + 1}. ${x}`)]; },
    stack: s => { const n = s.frames.length; return kroki(T('Wywołania układają się jedno w drugim, a potem wracają od ostatniego.', 'The calls nest one inside another, then return from the last one.'), [...s.frames.map(f => `${T('wywołanie', 'call')} ${f}`), ...s.frames.map((_, k) => n - 1 - k).map(i => `${T('powrót z', 'return from')} ${s.frames[i]}${s.rets[i] ? `: ${s.rets[i]}` : ''}`)]); },
    compile: s => kroki(T('Droga programu od kodu do działania.', 'The way of a program from code to running.'), s.steps || ['Program.cs', T('kompilacja', 'compilation'), 'IL (.dll)', 'JIT', T('kod maszynowy', 'machine code'), T('uruchomienie', 'run')]),
    class: s => [T(`Projekt klasy ${s.cls.name} i obiekty, które z niego powstają.`, `The blueprint of the class ${s.cls.name} and the objects made from it.`), [`${T('pola', 'fields')}: ${lista(s.cls.fields)}`, `${T('metody', 'methods')}: ${lista(s.cls.methods)}`, ...(s.objs || []).map(o => `${T('obiekt', 'object')} ${o.name}: ${lista(o.vals)}`)]],
    inherit: s => { const o = n => `${lista(n.members || [])}${n.says ? `; ${T('mówi', 'says')}: ${n.says}` : ''}`; return [T(`Klasa bazowa ${s.base.name} jest na górze. Dziedziczą po niej klasy na dole.`, `The base class ${s.base.name} is at the top. The classes below inherit from it.`), [`${s.base.name}: ${o(s.base)}`, ...s.kids.map(k => `${k.name}: ${o(k)}`)]]; },
    struct: s => [T('Porównanie struktury i klasy.', 'A struct compared with a class.'), [`struct: ${T('dwa osobne pudełka, bo wartość się kopiuje', 'two separate boxes, because the value is copied')}: a = ${s.a}, b = ${s.b}`, `class: ${T('c i d wskazują to samo pudełko', 'c and d point at the same box')}: ${s.c}`]],
    cast: s => [T(`Przelewanie z kubka do kubka: ${s.fv} (${s.ft}) zmienia się w ${s.tv} (${s.tt}).${s.lost ? ` Rozlewa się: ${s.lost}.` : ' Nic się nie gubi.'}`, `Pouring from cup to cup: ${s.fv} (${s.ft}) becomes ${s.tv} (${s.tt}).${s.lost ? ` Spilled: ${s.lost}.` : ' Nothing is lost.'}`)],
    bits: s => [T('Bity zapisane w wierszach.', 'Bits written in rows.'), s.rows.map(r => `${r[0]}: ${r[1].split('').join(' ')}${r[2] ? ` = ${r[2]}` : ''}`)],
    queue: s => { const q = s.items.slice(), st = s.kind === 'stack'; return kroki(st ? T(`Stos: ostatni wchodzi, pierwszy wychodzi. Na początku: ${lista(q)}.`, `A stack: last in, first out. At the start: ${lista(q)}.`) : T(`Kolejka: pierwszy wchodzi, pierwszy wychodzi. Na początku: ${lista(q)}.`, `A queue: first in, first out. At the start: ${lista(q)}.`), (s.ops || []).map(o => { let c; if (o[0] === '+') { q.push(o.slice(1)); c = `${st ? 'Push' : 'Enqueue'}(${o.slice(1)})`; } else c = `${st ? 'Pop' : 'Dequeue'}(), ${T('wychodzi', 'takes out')} ${poj(st ? q.pop() : q.shift())}`; return `${c}. ${T('Zostaje', 'Now inside')}: ${lista(q)}`; })); }
  };
  // „loop” ma dwa kształty: pętla po elementach (Python, C#) i pętla zdarzeń (JavaScript)
  O.loop = (s, ex) => { const out = (ex.out || '').split('\n').filter(x => x !== '');
    if (!s.items) { const g = s.groups || [['sync', out]]; return kroki(T('Kolejki pętli zdarzeń. Wiersze pojawiają się w tej kolejności:', 'Event loop queues. The lines appear in this order:'), g.flatMap(([n, l]) => l.map(x => `${x} (${n})`))); }
    const n = s.items.length, per = out.length / n; let z = 0;
    return kroki(T(`Kapi idzie po elementach. Elementów: ${n}.`, `Kapi walks over the items. Items: ${n}.`), s.items.map((x, k) => { const d = k === n - 1 ? out.length : Math.round((k + 1) * per), w = out.slice(z, d); z = d; return `${poj(x)}${s.acc ? `, ${s.acc} = ${s.accv[k]}` : ''}${w.length ? `, ${T('wypisuje', 'prints')}: ${w.join(' / ')}` : ''}`; })); };

  const UKRYJ = '.cards,.boxes,.share,.share-res,.fork-paths,.fork-cond,.ladder,.row,.rowlbl,.loop-track,.acc,.sc-loop .console,.evloop,.evloop~.console,.grid,.venn,.lockers,.machine,.scope,.errbox,.bars,.stack,.pipe,.pwalk,.cls-wrap,.inh-top,.inh-lines,.inh-kids,.refval,.cups,.bits,.qwrap,.tboard,.aaa,.bva,.ctree,.scroll-name,.dbh,.harr,.scene-capy';
  const blok = (zd, punkty) => `<div class="sr-only opis"><p>${E(kr(T('Opis scenki. ', 'Scene description. ') + zd))}</p>${punkty && punkty.length ? `<ul>${punkty.map(p => `<li>${E(kr(p))}</li>`).join('')}</ul>` : ''}</div>`;
  const stary = typeof renderScene === 'function' ? renderScene : null;
  if (stary) window.renderScene = function (sc, ex) {
    const h = stary(sc, ex); if (!h || !sc || !O[sc.s]) return h;
    let o; try { o = O[sc.s](sc, ex || {}); } catch (e) { return h; }
    const t = document.createElement('template'); t.innerHTML = h; const s = t.content.firstElementChild; if (!s) return h;
    s.querySelectorAll(UKRYJ).forEach(x => x.setAttribute('aria-hidden', 'true'));
    s.insertAdjacentHTML('afterbegin', blok(o[0], o[1] || []));
    return t.innerHTML;
  };

  /* schemat blokowy: bloki po kolei i dokąd prowadzą strzałki */
  const RODZ = { start: ['Początek', 'Start'], end: ['Koniec', 'End'], cond: ['Warunek', 'Condition'], io: ['Wejście lub wyjście', 'Input or output'], sub: ['Wywołanie funkcji', 'Function call'], ret: ['Zwrot wyniku', 'Return'] };
  const schemat = F => {
    const nd = F.nodes, na = (p, q) => Math.abs(p[0] - q[0]) < 2.5 && Math.abs(p[1] - q[1]) < 2.5;
    const wNode = p => nd.find(n => p[0] >= n.x - n.w / 2 - 2.5 && p[0] <= n.x + n.w / 2 + 2.5 && p[1] >= n.y - n.h / 2 - 2.5 && p[1] <= n.y + n.h / 2 + 2.5);
    const naOdc = (p, a, b) => p[0] >= Math.min(a[0], b[0]) - 2.5 && p[0] <= Math.max(a[0], b[0]) + 2.5 && p[1] >= Math.min(a[1], b[1]) - 2.5 && p[1] <= Math.max(a[1], b[1]) + 2.5;
    const dokad = (e, sl = 0) => { const k = e.pts[e.pts.length - 1]; if (sl > 60) return null; const n = wNode(k); if (n && n.k !== 'join') return n;
      if (n) { const x = F.edges.find(y => y !== e && wNode(y.pts[0]) === n); return x ? dokad(x, sl + 1) : null; }
      const x = F.edges.find(y => y !== e && na(y.pts[0], k)) || F.edges.find(y => y !== e && y.pts.some((q, i) => i && naOdc(k, y.pts[i - 1], q))); return x ? dokad(x, sl + 1) : null; };
    const L = nd.filter(n => n.k !== 'join'), nr = n => L.indexOf(n) + 1;
    return L.map(n => { const w = F.edges.filter(e => wNode(e.pts[0]) === n).map(e => { const d = dokad(e); return d ? `${e.label ? e.label + ': ' + T('dalej', 'go to') : T('Dalej', 'Go to')} ${nr(d)}` : ''; }).filter(Boolean); return `${nr(n)}. ${T(...(RODZ[n.k] || ['Działanie', 'Action']))}: ${n.text || T('puste miejsce', 'blank')}.${w.length ? ' ' + w.join('; ') + '.' : ''}`; });
  };
  if (window.KA && KA.flowSVG) {
    const st = KA.flowSVG;
    KA.flowSVG = function (F, o) {
      const s = st(F, o); if (!F.edges || !F.edges.length) return s; let w; try { w = schemat(F); } catch (e) { return s; }
      return s.replace('<svg ', '<svg aria-hidden="true" ') + `<div class="sr-only opis"><p>${T('Schemat blokowy słowami', 'Flowchart in words')}${F.title ? ': ' + E(F.title) : ''}</p><ul>${w.map((x, i) => `<li data-n="${E(F.nodes.filter(n => n.k !== 'join')[i].id)}">${E(x)}</li>`).join('')}</ul></div>`;
    };
    KA.schematSlowami = schemat;
  }

  /* diagram encji i związków */
  if (window.ER && ER.svg) {
    const st = ER.svg, FL = { pk: ['klucz główny', 'primary key'], fk: ['klucz obcy', 'foreign key'], nn: ['wymagane', 'not null'], uq: ['unikalne', 'unique'], ai: ['numerowane samo', 'auto increment'] };
    const ile = c => ({ 1: T('dokładnie jeden', 'exactly one'), '1..1': T('dokładnie jeden', 'exactly one'), '0..1': T('zero lub jeden', 'zero or one'), '0..n': T('zero lub wiele', 'zero or many'), '1..n': T('jeden lub wiele', 'one or many'), n: T('wiele', 'many'), m: T('wiele', 'many') }[String(c).toLowerCase().replace('*', 'n')] || c);
    ER.svg = function (spec, o) {
      const s = st.apply(this, arguments); if (!spec || !spec.ents || o && o.bezOpisu) return s;
      const w = [...spec.ents.map(e => `${T('Encja', 'Entity')} ${e.n}: ${(e.a || []).map(a => [a[0], a[1], ...String(a[2] || '').split(',').filter(Boolean).map(f => (FL[f.trim()] ? T(...FL[f.trim()]) : f))].filter(Boolean).join(' ')).join('; ')}`), ...(spec.rels || []).map(r => `${T('Związek', 'Relationship')}${r.n ? ` „${r.n}”` : ''}: ${r.a} (${ile(r.ca)}) – ${r.b} (${ile(r.cb)})`)];
      return String(s).replace('<svg ', '<svg aria-hidden="true" ') + `<div class="sr-only opis"><p>${T('Diagram ER słowami', 'ER diagram in words')}</p><ul>${w.map(x => `<li>${E(kr(x))}</li>`).join('')}</ul></div>`;
    };
  }

  /* cykl (Game Design): rysunek był podpisany samym tytułem */
  const cykl = () => document.querySelectorAll('svg.gcycle:not([data-opis])').forEach(s => { s.dataset.opis = '1'; const t = [...s.querySelectorAll('g text')].map(x => x.textContent), n = s.getAttribute('aria-label'); if (t.length) s.setAttribute('aria-label', kr(`${n ? n + '. ' : ''}${T('Cykl', 'Cycle')}: ${t.join(' → ')} → ${T('i znowu', 'and again')} ${t[0]}`)); });
  if (document.querySelector) new MutationObserver(cykl).observe(document.documentElement, { childList: true, subtree: true });
  /* graf i drzewo w odtwarzaczu algorytmów (js/algo/player.js) */
  const graf = (m, nz, o) => { const n = i => nz[i] || i, w = []; m.forEach((r, i) => r.forEach((v, j) => { if (!v || (j < i && m[j][i] === v && !o.skier)) return; w.push(`${n(i)}–${n(j)}${o.wagi ? ` (${v})` : ''}`); })); const od = o.vis ? m.map((_, i) => i).filter(i => o.vis[i] === true || o.vis[i] === 1) : []; return `${T('Graf. Wierzchołki', 'Graph. Vertices')}: ${m.map((_, i) => n(i)).join(', ')}. ${o.wagi ? T('Krawędzie i wagi', 'Edges and weights') : T('Krawędzie', 'Edges')}: ${w.join(', ')}.${o.cur !== null && o.cur >= 0 && o.cur < m.length ? ` ${T('Teraz', 'Now at')}: ${n(o.cur)}.` : ''}${o.vis ? ` ${T('Odwiedzone', 'Visited')}: ${od.length ? od.map(n).join(', ') : T('żaden', 'none')}.` : ''}${o.dist ? ` ${T('Odległości', 'Distances')}: ${o.dist.map((d, i) => `${n(i)} ${d >= 1000000 ? T('nieznana', 'unknown') : d}`).join(', ')}.` : ''}`; };
  const drzewo = (kto, k, l, p, cur) => { const jest = new Set(kto); return `${T('Drzewo binarne', 'Binary tree')}. ${kto.map((i, x) => `${k[i]}${x ? '' : ` (${T('korzeń', 'root')})`}: ${jest.has(l[i]) ? `${T('w lewo', 'left')} ${k[l[i]]}` : ''}${jest.has(l[i]) && jest.has(p[i]) ? ', ' : ''}${jest.has(p[i]) ? `${T('w prawo', 'right')} ${k[p[i]]}` : ''}${!jest.has(l[i]) && !jest.has(p[i]) ? T('liść', 'leaf') : ''}`).join('; ')}.${cur !== null && jest.has(cur) ? ` ${T('Teraz', 'Now at')}: ${k[cur]}.` : ''}`; };
  window.OPISY = { graf, drzewo, typy: Object.keys(O), opis: (s, ex) => O[s.s] && O[s.s](s, ex || {}) };
})();
