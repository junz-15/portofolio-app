// Fungsi kecil untuk mengolah teks isi web (murni, tanpa efek samping).

export const trim = (v) => String(v || '').trim();
export const pad2 = (n) => String(n).padStart(2, '0');
export const isHttpUrl = (u) => /^https?:\/\//.test(u || '');

/** Pecah teks per baris, buang baris kosong. */
export const toLines = (text) =>
  String(text || '')
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean);

/** Pecah teks dipisah koma, buang item kosong. */
export const toList = (text) =>
  String(text || '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);

/** Huruf pertama nama, untuk logo bulat. */
export const initialOf = (name) => (trim(name).charAt(0) || 'F').toUpperCase();

/** "2023 - 2024 | Ketua | Himpunan" -> { when, role } */
export function parseExperience(text) {
  return toLines(text).map((line) => {
    const i = line.indexOf('|');
    return i < 0 ? { when: '', role: line } : { when: line.slice(0, i).trim(), role: line.slice(i + 1).trim() };
  });
}

/** "Web | HTML, CSS" -> { name, tools } */
export function parseSkillRows(text) {
  return toLines(text).map((line) => {
    const k = line.indexOf('|');
    return {
      name: k < 0 ? line : line.slice(0, k).trim(),
      tools: k < 0 ? '' : toList(line.slice(k + 1)).join(' · ')
    };
  });
}

const okHandle = (v) => /^[A-Za-z0-9._-]+$/.test(v);

/** Tautan kontak dari isian site. Kalau isiannya tidak valid, arahkan ke bagian #kontak. */
export function socialLinks(site) {
  const ig = trim(site.ig).replace(/^@/, '');
  const gh = trim(site.github);
  const li = trim(site.linkedin);
  const wa = trim(site.wa).replace(/\D/g, '');
  const mail = trim(site.email);
  return {
    instagram: okHandle(ig) ? 'https://instagram.com/' + ig : '#kontak',
    github: okHandle(gh) ? 'https://github.com/' + gh : '#kontak',
    linkedin: isHttpUrl(li) ? li : okHandle(li) ? 'https://linkedin.com/in/' + li : '#kontak',
    whatsapp: wa.length >= 8 ? 'https://wa.me/' + wa : '#kontak',
    email: /^[^\s@\[\]]+@[^\s@\[\]]+\.[^\s@\[\]]+$/.test(mail) ? 'mailto:' + mail : '#kontak'
  };
}
