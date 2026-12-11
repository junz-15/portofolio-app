import crypto from 'node:crypto';
import { readOne, writeOne } from './store';

export const SESSION_COOKIE = 'adm_session';
export const FLAG_COOKIE = 'adm';
const SESSION_SECONDS = 60 * 60 * 2; // sesi berlaku 2 jam
const MAX_FAILS = 5;
const LOCK_MINUTES = [15, 60, 1440]; // makin sering salah, makin lama dikunci

export function sessionMaxAge() {
  return SESSION_SECONDS;
}

export function configured() {
  return /^\d{4}$/.test(process.env.ADMIN_PIN || '') && (process.env.SESSION_SECRET || '').length >= 16;
}

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();
const sign = (payload) => crypto.createHmac('sha256', process.env.SESSION_SECRET).update(payload).digest('base64url');

export function makeSession() {
  const exp = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  return exp + '.' + sign(exp);
}

export function verifySession(token) {
  if (!token || !configured()) return false;
  const [exp, mac] = String(token).split('.');
  if (!exp || !mac || !/^\d+$/.test(exp)) return false;
  if (Number(exp) < Date.now() / 1000) return false;
  const good = sign(exp);
  const a = Buffer.from(mac);
  const b = Buffer.from(good);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function isAuthed(request) {
  return verifySession(request.cookies.get(SESSION_COOKIE)?.value);
}

// Cegah permintaan lintas situs: asal permintaan harus sama dengan host kita.
export function sameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get('host');
  } catch (e) {
    return false;
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Cek PIN di server. Kunci berlaku untuk seluruh web (bukan per perangkat), jadi ganti IP tidak membantu penebak.
export async function checkPin(pin) {
  const state = (await readOne('auth_state')) || { fails: 0, level: 0, lockedUntil: 0 };
  const now = Date.now();
  if (state.lockedUntil > now) {
    const min = Math.ceil((state.lockedUntil - now) / 60000);
    return { ok: false, status: 429, message: 'Terkunci. Coba lagi dalam ' + formatMinutes(min) + '.' };
  }
  const match = crypto.timingSafeEqual(sha(pin), sha(process.env.ADMIN_PIN));
  if (match) {
    await writeOne('auth_state', { fails: 0, level: 0, lockedUntil: 0 });
    return { ok: true, status: 200 };
  }
  await sleep(500);
  const fails = (state.fails || 0) + 1;
  if (fails >= MAX_FAILS) {
    const level = Math.min((state.level || 0) + 1, LOCK_MINUTES.length);
    const minutes = LOCK_MINUTES[level - 1];
    await writeOne('auth_state', { fails: 0, level, lockedUntil: now + minutes * 60000 });
    return { ok: false, status: 429, message: 'Terkunci ' + formatMinutes(minutes) + ' karena 5 kali salah.' };
  }
  await writeOne('auth_state', { fails, level: state.level || 0, lockedUntil: 0 });
  return { ok: false, status: 401, message: 'PIN salah. Sisa ' + (MAX_FAILS - fails) + ' percobaan.' };
}

function formatMinutes(min) {
  if (min >= 1440) return '24 jam';
  if (min >= 60) return Math.round(min / 60) + ' jam';
  return min + ' menit';
}
