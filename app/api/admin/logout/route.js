import { NextResponse } from 'next/server';
import { FLAG_COOKIE, SESSION_COOKIE, sameOrigin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  if (!sameOrigin(request)) return NextResponse.json({ message: 'Ditolak.' }, { status: 403 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, '', { path: '/', maxAge: 0 });
  res.cookies.set(FLAG_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}
