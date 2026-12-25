/* ===== CappyPasta - Game Design: ustawienia aplikacji ===== */
window.APPCFG = {
  app: 'kapigd', ls: 'kapigd-v1', lst: 'kapigd-teacher-v1', pfx: 'KAPIGD1', short: 'Game Design',
  courses: {
    p1: { name: 'Poziom 1', nameEn: 'Level 1', sub: { pl: 'Podstawy gamedevu', en: 'Game dev basics' }, ide: 'pma', ext: 'gdd', logo: '1', fw: 'Kapi Engine · GDD', clet: 'P', bar: ['🎮 Kapi Engine 2026', '📁 kapi-gamedesign'] },
    p2: { name: 'Poziom 2', nameEn: 'Level 2', sub: { pl: 'Projektowanie gier w praktyce', en: 'Game design in practice' }, ide: 'pma', ext: 'gdd', logo: '2', fw: 'Kapi Engine · GDD', clet: 'Q', bar: ['🎮 Kapi Engine 2026', '📁 kapi-gamejam'] },
  },
  themes: ['archeolog', 'astronauta', 'cukiernik'],
  thico: { archeolog: '🏺', astronauta: '🚀', cukiernik: '🧁' },
  dir: 'C:\\Users\\Kapi\\Documents\\kapi-gamedesign',
  // ikona: pad do gier z kapibarą
  logo: '<svg viewBox="0 0 100 100" width="22" height="22" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="#1f2937"/><path d="M22 34h56c9 0 14 8 15 18l2 13c1 8-7 13-13 7l-9-9H27l-9 9c-6 6-14 1-13-7l2-13c1-10 6-18 15-18z" fill="#7c4dff"/><rect x="26" y="45" width="14" height="4" rx="1.5" fill="#fff"/><rect x="31" y="40" width="4" height="14" rx="1.5" fill="#fff"/><circle cx="66" cy="43" r="3.4" fill="#ffd54f"/><circle cx="74" cy="50" r="3.4" fill="#ff7043"/><circle cx="58" cy="50" r="3.4" fill="#4fc3f7"/><circle cx="66" cy="57" r="3.4" fill="#81c784"/><ellipse cx="50" cy="24" rx="14" ry="9" fill="#8d6e63"/><circle cx="59" cy="20" r="6" fill="#a1887f"/><circle cx="61" cy="18.5" r="1.3" fill="#1f2937"/><ellipse cx="65" cy="21.5" rx="1.5" ry="1.1" fill="#5d4037"/></svg>',
  // efekty uczenia się (panel nauczyciela)
  ek: [
    ['1', { pl: 'rozumie czym są gry i jak działa branża', en: 'understands games and the industry' }, true],
    ['1.1', { pl: 'definiuje grę, zna historię i rodzaje gier', en: 'defines games, knows their history and genres' }],
    ['1.2', { pl: 'zna role, ścieżki kariery i pracę zespołową', en: 'knows roles, careers and teamwork' }],
    ['1.3', { pl: 'zna prawo autorskie, licencje i etykę', en: 'knows copyright, licences and ethics' }],
    ['2', { pl: 'projektuje rozgrywkę', en: 'designs gameplay' }, true],
    ['2.1', { pl: 'stosuje modele projektowe (MDA), mechaniki, cele i zasady', en: 'uses design models (MDA), mechanics, goals and rules' }],
    ['2.2', { pl: 'projektuje pętle rozgrywki, progresję, nagrody i ekonomię', en: 'designs loops, progression, rewards and economies' }],
    ['2.3', { pl: 'balansuje mechaniki i projektuje przeciwników', en: 'balances mechanics and designs enemies' }],
    ['2.4', { pl: 'projektuje poziomy i przekaz niewerbalny', en: 'designs levels and non-verbal communication' }],
    ['3', { pl: 'zna elementy produkcji gry', en: 'knows game production elements' }, true],
    ['3.1', { pl: 'dobiera silnik, języki i narzędzia', en: 'chooses engines, languages and tools' }],
    ['3.2', { pl: 'zna grafikę, animację, postacie i dźwięk w grach', en: 'knows game art, animation, characters and sound' }],
    ['3.3', { pl: 'projektuje UX/UI i czytelny feedback', en: 'designs UX/UI and readable feedback' }],
    ['3.4', { pl: 'uwzględnia platformy, VR/AR i fizykę', en: 'considers platforms, VR/AR and physics' }],
    ['4', { pl: 'prowadzi projekt gry', en: 'runs a game project' }, true],
    ['4.1', { pl: 'tworzy dokumentację GDD', en: 'writes a GDD' }],
    ['4.2', { pl: 'prototypuje, testuje i poprawia projekt', en: 'prototypes, playtests and iterates' }],
    ['4.3', { pl: 'zarządza projektem i pracuje w zespole (game jam)', en: 'manages a project and works in a team (game jam)' }],
    ['4.4', { pl: 'wydaje, promuje i monetyzuje grę, buduje portfolio', en: 'publishes, markets and monetises, builds a portfolio' }],
  ],
};
