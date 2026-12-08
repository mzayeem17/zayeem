import { cpSync, readdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import path from 'node:path';

// Keep the root-path local/Sites build separate from the GitHub Pages package.
const source = path.resolve('dist');
const output = path.resolve('dist-github');
const prefix = '/zayeem';
rmSync(output, { recursive: true, force: true });
cpSync(source, output, { recursive: true });
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
}
for (const file of walk(output)) {
  if (!/\.(html|css|js)$/.test(file)) continue;
  let text = readFileSync(file, 'utf8');
  if (file.endsWith('.html')) {
    text = text.replace(/\b(href|src|poster|action)=(['"])\/(?!\/)/g, `$1=$2${prefix}/`);
  }
  // Astro emits root-absolute font paths in CSS and may emit module asset paths.
  text = text.replace(/url\((['"]?)\/(?!\/)/g, `url($1${prefix}/`);
  text = text.replace(/(['"])\/_astro\//g, `$1${prefix}/_astro/`);
  writeFileSync(file, text);
}
writeFileSync(path.join(output, '.nojekyll'), '');
console.log('Prepared dist-github for https://mzayeem17.github.io/zayeem/ (not published).');
