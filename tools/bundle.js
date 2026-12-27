#!/usr/bin/env node
/* Bundle the course into ONE self-contained HTML file: dist/cappypasta-game-design.html
   (handy for sharing as a single file or hosting where only one file is allowed).
   All scripts and styles from index.html are inlined: the app, CappyLab demos
   and the course data.
   Usage: node tools/build.js && node tools/bundle.js                                              */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
// kroje pisma trafiają do pliku jako data:, więc działa on bez sieci i bez folderu fonts
const kroje = c => c.replace(/url\((?:\.\.\/)?(fonts\/[\w.-]+\.woff2)\)/g, (_, f) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')})`);
const inline = f => '<script>\n' + read(f).replace(/<\/script/gi, '<\\/script') + '\n</script>';
let html = read('index.html');
html = html.replace(/<link rel="stylesheet" href="(?!https?:)([^"?]+)(?:\?[^"]*)?">/g, (_, f) => '<style>\n' + kroje(read(f)) + '\n</style>');
html = html.replace(/<script src="(?!https?:)([^"?]+)(?:\?[^"]*)?"><\/script>/g, (_, f) => inline(f));
fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
const out = path.join(ROOT, 'dist', 'cappypasta-game-design.html');
if (fs.existsSync(path.join(ROOT, "icon.svg"))) html = html.replace(/<link rel="icon" href="icon.svg"[^>]*>/, () => `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,${fs.readFileSync(path.join(ROOT, "icon.svg")).toString("base64")}">`);
fs.writeFileSync(out, html);
console.log('written', path.relative(ROOT, out), Math.round(html.length / 1024) + ' KB');
