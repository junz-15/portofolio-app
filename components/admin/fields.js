// Daftar tab dan isian di panel admin.
// kind: 'text' (default), 'textarea', 'image', 'pdf'. `hint` = catatan kecil di bawah label.

const SKILL_HINT = 'Satu baris per kemampuan. Format: kemampuan | tool, tool';

export const TABS = [
  ['profil', 'Profil'],
  ['foto', 'Foto'],
  ['proyek', 'Proyek'],
  ['sertifikat', 'Sertifikat'],
  ['kemampuan', 'Kemampuan'],
  ['kontak', 'Kontak'],
  ['medsos', 'Medsos'],
  ['cv', 'CV'],
  ['teks', 'Teks lain']
];

export const FIELDS = {
  proyek: [
    { key: 'title', label: 'Judul proyek' },
    { key: 'img', label: 'Screenshot proyek', kind: 'image', hint: 'JPG atau PNG. Otomatis diperkecil.' },
    { key: 'desc', label: 'Deskripsi singkat', kind: 'textarea' },
    { key: 'tech', label: 'Teknologi (pisahkan dengan koma)' },
    { key: 'masalah', label: 'Masalah yang diselesaikan' },
    { key: 'peran', label: 'Peran kamu' },
    { key: 'hasil', label: 'Hasil' },
    { key: 'url', label: 'Alamat demo (https://...)' }
  ],
  sertifikat: [
    { key: 'title', label: 'Nama sertifikat' },
    { key: 'img', label: 'Gambar sertifikat', kind: 'image', hint: 'JPG atau PNG. Otomatis diperkecil.' },
    { key: 'issuer', label: 'Penerbit' },
    { key: 'year', label: 'Tahun' },
    { key: 'cid', label: 'ID kredensial' },
    { key: 'url', label: 'Tautan kredensial (https://...)' }
  ],
  foto: [
    { key: 'photoHero', label: 'Foto di kartu ID (bagian atas)', kind: 'image', hint: 'Paling bagus berbentuk kotak.' },
    { key: 'photoAbout', label: 'Foto di bagian Tentang', kind: 'image', hint: 'Paling bagus berbentuk potret (4:5).' },
    {
      key: 'photoPhone',
      label: 'Gambar di mockup HP (bagian Kontak)',
      kind: 'image',
      hint: 'Paling bagus berbentuk potret (9:16).'
    },
    { key: 'avatar', label: 'Avatar di bagian Kontak', kind: 'image', hint: 'Paling bagus berbentuk kotak.' }
  ],
  profil: [
    { key: 'name', label: 'Nama' },
    { key: 'kana', label: 'Nama dalam katakana (hiasan)' },
    { key: 'jurusan', label: 'Jurusan' },
    { key: 'univ', label: 'Universitas' },
    { key: 'semester', label: 'Semester' },
    { key: 'masuk', label: 'Tahun masuk' },
    { key: 'status', label: 'Teks status di bagian atas' },
    { key: 'heroLine', label: 'Kalimat setelah semester', kind: 'textarea' },
    { key: 'about', label: 'Paragraf tentang kamu', kind: 'textarea' },
    {
      key: 'exp',
      label: 'Pengalaman dan organisasi',
      kind: 'textarea',
      hint: 'Satu baris per item. Format: periode | peran di organisasi'
    },
    { key: 'tools', label: 'Tools (pisahkan dengan koma)' },
    { key: 's1', label: 'Angka proyek' },
    { key: 's2', label: 'Angka organisasi' },
    { key: 's3', label: 'Angka sertifikat' }
  ],
  kemampuan: [
    { key: 'skillIntro', label: 'Kalimat pengantar', kind: 'textarea' },
    { key: 'g1', label: 'Judul bidang 1' },
    { key: 'g1rows', label: 'Isi bidang 1', kind: 'textarea', hint: SKILL_HINT },
    { key: 'g2', label: 'Judul bidang 2' },
    { key: 'g2rows', label: 'Isi bidang 2', kind: 'textarea', hint: SKILL_HINT }
  ],
  kontak: [
    { key: 'ig', label: 'Instagram (username)' },
    { key: 'linkedin', label: 'LinkedIn (username atau tautan)' },
    { key: 'github', label: 'GitHub (username)' },
    { key: 'wa', label: 'Nomor WhatsApp' },
    { key: 'email', label: 'Email' },
    { key: 'platform', label: 'Teks platform lain' }
  ],
  medsos: [
    { key: 'label', label: 'Nama platform (mis. TikTok, YouTube, X)' },
    { key: 'url', label: 'Tautan profil (https://...)' }
  ],
  cv: [
    {
      key: 'cvUrl',
      label: 'File CV (PDF)',
      kind: 'pdf',
      hint: 'PDF, maksimal 4 MB. Setelah diunggah, tombol Unduh CV muncul di web.'
    }
  ],
  teks: [
    { key: 'projIntro', label: 'Pengantar bagian proyek', kind: 'textarea' },
    { key: 'certIntro', label: 'Pengantar bagian sertifikat', kind: 'textarea' },
    { key: 'closing', label: 'Judul penutup' },
    { key: 'contactLine', label: 'Kalimat di bagian kontak', kind: 'textarea' }
  ]
};
