// Unggah file dari browser ke /api/admin/upload.
// Gambar diperkecil dulu (maks. 1600 px) supaya muat di batas Vercel (~4,5 MB per permintaan).

export class UploadError extends Error {
  constructor(message, { expired = false } = {}) {
    super(message);
    this.expired = expired;
  }
}

async function post(blob, filename) {
  const body = new FormData();
  body.append('file', blob, filename);
  let res;
  try {
    res = await fetch('/api/admin/upload', { method: 'POST', body });
  } catch {
    throw new UploadError('Unggah gagal. Cek koneksi internet.');
  }
  const json = await res.json().catch(() => ({}));
  if (res.status === 401 || res.status === 404) throw new UploadError('Sesi habis.', { expired: true });
  if (!res.ok || !json.url) throw new UploadError(json.message || 'Unggah gagal.');
  return json.url;
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, url });
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new UploadError('Gambar tidak bisa dibuka.'));
    };
    img.src = url;
  });
}

const toBlob = (canvas, type, quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality));

// Coba WebP dulu, lalu JPEG, lalu JPEG lebih kecil, sampai ukurannya di bawah batas.
const ATTEMPTS = [
  ['image/webp', 0.85, 1600],
  ['image/jpeg', 0.82, 1600],
  ['image/jpeg', 0.7, 1100]
];
const MAX_IMAGE_BYTES = 3500000;
const MAX_PDF_BYTES = 4000000;

export async function uploadImage(file) {
  if (!/^image\//.test(file.type)) throw new UploadError('File itu bukan gambar.');
  const { img, url } = await loadImage(file);
  try {
    for (const [type, quality, max] of ATTEMPTS) {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const blob = await toBlob(canvas, type, quality);
      const supported = blob && !(type === 'image/webp' && blob.type !== 'image/webp');
      if (supported && blob.size <= MAX_IMAGE_BYTES) return post(blob, 'img');
    }
    throw new UploadError('Gambar terlalu besar. Pilih yang lebih kecil.');
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function uploadPdf(file) {
  if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) throw new UploadError('File itu bukan PDF.');
  if (file.size > MAX_PDF_BYTES) throw new UploadError('PDF terlalu besar (maks. 4 MB). Kecilkan dulu ukurannya.');
  return post(new Blob([file], { type: 'application/pdf' }), 'cv.pdf');
}
