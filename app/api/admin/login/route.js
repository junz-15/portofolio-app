import { NextResponse } from 'next/server';
import { FLAG_COOKIE, SESSION_COOKIE, checkPin, configured, makeSession, sameOrigin, sessionMaxAge } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  if (!sameOrigin(request)) return NextResponse.json({ message: 'Ditolak.' }, { status: 403 });
  if (!configured()) {
    return NextResponse.json({ message: 'Server belum dikonfigurasi (ADMIN_PIN dan SESSION_SECRET).' }, { status: 503 });
  }
  let pin = '';
  try {
    pin = String((await request.json()).pin || '');
  } catch (e) {
    return NextResponse.json({ message: 'Permintaan tidak valid.' }, { status: 400 });
  }
  if (!/^\d{4}$/.test(pin)) return NextResponse.json({ message: 'PIN harus 4 angka.' }, { status: 400 });

  const result = await checkPin(pin);
  if (!result.ok) return NextResponse.json({ message: result.message }, { status: result.status });

  const res = NextResponse.json({ ok: true });
  const secure = process.env.NODE_ENV === 'production';
  res.cookies.set(SESSION_COOKIE, makeSession(), { httpOnly: true, secure, sameSite: 'strict', path: '/', maxAge: sessionMaxAge() });
  // Penanda biasa (bukan rahasia) supaya pengunjung biasa tidak pernah memanggil rute admin.
  res.cookies.set(FLAG_COOKIE, '1', { httpOnly: false, secure, sameSite: 'strict', path: '/', maxAge: sessionMaxAge() });
  return res;
}
