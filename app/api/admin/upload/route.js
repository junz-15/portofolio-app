import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { isAuthed, sameOrigin } from '@/lib/auth';
import { getClient } from '@/lib/store';

export const dynamic = 'force-dynamic';
const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' };
const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(request) {
  if (!isAuthed(request)) return new NextResponse(null, { status: 404 });
  if (!sameOrigin(request)) return NextResponse.json({ message: 'Ditolak.' }, { status: 403 });
  const sb = getClient();
  if (!sb) return NextResponse.json({ message: 'Penyimpanan file belum tersambung (cek env Supabase).' }, { status: 503 });

  let file;
  try {
    file = (await request.formData()).get('file');
  } catch (e) {
    return NextResponse.json({ message: 'Permintaan tidak valid.' }, { status: 400 });
  }
  if (!file || typeof file === 'string') return NextResponse.json({ message: 'File tidak ditemukan.' }, { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return NextResponse.json({ message: 'Hanya JPG, PNG, WebP, atau PDF.' }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ message: 'File maksimal 4 MB.' }, { status: 400 });

  const bytes = Buffer.from(await file.arrayBuffer());
  if (ext === 'pdf' && bytes.subarray(0, 5).toString('latin1') !== '%PDF-') {
    return NextResponse.json({ message: 'File itu bukan PDF yang valid.' }, { status: 400 });
  }
  const path = 'u/' + Date.now() + '-' + crypto.randomBytes(5).toString('hex') + '.' + ext;
  const { error } = await sb.storage.from('portfolio').upload(path, bytes, { contentType: file.type, cacheControl: '31536000' });
  if (error) {
    console.error('[upload]', error.message);
    return NextResponse.json({ message: 'Unggah ke penyimpanan gagal. Cek bucket "portfolio" (untuk PDF, pastikan tipe application/pdf diizinkan).' }, { status: 500 });
  }
  const { data } = sb.storage.from('portfolio').getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl });
}
