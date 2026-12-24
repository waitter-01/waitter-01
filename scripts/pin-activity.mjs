// Use immutable addresses for the three animated activity graphs.
// Run after committing the images, before pushing both commits together.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
const revision = git('rev-parse', '--verify', 'HEAD');
const base = 'https://raw.githubusercontent.com/waitter-01/waitter-01/' + revision + '/';
const readme = new URL('../README.md', import.meta.url);
const before = readFileSync(readme, 'utf8');
const expected = new Set(['mobile', 'light', 'dark']);
const pattern = /(srcset|src)="(?:\.\/|https:\/\/raw\.githubusercontent\.com\/waitter-01\/waitter-01\/[0-9a-f]{40}\/)(assets\/flight-(mobile|light|dark)\.svg)"/g;
const after = before.replace(pattern, (_, attr, file, theme) => {
  if (!expected.delete(theme)) throw new Error('Duplicate activity image: ' + theme);
  if (git('rev-parse', revision + ':' + file) !== git('hash-object', file)) {
    throw new Error('Commit the rendered image first: ' + file);
  }
  return attr + '="' + base + file + '"';
});
if (expected.size) throw new Error('Missing activity images: ' + [...expected].join(', '));
if (after !== before) writeFileSync(readme, after);
console.log('Activity images pinned to ' + revision);
