// Split the generated standalone player into ordered, locally loadable files.
// Usage: node Taylor-Series-2D/tools/split-bundle.mjs [standalone.html]
// Requires TypeScript and PostCSS from the Studio development environment.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import postcss from 'postcss';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const input = path.resolve(process.argv[2] ?? path.join(project, '..', 'taylor-series.html'));
const html = fs.readFileSync(input, 'utf8');
const styleStart = html.indexOf('<style>') + '<style>'.length;
const styleEnd = html.indexOf('</style>', styleStart);
const scriptStart = html.indexOf('<script type="module">') + '<script type="module">'.length;
const scriptEnd = html.lastIndexOf('</script>');
if (styleEnd < styleStart || scriptEnd < scriptStart) throw new Error('Unexpected HTML format');
const js = html.slice(scriptStart, scriptEnd).replaceAll('import.meta.url', 'document.baseURI');
const css = html.slice(styleStart, styleEnd);
const source = ts.createSourceFile('player.js', js, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
if (source.parseDiagnostics.length) throw new Error('JavaScript parse failed');
if (source.statements.some(s => ts.isImportDeclaration(s) || ts.isExportDeclaration(s) || ts.isExportAssignment(s)))
  throw new Error('Expected a bundled script without static module declarations');

// Cut only between complete top-level statements. These classic scripts load
// in order and work under file:// without a local server.
const count = 12;
const cuts = [0];
let next = 1;
for (const statement of source.statements) {
  if (next < count && statement.end >= js.length * next / count) {
    cuts.push(statement.end);
    next++;
  }
}
cuts.push(js.length);
fs.mkdirSync(path.join(project, 'js'), {recursive:true});
fs.mkdirSync(path.join(project, 'css'), {recursive:true});
// Preserve module-wide function hoisting across the ordered script files.
const functions = source.statements.filter(s => ts.isFunctionDeclaration(s) && s.name);
fs.writeFileSync(path.join(project, 'js', 'functions.js'),
  '"use strict";\n' + functions.map(s => js.slice(s.pos, s.end)).join('\n') + '\n');
const scripts = ['  <script defer src="js/functions.js"></script>'];
for (let i=0; i<cuts.length-1; i++) {
  const name = 'runtime-' + String(i+1).padStart(2,'0') + '.js';
  let chunk = '';
  let cursor = cuts[i];
  for (const fn of functions) {
    if (fn.pos < cuts[i] || fn.end > cuts[i+1]) continue;
    chunk += js.slice(cursor, fn.pos) + '\n';
    cursor = fn.end;
  }
  chunk += js.slice(cursor, cuts[i+1]);
  fs.writeFileSync(path.join(project,'js',name), '"use strict";\n' + chunk + '\n');
  scripts.push('  <script defer src="js/' + name + '"></script>');
}
const root = postcss.parse(css);
const cssNames = ['studio-base.css','lesson-stage.css','player-layout.css'];
const groups = cssNames.map(()=>[]);
let consumed=0;
for (const node of root.nodes) {
  const value = node.toString();
  const group = Math.min(2,Math.floor(consumed / css.length * 3));
  groups[group].push(value);
  consumed += value.length + 1;
}
cssNames.forEach((name,i)=>fs.writeFileSync(path.join(project,'css',name),groups[i].join('\n')+'\n'));
fs.writeFileSync(path.join(project,'index.html'), `<!doctype html>
<html lang="en" data-theme="light" theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Taylor Series · 2D</title>
${cssNames.map(n=>'  <link rel="stylesheet" href="css/'+n+'">').join('\n')}
${scripts.join('\n')}
</head>
<body><div id="root"></div></body>
</html>
`);
console.log('Created index.html, '+scripts.length+' JavaScript files and '+cssNames.length+' stylesheets.');
