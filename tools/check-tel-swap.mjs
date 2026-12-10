#!/usr/bin/env node
// Build guard for the Google Ads website-call number swap.
// Google's call-tracking script only rewrites the href of a <a href="tel:..."> whose text contains the
// phone number (visible or visually hidden). This scans dist/**/*.html after "astro build" and fails
// the build if any tel: link has no text node containing that number, so a converter rerun or an edit
// can't silently drop the hidden <span class="jbg-wcc-sr">(979) 777-4420</span> added in PR #30.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'htmlparser2';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = process.argv[2] || join(ROOT, 'dist');

function htmlFiles(dir) {
  const out = [];
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) out.push(...htmlFiles(p));
    else if (n.endsWith('.html')) out.push(p);
  }
  return out;
}
const digitsOf = (s) => s.replace(/\D/g, '');
function textOf(node) {
  if (node.type === 'text') return node.data;
  if (node.type !== 'tag' || node.name === 'script' || node.name === 'style') return '';
  return (node.children || []).map(textOf).join('');
}
function walk(node, fn) {
  fn(node);
  for (const c of node.children || []) walk(c, fn);
}

let files;
try { files = htmlFiles(DIST); } catch (e) {
  console.error('[check-tel-swap] FAIL: cannot read ' + DIST + ': ' + e.message);
  process.exit(1);
}
let links = 0, withHidden = 0;
const bad = [];
for (const f of files) {
  const doc = parseDocument(readFileSync(f, 'utf8'), { decodeEntities: true });
  walk(doc, (n) => {
    if (n.type !== 'tag' || n.name !== 'a') return;
    const href = n.attribs && n.attribs.href;
    if (!href || !/^tel:/i.test(href)) return;
    links++;
    const want = digitsOf(href).replace(/^1(?=\d{10}$)/, '');
    const text = textOf(n);
    if ((n.children || []).some((c) => c.type === 'tag' && /\bjbg-wcc-sr\b/.test(c.attribs.class || ''))) withHidden++;
    if (!want || !digitsOf(text).includes(want)) {
      bad.push({ file: relative(DIST, f), href, text: text.replace(/\s+/g, ' ').trim().slice(0, 80), aria: (n.attribs['aria-label'] || '').slice(0, 80) });
    }
  });
}
if (!files.length || !links) {
  console.error('[check-tel-swap] FAIL: found ' + files.length + ' HTML files and ' + links + ' tel: links in ' + DIST + '; expected both > 0.');
  process.exit(1);
}
if (bad.length) {
  console.error('[check-tel-swap] FAIL: ' + bad.length + " tel: link(s) have no text node containing their phone number, so Google's call swap cannot rewrite their href:");
  for (const b of bad) console.error('  - ' + b.file + ': <a href="' + b.href + '"> text="' + b.text + '"' + (b.aria ? ' aria-label="' + b.aria + '"' : ''));
  console.error('  Fix: add <span class="jbg-wcc-sr">(979) 777-4420</span> inside the link (tools/convert.mjs adds it on conversion; check it was not removed).');
  process.exit(1);
}
console.log('[check-tel-swap] OK: ' + links + ' tel: links in ' + files.length + ' HTML files all contain their phone number as text (' + withHidden + ' via hidden jbg-wcc-sr span).');
