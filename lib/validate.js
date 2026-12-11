import { DEFAULT_SITE } from './defaults';

const MAX_TEXT = 5000;
const IMAGE_KEYS = new Set(['photoHero', 'photoAbout', 'photoPhone', 'avatar', 'img']);
const PDF_KEYS = new Set(['cvUrl']);
const PROJECT_KEYS = ['title', 'desc', 'tech', 'masalah', 'peran', 'hasil', 'url', 'img'];
const CERT_KEYS = ['title', 'issuer', 'year', 'cid', 'url', 'img'];

function cleanText(v) {
  if (typeof v !== 'string') return null;
  return v.slice(0, MAX_TEXT);
}
// Gambar hanya boleh kosong atau alamat https (hasil unggah ke Supabase Storage).
function cleanImage(v) {
  if (typeof v !== 'string') return null;
  if (v === '') return '';
  return /^https:\/\/[^\s"'<>]+$/.test(v) && v.length <= 600 ? v : null;
}
// CV: kosong atau alamat https yang berakhiran .pdf (hasil unggah ke Supabase Storage).
function cleanPdf(v) {
  const u = cleanImage(v);
  if (u === null || u === '') return u;
  return /\.pdf(\?[^\s]*)?$/i.test(u) ? u : null;
}
function cleanField(k, v) {
  if (PDF_KEYS.has(k)) return cleanPdf(v);
  return IMAGE_KEYS.has(k) ? cleanImage(v) : cleanText(v);
}

export function validate(key, body) {
  if (key === 'site') {
    if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
    const out = {};
    for (const k of Object.keys(DEFAULT_SITE)) {
      if (body[k] === undefined) {
        out[k] = DEFAULT_SITE[k];
        continue;
      }
      const v = cleanField(k, body[k]);
      if (v === null) return null;
      out[k] = v;
    }
    return out;
  }
  if (key === 'projects' || key === 'certs') {
    if (!Array.isArray(body) || body.length > 60) return null;
    const keys = key === 'projects' ? PROJECT_KEYS : CERT_KEYS;
    const out = [];
    for (const item of body) {
      if (!item || typeof item !== 'object') return null;
      if (!(typeof item.id === 'number' || typeof item.id === 'string')) return null;
      const row = { id: item.id };
      for (const k of keys) {
        const v = cleanField(k, item[k] === undefined ? '' : item[k]);
        if (v === null) return null;
        row[k] = v;
      }
      out.push(row);
    }
    return out;
  }
  if (key === 'socials') {
    if (!Array.isArray(body) || body.length > 20) return null;
    const out = [];
    for (const item of body) {
      if (!item || typeof item !== 'object') return null;
      if (!(typeof item.id === 'number' || typeof item.id === 'string')) return null;
      const label = cleanText(item.label === undefined ? '' : item.label);
      const url = cleanImage(item.url === undefined ? '' : item.url); // hanya https
      if (label === null || label.length > 40 || url === null) return null;
      out.push({ id: item.id, label, url });
    }
    return out;
  }
  return null;
}
