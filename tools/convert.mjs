import fs from 'node:fs';
import { Parser } from 'htmlparser2';

const src = fs.readFileSync('src/template.html', 'utf8');
const VOID = new Set(['img', 'input', 'br', 'hr']);
const root = { type: 'root', children: [] };
const stack = [root];
const parser = new Parser({
  onopentag(name, attrs) {
    const n = { type: 'el', name, attrs, children: [] };
    stack[stack.length - 1].children.push(n);
    if (!VOID.has(name)) stack.push(n);
  },
  onclosetag(name) {
    if (VOID.has(name)) return;
    stack.pop();
  },
  ontext(text) {
    const top = stack[stack.length - 1];
    const last = top.children[top.children.length - 1];
    if (last && last.type === 'text') last.text += text;
    else top.children.push({ type: 'text', text });
  },
}, { lowerCaseTags: false, lowerCaseAttributeNames: false, decodeEntities: true, recognizeSelfClosing: false });
parser.write(src); parser.end();

const seenAttrs = new Set();
const lit = (s) => JSON.stringify(s);
const tpl = (s, scope) => '`' + s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${').replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_, p) => '${' + holeExpr(p, scope) + '}') + '`';
function holeExpr(path, scope) {
  path = path.trim();
  if (path === 'true' || path === 'false') return path;
  const first = path.split('.')[0];
  if (first === '$index' || scope.has(first)) return path;
  return 'v.' + path;
}
const WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/;
function valueExpr(val, scope) {
  const m = WHOLE.exec(val);
  if (m) return holeExpr(m[1], scope);
  if (val.includes('{{')) return tpl(val, scope);
  return lit(val);
}
function camel(prop) {
  if (prop.startsWith('--')) return prop;
  let p = prop;
  if (p.startsWith('-ms-')) p = 'ms-' + p.slice(4);
  return p.replace(/^-/, '').replace(/-([a-z])/g, (_, c) => c.toUpperCase()).replace(/^webkit/, 'Webkit');
}
function splitDecls(s) {
  const out = []; let cur = ''; let depth = 0; let q = null;
  for (const ch of s) {
    if (q) { cur += ch; if (ch === q) q = null; continue; }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out;
}
function styleObj(s, scope) {
  const parts = [];
  for (const d of splitDecls(s)) {
    const i = d.indexOf(':');
    if (i < 0) continue;
    const prop = d.slice(0, i).trim();
    const val = d.slice(i + 1).trim();
    if (!prop) continue;
    parts.push(lit(camel(prop)) + ': ' + valueExpr(val, scope));
  }
  return '{{' + parts.join(', ') + '}}';
}
const SVG_CAMEL = /^(stroke|fill|clip|text|font|stop|flood|marker)-/;
function attrStr(el, scope) {
  const names = Object.keys(el.attrs);
  const hasChange = names.includes('onChange');
  const out = [];
  for (const k of names) {
    let val = el.attrs[k];
    seenAttrs.add(k);
    if (k.startsWith('hint-') || k === 'data-picture-slot') continue;
    if (k === 'onInput') { if (hasChange) continue; out.push('onChange={' + holeExpr(WHOLE.exec(val)[1], scope) + '}'); continue; }
    let name = k;
    if (k === 'class') name = 'className';
    else if (k === 'for') name = 'htmlFor';
    else if (k === 'autocomplete') name = 'autoComplete';
    else if (SVG_CAMEL.test(k)) name = k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    if (k === 'style') { out.push('style=' + styleObj(val, scope)); continue; }
    if (val === '' ) { out.push(name + '={true}'); continue; }
    out.push(name + '={' + valueExpr(val, scope) + '}');
  }
  return out.length ? ' ' + out.join(' ') : '';
}
function kids(node, scope) {
  return node.children.map((c) => gen(c, scope)).filter(Boolean).join('');
}
function gen(node, scope) {
  if (node.type === 'text') {
    const t = node.text.replace(/\s+/g, ' ');
    if (!t.trim()) return t.length && !node.text.includes('\n') ? '{" "}' : '';
    const m = WHOLE.exec(t.trim());
    if (m && t.trim() === t.replace(/^ | $/g, '').trim() && !/^ | $/.test(t)) return '{' + holeExpr(m[1], scope) + '}';
    return '{' + tpl(t, scope) + '}';
  }
  if (node.name === 'sc-for') {
    const list = WHOLE.exec(node.attrs.list)[1];
    const as = node.attrs.as;
    const inner = new Set(scope); inner.add(as);
    return '{(' + holeExpr(list, scope) + ' || []).map((' + as + ', $index) => (<Fragment key={$index}>' + kids(node, inner) + '</Fragment>))}';
  }
  if (node.name === 'sc-if') {
    const cond = WHOLE.exec(node.attrs.value)[1];
    return '{' + holeExpr(cond, scope) + ' ? (<>' + kids(node, scope) + '</>) : null}';
  }
  const a = attrStr(node, scope);
  if (VOID.has(node.name)) return '<' + node.name + a + ' />';
  return '<' + node.name + a + '>' + kids(node, scope) + '</' + node.name + '>';
}
const rootEls = root.children.filter((c) => c.type === 'el');
if (rootEls.length !== 1) throw new Error('expected one root element, got ' + rootEls.length);
const body = gen(rootEls[0], new Set());
const out = `// File ini dihasilkan dari desain (tools/convert.mjs). Ubah teks lewat panel admin, bukan di sini.
import { Fragment } from 'react';

export default function PortfolioView({ v }) {
  return (
${body}
  );
}
`;
fs.writeFileSync('components/PortfolioView.jsx', out);
console.log('written', out.length, 'attrs:', [...seenAttrs].sort().join(' '));
