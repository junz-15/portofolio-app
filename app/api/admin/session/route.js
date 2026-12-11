import { NextResponse } from 'next/server';
import { isAuthed } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// Tanpa sesi yang sah, rute ini pura-pura tidak ada.
export async function GET(request) {
  if (!isAuthed(request)) return new NextResponse(null, { status: 404 });
  return NextResponse.json({ ok: true });
}
