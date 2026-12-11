import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAuthed, sameOrigin } from '@/lib/auth';
import { writeOne } from '@/lib/store';
import { validate } from '@/lib/validate';

export const dynamic = 'force-dynamic';
const KEYS = new Set(['site', 'projects', 'certs', 'socials']);

export async function PUT(request, { params }) {
  if (!isAuthed(request)) return new NextResponse(null, { status: 404 });
  if (!sameOrigin(request)) return NextResponse.json({ message: 'Ditolak.' }, { status: 403 });
  const key = params.key;
  if (!KEYS.has(key)) return new NextResponse(null, { status: 404 });

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return NextResponse.json({ message: 'Permintaan tidak valid.' }, { status: 400 });
  }
  const clean = validate(key, body);
  if (clean === null) return NextResponse.json({ message: 'Isi tidak valid atau terlalu panjang.' }, { status: 400 });

  const saved = await writeOne(key, clean);
  if (!saved.ok) return NextResponse.json({ message: saved.message }, { status: 500 });
  revalidatePath('/');
  return NextResponse.json({ ok: true });
}
