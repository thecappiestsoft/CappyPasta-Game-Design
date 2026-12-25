#!/usr/bin/env python3
"""CappyPasta - Game Design: test interfejsu w prawdziwym Chrome (Playwright).
Otwiera aplikację, przechodzi przez każdą lekcję (teoria + dema) i rozwiązuje każde zadanie tak, jak zrobiłby to uczeń
(klikając przyciski i wpisując odpowiedzi), a potem sprawdza, czy aplikacja uznała zadanie za zaliczone.
Użycie: python3 tools/uitest.py [--course=p1] [--shots=katalog] [--lang=pl|en]"""
import sys, os, json, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
args = dict(a[2:].split('=', 1) for a in sys.argv[1:] if a.startswith('--') and '=' in a)
SHOTS = args.get('shots'); LANG = args.get('lang', 'pl')

SOLVE = r"""
async ([ci, li]) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const click = sel => { const e = document.querySelector(sel); if (!e) throw new Error('no ' + sel); e.click(); };
  const L = course()[ci].lessons[li]; const out = { lesson: L.id, fails: [], demos: 0, errors: [] };
  openLesson(ci, li, 'theory'); await sleep(60);
  out.demos = document.querySelectorAll('.gdemo[data-on]').length;
  const want = document.querySelectorAll('.gdemo').length; if (out.demos !== want) out.errors.push('demos not mounted ' + out.demos + '/' + want);
  document.querySelectorAll('.gd-b').forEach(b => { if (/Demo error/.test(b.textContent)) out.errors.push('demo error: ' + b.textContent); });
  const ts = stageTasks(L);
  for (let i = 0; i < ts.length; i++) {
    V.phase = 'tasks'; V.ti = i; renderMain(); await sleep(10);
    const t = curTask(); const s = Seal.open(t);
    try {
      switch (t.t) {
        case 'quiz': { const oi = t.opts.findIndex((_, k) => isRightOpt(t, k)); click(`.opt[data-a="${oi}"]`); break; }
        case 'multi': { s.sol.forEach(txt => { const k = t.opts.indexOf(txt); click(`[data-act="gdsel"][data-a="${k}"]`); }); click('[data-act="gdcheck"]'); break; }
        case 'tf': { [...String(s.sol)].forEach((b, k) => click(`[data-act="gdtf"][data-a="${k}:${b}"]`)); click('[data-act="gdcheck"]'); break; }
        case 'order': {
          // przyciski ▲▼: sortowanie bąbelkowe aż kolejność zgodna z rozwiązaniem
          for (let guard = 0; guard < 200; guard++) { const A = V.ans[t.id]; const ord = orderOf(t, A); const cur = ord.map(x => t.items[x]); const k = cur.findIndex((x, j) => x !== s.sol[j]); if (k < 0) break; const from = cur.indexOf(s.sol[k]); click(`[data-act="gdmove"][data-a="${from}:-1"]`); }
          click('[data-act="gdcheck"]'); break; }
        case 'match': { document.querySelectorAll('.msel').forEach(sel => { const i2 = +sel.dataset.m; sel.value = String(t.right.indexOf(s.sol[i2])); sel.dispatchEvent(new Event('change', { bubbles: true })); }); click('[data-act="gdcheck"]'); break; }
        case 'cat': { s.sol.forEach((c, k) => click(`[data-act="gdcat"][data-a="${k}:${c}"]`)); click('[data-act="gdcheck"]'); break; }
        case 'num': { const inp = document.getElementById('numin'); inp.value = s.sol; click('[data-act="gdcheck"]'); break; }
        case 'fill': { document.querySelectorAll('.blank').forEach(b => { b.value = s.sol[+b.dataset.blank]; }); click('[data-act="gdcheck"]'); break; }
        case 'err': { for (let k = 0; k < t.lines.length; k++) { if (S.done[t.id] && S.done[t.id].ok) break; const ln = document.querySelector(`.errln[data-a="${k}"]`); if (ln && ln.dataset.act) ln.click(); await sleep(5); } break; }
        case 'proj': {
          click('[data-act="gdcheck"]'); if (S.done[t.id] && S.done[t.id].ok) out.fails.push(t.id + ' accepted empty');
          document.querySelectorAll('.projta').forEach(x => { const f = t.fields[+x.dataset.pf]; x.value = Array.from({ length: f.min + 2 }, (_, k) => 'słowo' + k).join(' '); x.dispatchEvent(new Event('input', { bubbles: true })); });
          document.querySelectorAll('[data-pc]').forEach(x => { x.checked = true; x.dispatchEvent(new Event('change', { bubbles: true })); });
          click('[data-act="gdcheck"]'); break; }
      }
    } catch (e) { out.errors.push(t.id + ': ' + e.message); }
    await sleep(5);
    if (!(S.done[t.id] && S.done[t.id].ok)) out.fails.push(t.id + ' (' + t.t + ')');
    else if (!document.querySelector('.fb.good')) out.errors.push(t.id + ': no feedback box');
  }
  return out;
}
"""

def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': 1280, 'height': 900})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'fonts.g' not in m.text and 'ERR_' not in m.text else None)
        pg.goto((ROOT / 'index.html').as_uri())
        cids = [args['course']] if 'course' in args else pg.evaluate('COURSE_IDS')
        bad = 0; total = 0
        for cid in cids:
            pg.evaluate(f"""() => {{ Object.assign(S, {{ onboarded: true, name: 'Test', lang: '{LANG}', sound: false }}); if (S.course !== '{cid}' && hasCourse('{cid}')) switchCourse('{cid}', true); S.unlockAll = true; S.stage = 3; save(); render(); }}""")
            pg.wait_for_timeout(200)
            if pg.evaluate('S.course') != cid: print('skip', cid, '(no content)'); continue
            n = pg.evaluate("course().length"); print("course", cid, n, pg.evaluate("S.course"))
            for ci in range(n):
                nl = pg.evaluate(f'course()[{ci}].lessons.length')
                for li in range(nl):
                    r = pg.evaluate(SOLVE, [ci, li])
                    nt = pg.evaluate(f'stageTasks(course()[{ci}].lessons[{li}]).length'); total += nt
                    if r['fails'] or r['errors']:
                        bad += 1; print('✗', cid, r['lesson'], 'FAILS:', r['fails'], 'ERRORS:', r['errors'])
                    if SHOTS:
                        os.makedirs(SHOTS, exist_ok=True)
                        pg.evaluate(f'openLesson({ci},{li},"theory")'); pg.wait_for_timeout(250)
                        pg.screenshot(path=f'{SHOTS}/{cid}_{ci+1:02d}_{li+1}_theory.png', full_page=False)
            print(f'{cid}: {n} działów sprawdzonych')
        if errs: print('JS errors:', errs[:20]); bad += 1
        print(f'{total} zadań rozwiązanych przez interfejs; problemy: {bad}')
        b.close(); sys.exit(1 if bad else 0)

main()
