// Isi awal web. Dipakai saat database masih kosong atau belum tersambung.
export const DEFAULT_PROJECTS = [1, 2, 3, 4].map((n) => ({
      id: n,
      title: '[Nama Proyek ' + n + ']',
      desc: '[Dua kalimat: proyek apa ini (tugas kuliah, personal, atau lomba) dan untuk siapa.]',
      tech: '[Tech 1], [Tech 2], [Tech 3]',
      masalah: '[Satu kalimat masalah yang diselesaikan]',
      peran: '[Peran kamu: sendiri atau tim, dan tugasmu]',
      hasil: '[Hasil: nilai, juara lomba, jumlah pengguna, atau pelajaran]',
      url: '[proyek-' + n + '.com]',
      img: ''
    }));

export const DEFAULT_CERTS = [1, 2, 3, 4].map((n) => ({
      id: n,
      title: '[Nama Sertifikat ' + n + ']',
      issuer: '[Penerbit]',
      year: '[Tahun]',
      cid: '[ID kredensial]',
      url: '',
      img: ''
    }));

export const DEFAULT_SITE = {
      name: 'Fazli',
      photoHero: '',
      photoAbout: '',
      photoPhone: '',
      cvUrl: '',
      avatar: '',
      kana: 'ファズリ',
      jurusan: '[jurusan]',
      univ: '[Universitas]',
      semester: '[0]',
      masuk: '[Tahun masuk]',
      status: 'Terbuka untuk magang & freelance',
      heroLine: '[Satu kalimat: bidang yang kamu dalami dan peluang yang kamu cari.]',
      about: '[Paragraf 3-4 kalimat: kamu mahasiswa semester berapa di jurusan apa, apa yang sedang kamu pelajari, proyek yang paling kamu banggakan, dan peluang yang kamu cari: magang, freelance, atau kolaborasi.]',
      exp: '[Tahun - Tahun] | [Peran] di [Organisasi / Magang / Kepanitiaan]\n[Tahun - Tahun] | [Peran] di [Organisasi / Magang / Kepanitiaan]',
      tools: '[Tool 1], [Tool 2], [Tool 3], [Tool 4]',
      s1: '[00]+',
      s2: '[0]',
      s3: '[00]',
      skillIntro: '[Satu kalimat: bidang yang kamu pelajari dan alat yang kamu kuasai saat ini.]',
      g1: '[Bidang 1]:',
      g1rows: '[Kemampuan 1] | [Tool], [Tool]\n[Kemampuan 2] | [Tool], [Tool]\n[Kemampuan 3] | [Tool]',
      g2: '[Bidang 2]:',
      g2rows: '[Kemampuan 4] | [Tool], [Tool]\n[Kemampuan 5] | [Tool]\n[Kemampuan 6] | [Tool], [Tool]',
      ig: '@[username]',
      linkedin: '[Nama LinkedIn]',
      github: '[username GitHub]',
      wa: '[+62 ...]',
      email: 'email@kamu.com',
      platform: '[Platform portofolio]: karya lainnya',
      projIntro: 'Klik kartu di samping atau pakai panah untuk memutar. Boleh proyek kuliah, personal, atau lomba, asal kamu jelaskan peran dan hasilnya.',
      certIntro: 'Pilih yang relevan dengan bidang yang kamu incar. Sertifikat kuliah, pelatihan, atau lomba boleh masuk, urutkan dari yang paling kuat.',
      closing: 'Terima kasih!',
      contactLine: 'Terbuka untuk magang, freelance, dan kolaborasi. Temukan saya di media sosial atau kirim pesan langsung.'
    };
