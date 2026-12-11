import { createClient } from '@supabase/supabase-js';

// Penyimpanan konten: Supabase kalau env tersedia, kalau tidak pakai memori (hanya untuk uji lokal).
let client = null;
const memory = new Map();

// Kunci rahasia Supabase (sb_secret_...). Nama lama SUPABASE_SERVICE_ROLE_KEY juga diterima.
function secretKey() {
  return process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '';
}

export function supabaseReady() {
  return Boolean(process.env.SUPABASE_URL && secretKey());
}

export function getClient() {
  if (!supabaseReady()) return null;
  if (!client) {
    client = createClient(process.env.SUPABASE_URL, secretKey(), {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (url, opts) => fetch(url, { ...opts, cache: 'no-store' }) }
    });
  }
  return client;
}

export async function readMany(keys) {
  const sb = getClient();
  if (!sb) {
    const out = {};
    keys.forEach((k) => { if (memory.has(k)) out[k] = memory.get(k); });
    return out;
  }
  const { data, error } = await sb.from('content').select('key,value').in('key', keys);
  if (error) {
    console.error('[store] gagal membaca:', error.message);
    return {};
  }
  const out = {};
  (data || []).forEach((row) => { out[row.key] = row.value; });
  return out;
}

export async function readOne(key) {
  const all = await readMany([key]);
  return all[key] ?? null;
}

export async function writeOne(key, value) {
  const sb = getClient();
  if (!sb) {
    memory.set(key, value);
    return { ok: true };
  }
  const { error } = await sb.from('content').upsert({ key, value, updated_at: new Date().toISOString() });
  if (error) {
    console.error('[store] gagal menulis:', error.message);
    return { ok: false, message: 'Database menolak penyimpanan. Cek tabel dan kunci Supabase.' };
  }
  return { ok: true };
}
