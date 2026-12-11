import { DEFAULT_SITE, DEFAULT_PROJECTS, DEFAULT_CERTS } from '../lib/defaults';
import { DCLogic } from './useDC';

export class Component extends DCLogic {
  constructor(props) {
    super(props);
    const i = (props && props.initial) || {};
    this.state = {
      site: i.site || DEFAULT_SITE,
      projects: i.projects || DEFAULT_PROJECTS,
      certs: i.certs || DEFAULT_CERTS
    };
    this._t = {};
    this._dirty = {};
  }
  didMount() {
    try {
      if (typeof document !== 'undefined' && /(?:^|; )adm=1/.test(document.cookie)) {
        fetch('/api/admin/session', { cache: 'no-store' })
          .then((r) => {
            if (r.ok) this.setState({ authed: true });
            else document.cookie = 'adm=; Max-Age=0; Path=/';
          })
          .catch(() => {});
      }
    } catch (e) { /* diabaikan */ }
  }
  pickNav(i) {
    this.setState({ nav: i });
    try {
      const el = document.querySelector('nav.nv');
      if (el) el.scrollTo({ left: Math.max(0, i * 96 - 60), behavior: 'smooth' });
    } catch (e) { /* diabaikan */ }
  }
  persist(key) {
    clearTimeout(this._t[key]);
    this._dirty[key] = true;
    this.setState({ saveStatus: 'Menyimpan…', saveKind: 'busy' });
    this._t[key] = setTimeout(async () => {
      const st = this.state;
      const body = key === 'site' ? st.site : key === 'projects' ? st.projects : st.certs;
      try {
        const r = await fetch('/api/admin/content/' + key, {
          method: 'PUT',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body)
        });
        if (r.ok) { delete this._dirty[key]; this.setState({ saveStatus: 'Tersimpan ke database.', saveKind: 'ok' }); return; }
        if (r.status === 401 || r.status === 404) {
          this.setState({ authed: false, view: 'pin', pin: '', pinMsg: 'Sesi habis. Masuk lagi, perubahanmu akan disimpan.', saveStatus: 'Sesi habis. Masuk lagi dengan PIN.', saveKind: 'err' });
          return;
        }
        const j = await r.json().catch(() => ({}));
        this.setState({ saveStatus: j.message || 'Gagal menyimpan.', saveKind: 'err' });
      } catch (e) {
        this.setState({ saveStatus: 'Gagal menyimpan. Cek koneksi internet.', saveKind: 'err' });
      }
    }, key === 'site' ? 700 : 0);
  }
  async login(p) {
    this.setState({ pin: p, pinBusy: true, pinMsg: '' });
    try {
      const r = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ pin: p })
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok) {
        this.setState({ authed: true, view: 'panel', pin: '', pinBusy: false, pinMsg: '', shake: '', saveStatus: 'Kamu masuk sebagai admin.', saveKind: 'ok' });
        Object.keys(this._dirty).forEach((k) => this.persist(k));
        return;
      }
      const f = (this.state.fails || 0) + 1;
      this.setState({ pin: '', pinBusy: false, fails: f, shake: f % 2 ? 'sh1' : 'sh2', pinMsg: j.message || 'PIN salah.' });
    } catch (e) {
      this.setState({ pin: '', pinBusy: false, pinMsg: 'Tidak bisa terhubung ke server.' });
    }
  }
  renderVals() {
    const s = this.state || {};
    const PIN_LEN = 4;
    const site = Object.assign({}, DEFAULT_SITE, s.site || {});
    const P = s.projects || DEFAULT_PROJECTS;
    const C = s.certs || DEFAULT_CERTS;
    const N = P.length;
    const a = Math.max(0, Math.min(s.active || 0, N - 1));
    const n = s.nav != null ? s.nav : -1;
    const view = s.view || 'none';
    const tab = s.tab || 'profil';
    const form = s.form || {};
    const pin = s.pin || '';
    const cur = N ? P[a] : null;
    const pad = (x) => String(x).padStart(2, '0');
    const lines = (t) => String(t || '').split('\n').map((x) => x.trim()).filter(Boolean);
    const list = (t) => String(t || '').split(',').map((x) => x.trim()).filter(Boolean);
    const trim = (v) => String(v || '').trim();
    const okHandle = (v) => /^[A-Za-z0-9._-]+$/.test(v);

    const TABS = [['profil', 'Profil'], ['foto', 'Foto'], ['proyek', 'Proyek'], ['sertifikat', 'Sertifikat'], ['kemampuan', 'Kemampuan'], ['kontak', 'Kontak'], ['cv', 'CV'], ['teks', 'Teks lain']];
    const SKILL_HINT = 'Satu baris per kemampuan. Format: kemampuan | tool, tool';
    const DEFS = {
      proyek: [['title', 'Judul proyek'], ['img', 'Screenshot proyek', 'i', 'JPG atau PNG. Otomatis diperkecil.'], ['desc', 'Deskripsi singkat', 'm'], ['tech', 'Teknologi (pisahkan dengan koma)'], ['masalah', 'Masalah yang diselesaikan'], ['peran', 'Peran kamu'], ['hasil', 'Hasil'], ['url', 'Alamat demo (https://...)']],
      sertifikat: [['title', 'Nama sertifikat'], ['img', 'Gambar sertifikat', 'i', 'JPG atau PNG. Otomatis diperkecil.'], ['issuer', 'Penerbit'], ['year', 'Tahun'], ['cid', 'ID kredensial'], ['url', 'Tautan kredensial (https://...)']],
      foto: [['photoHero', 'Foto di kartu ID (bagian atas)', 'i', 'Paling bagus berbentuk kotak.'], ['photoAbout', 'Foto di bagian Tentang', 'i', 'Paling bagus berbentuk potret (4:5).'], ['photoPhone', 'Gambar di mockup HP (bagian Kontak)', 'i', 'Paling bagus berbentuk potret (9:16).'], ['avatar', 'Avatar di bagian Kontak', 'i', 'Paling bagus berbentuk kotak.']],
      profil: [['name', 'Nama'], ['kana', 'Nama dalam katakana (hiasan)'], ['jurusan', 'Jurusan'], ['univ', 'Universitas'], ['semester', 'Semester'], ['masuk', 'Tahun masuk'], ['status', 'Teks status di bagian atas'], ['heroLine', 'Kalimat setelah semester', 'm'], ['about', 'Paragraf tentang kamu', 'm'], ['exp', 'Pengalaman dan organisasi', 'm', 'Satu baris per item. Format: periode | peran di organisasi'], ['tools', 'Tools (pisahkan dengan koma)'], ['s1', 'Angka proyek'], ['s2', 'Angka organisasi'], ['s3', 'Angka sertifikat']],
      kemampuan: [['skillIntro', 'Kalimat pengantar', 'm'], ['g1', 'Judul bidang 1'], ['g1rows', 'Isi bidang 1', 'm', SKILL_HINT], ['g2', 'Judul bidang 2'], ['g2rows', 'Isi bidang 2', 'm', SKILL_HINT]],
      cv: [['cvUrl', 'File CV (PDF)', 'p', 'PDF, maksimal 4 MB. Setelah diunggah, tombol Unduh CV muncul di web.']],
      kontak: [['ig', 'Instagram (username)'], ['linkedin', 'LinkedIn (username atau tautan)'], ['github', 'GitHub (username)'], ['wa', 'Nomor WhatsApp'], ['email', 'Email'], ['platform', 'Teks platform lain']],
      teks: [['projIntro', 'Pengantar bagian proyek', 'm'], ['certIntro', 'Pengantar bagian sertifikat', 'm'], ['closing', 'Judul penutup'], ['contactLine', 'Kalimat di bagian kontak', 'm']]
    };
    const isList = tab === 'proyek' || tab === 'sertifikat';
    const coll = tab === 'proyek' ? P : C;
    const collKey = tab === 'proyek' ? 'projects' : 'certs';
    const defs = DEFS[tab];

    const setVal = (k, v) => {
      const st = this.state || {};
      if (isList) this.setState({ form: Object.assign({}, st.form || {}, { [k]: v }), formMsg: '' });
      else { this.setState({ site: Object.assign({}, st.site || {}, { [k]: v }) }); this.persist('site'); }
    };
    const onFile = (k) => (e) => {
      const file = e && e.target && e.target.files ? e.target.files[0] : null;
      if (!file) return;
      const fail = (m) => this.setState({ saveStatus: m, saveKind: 'err', formMsg: m, formOk: false });
      if (!/^image\//.test(file.type)) { fail('File itu bukan gambar.'); return; }
      this.setState({ saveStatus: 'Mengunggah gambar…', saveKind: 'busy' });
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onerror = () => { URL.revokeObjectURL(url); fail('Gambar tidak bisa dibuka.'); };
      im.onload = () => {
        const tries = [['image/webp', 0.85, 1600], ['image/jpeg', 0.82, 1600], ['image/jpeg', 0.7, 1100]];
        const attempt = (i) => {
          if (i >= tries.length) { URL.revokeObjectURL(url); fail('Gambar terlalu besar. Pilih yang lebih kecil.'); return; }
          const [type, q, max] = tries[i];
          const sc = Math.min(1, max / Math.max(im.width, im.height));
          const cv = document.createElement('canvas');
          cv.width = Math.max(1, Math.round(im.width * sc));
          cv.height = Math.max(1, Math.round(im.height * sc));
          cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
          cv.toBlob(async (blob) => {
            if (!blob || blob.size > 3500000 || (type === 'image/webp' && blob.type !== 'image/webp')) { attempt(i + 1); return; }
            URL.revokeObjectURL(url);
            try {
              const fd = new FormData();
              fd.append('file', blob, 'img');
              const r = await fetch('/api/admin/upload', { method: 'POST', body: fd });
              const j = await r.json().catch(() => ({}));
              if (r.status === 401 || r.status === 404) { this.setState({ authed: false, view: 'pin', pin: '', pinMsg: 'Sesi habis. Masuk lagi.' }); return; }
              if (!r.ok || !j.url) { fail(j.message || 'Unggah gagal.'); return; }
              setVal(k, j.url);
              this.setState({ saveStatus: 'Gambar terunggah.', saveKind: 'ok' });
            } catch (err) { fail('Unggah gagal. Cek koneksi internet.'); }
          }, type, q);
        };
        attempt(0);
      };
      im.src = url;
    };
    const onPdf = (k) => async (e) => {
      const file = e && e.target && e.target.files ? e.target.files[0] : null;
      if (!file) return;
      const fail = (m) => this.setState({ saveStatus: m, saveKind: 'err', formMsg: m, formOk: false });
      if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) { fail('File itu bukan PDF.'); return; }
      if (file.size > 4000000) { fail('PDF terlalu besar (maks. 4 MB). Kecilkan dulu ukurannya.'); return; }
      this.setState({ saveStatus: 'Mengunggah CV…', saveKind: 'busy' });
      try {
        const fd = new FormData();
        fd.append('file', new Blob([file], { type: 'application/pdf' }), 'cv.pdf');
        const r = await fetch('/api/admin/upload', { method: 'POST', body: fd });
        const j = await r.json().catch(() => ({}));
        if (r.status === 401 || r.status === 404) { this.setState({ authed: false, view: 'pin', pin: '', pinMsg: 'Sesi habis. Masuk lagi.' }); return; }
        if (!r.ok || !j.url) { fail(j.message || 'Unggah gagal.'); return; }
        setVal(k, j.url);
        this.setState({ saveStatus: 'CV terunggah.', saveKind: 'ok' });
      } catch (err) { fail('Unggah gagal. Cek koneksi internet.'); }
    };
    const setField = (k) => (e) => {
      const v = e && e.target ? e.target.value : '';
      const st = this.state || {};
      if (isList) this.setState({ form: Object.assign({}, st.form || {}, { [k]: v }), formMsg: '' });
      else { this.setState({ site: Object.assign({}, st.site || {}, { [k]: v }) }); this.persist('site'); }
    };

    const press = (d) => () => {
      const st = this.state || {};
      if (st.pinBusy) return;
      const p = (st.pin || '') + d;
      if (p.length < PIN_LEN) { this.setState({ pin: p, pinMsg: '', shake: '' }); return; }
      this.login(p);
    };

    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => ({
      label: d, press: press(d), off: !!s.pinBusy, fs: '22px', fam: "'Sora',sans-serif"
    }));
    keys.push({ label: 'Batal', press: () => this.setState({ view: 'none', pin: '', shake: '' }), off: false, fs: '14px', fam: "'Inter',system-ui,sans-serif" });
    keys.push({ label: '0', press: press('0'), off: !!s.pinBusy, fs: '22px', fam: "'Sora',sans-serif" });
    keys.push({ label: 'Hapus', press: () => this.setState({ pin: ((this.state && this.state.pin) || '').slice(0, -1), pinMsg: '' }), off: !!s.pinBusy, fs: '14px', fam: "'Inter',system-ui,sans-serif" });

    const editing = s.editId != null && isList;

    // tautan kontak
    const ig = trim(site.ig).replace(/^@/, '');
    const gh = trim(site.github);
    const li = trim(site.linkedin);
    const waDigits = trim(site.wa).replace(/\D/g, '');
    const mail = trim(site.email);

    const out = {
      accent: this.props.accent ?? '#4C7DFF',
      site: site,
      cvUrl: site.cvUrl || '',
      hasCv: !!site.cvUrl,
      hasPh0: !!site.photoHero,
      hasPh1: !!site.photoAbout,
      hasPh2: !!site.photoPhone,
      hasPh3: !!site.avatar,
      initial: (trim(site.name).charAt(0) || 'F').toUpperCase(),
      nameUp: trim(site.name).toUpperCase(),
      copyright: '© 2026 ' + trim(site.name),
      heroLead: 'Saya ' + trim(site.name) + ', mahasiswa ' + trim(site.jurusan) + ' yang bikin ide jadi ',
      heroSub: 'Mahasiswa semester ' + trim(site.semester) + ' di ' + trim(site.univ) + '. ' + trim(site.heroLine),
      idRole: 'Mahasiswa ' + trim(site.jurusan),
      eduWhen: trim(site.masuk) + ' - sekarang',
      eduLine: trim(site.jurusan) + ', ' + trim(site.univ) + ' · Semester ' + trim(site.semester),
      expRows: lines(site.exp).map((l) => {
        const i = l.indexOf('|');
        return i < 0 ? { when: '', role: l } : { when: l.slice(0, i).trim(), role: l.slice(i + 1).trim() };
      }),
      toolChips: list(site.tools).map((x) => ({ n: x })),
      g1rows: lines(site.g1rows).map((l, i, arr) => {
        const k = l.indexOf('|');
        const tl = k < 0 ? '' : list(l.slice(k + 1)).join(' · ');
        return { name: k < 0 ? l : l.slice(0, k).trim(), tools: tl, hasTools: !!tl, bb: i === arr.length - 1 ? 'none' : '1px solid rgba(255,255,255,.12)' };
      }),
      g2rows: lines(site.g2rows).map((l, i, arr) => {
        const k = l.indexOf('|');
        const tl = k < 0 ? '' : list(l.slice(k + 1)).join(' · ');
        return { name: k < 0 ? l : l.slice(0, k).trim(), tools: tl, hasTools: !!tl, bb: i === arr.length - 1 ? 'none' : '1px solid rgba(255,255,255,.12)' };
      }),
      certCards: C.map((c) => ({
        title: c.title,
        issuer: c.issuer,
        year: c.year,
        cidLine: 'ID: ' + (c.cid || '-'),
        img: c.img || '',
        hasImg: !!c.img,
        noImg: !c.img,
        href: /^https?:\/\//.test(c.url || '') ? c.url : '#sertifikat'
      })),
      lkIg: okHandle(ig) ? 'https://instagram.com/' + ig : '#kontak',
      lkGh: okHandle(gh) ? 'https://github.com/' + gh : '#kontak',
      lkLi: /^https?:\/\//.test(li) ? li : okHandle(li) ? 'https://linkedin.com/in/' + li : '#kontak',
      lkWa: waDigits.length >= 8 ? 'https://wa.me/' + waDigits : '#kontak',
      lkMail: /^[^\s@\[\]]+@[^\s@\[\]]+\.[^\s@\[\]]+$/.test(mail) ? 'mailto:' + mail : '#kontak',

      navX: Math.max(n, 0) * 100 + '%',
      navOp: n < 0 ? 0 : 1,
      goTop: () => this.pickNav(-1),
      tapLogo: () => {
        const st = this.state || {};
        const now = Date.now();
        const c = now - (st.tapAt || 0) < 1800 ? (st.tapN || 0) + 1 : 1;
        if (c >= 2) this.setState({ tapN: 0, tapAt: 0, nav: -1, view: st.authed ? 'panel' : 'pin', pin: '', shake: '', pinMsg: '' });
        else this.setState({ tapN: c, tapAt: now, nav: -1 });
      },
      pickNav0: () => this.pickNav(0),
      pickNav1: () => this.pickNav(1),
      pickNav2: () => this.pickNav(2),
      pickNav3: () => this.pickNav(3),
      pickNav4: () => this.pickNav(4),

      counter: N ? pad(a + 1) + ' / ' + pad(N) : '',
      prev: () => this.setState({ active: Math.max(0, a - 1) }),
      next: () => this.setState({ active: Math.min(N - 1, a + 1) }),
      prevOff: a === 0,
      nextOff: a >= N - 1,
      prevOp: a === 0 ? 0.35 : 1,
      nextOp: a >= N - 1 ? 0.35 : 1,
      empty: N === 0,
      dots: P.map((p, i) => ({
        label: 'Proyek ' + (i + 1),
        pick: () => this.setState({ active: i }),
        w: i === a ? '28px' : '8px',
        bg: i === a ? '#08080C' : '#B9B5A8'
      })),
      cards: P.map((p, i) => {
        const d = i - a;
        const ad = Math.abs(d);
        return {
          t: 'translate(-50%, -50%) translateX(' + d * 58 + '%) translateZ(' + (-Math.min(ad, 3) * 180) + 'px) rotateY(' + (-Math.max(-2, Math.min(2, d)) * 34) + 'deg)',
          o: ad === 0 ? 1 : ad === 1 ? 0.62 : ad === 2 ? 0.28 : 0,
          z: 10 - ad,
          pe: ad === 0 || ad > 2 ? 'none' : 'auto',
          pick: () => this.setState({ active: i }),
          label: 'Pilih ' + p.title,
          title: p.title,
          url: p.url,
          img: p.img || '',
          hasImg: !!p.img,
          noImg: !p.img
        };
      }),

      hasCur: !!cur,
      upCls: a % 2 ? 'up2' : 'up',
      curNum: pad(a + 1),
      curTitle: cur ? cur.title : '',
      curDesc: cur ? cur.desc : '',
      curMasalah: cur ? cur.masalah : '',
      curPeran: cur ? cur.peran : '',
      curHasil: cur ? cur.hasil : '',
      curHref: cur && /^https?:\/\//.test(cur.url || '') ? cur.url : '#proyek',
      curTech: cur ? list(cur.tech).map((x) => ({ n: x })) : [],

      showBadge: !!s.authed && view === 'none',
      showPin: view === 'pin',
      showPanel: view === 'panel',
      openPanel: () => this.setState({ view: 'panel' }),
      closeView: () => this.setState({ view: 'none', pin: '', shake: '' }),
      logout: () => {
        fetch('/api/admin/logout', { method: 'POST' }).catch(() => {});
        this.setState({ authed: false, view: 'none', form: {}, editId: null, formMsg: '', delId: null, saveStatus: '' });
      },
      shake: s.shake || '',
      pinMsg: s.pinMsg || '',
      pinDots: Array.from({ length: PIN_LEN }, (_, i) => ({
        bg: i < pin.length ? 'var(--ac)' : 'transparent',
        bd: i < pin.length ? 'var(--ac)' : 'rgba(255,255,255,.45)'
      })),
      keys: keys,

      tabs: TABS.map((t) => ({
        label: t[1],
        on: tab === t[0],
        bg: tab === t[0] ? 'var(--ac)' : 'transparent',
        fg: tab === t[0] ? '#08080C' : '#F2F2EA',
        bd: tab === t[0] ? 'var(--ac)' : '#34344A',
        pick: () => this.setState({ tab: t[0], form: {}, editId: null, delId: null, formMsg: '' })
      })),
      showList: isList,
      showSiteNote: !isList,
      listHeading: (tab === 'proyek' ? 'Proyek' : 'Sertifikat') + ' (' + coll.length + ')',
      listEmpty: coll.length === 0,
      rows: coll.map((p, i) => {
        const conf = s.delId === p.id;
        return {
          num: pad(i + 1),
          title: p.title,
          bd: s.editId === p.id ? 'var(--ac)' : '#25252F',
          editLabel: 'Edit ' + p.title,
          delAria: (conf ? 'Konfirmasi hapus ' : 'Hapus ') + p.title,
          delLabel: conf ? 'Yakin?' : 'Hapus',
          delBd: conf ? '#FF6B7A' : '#34344A',
          delBg: conf ? '#4A1620' : 'transparent',
          edit: () => {
            const f = {};
            DEFS[tab].forEach((d) => { f[d[0]] = p[d[0]] || ''; });
            this.setState({ editId: p.id, delId: null, formMsg: '', form: f });
            if (tab === 'proyek') this.setState({ active: i });
          },
          del: () => {
            const st = this.state || {};
            if (st.delId !== p.id) { this.setState({ delId: p.id }); return; }
            const rest = coll.filter((x) => x.id !== p.id);
            const wasEditing = st.editId === p.id;
            const next = {
              delId: null,
              editId: wasEditing ? null : st.editId,
              form: wasEditing ? {} : st.form,
              formMsg: 'Dihapus.',
              formOk: true,
              [collKey]: rest
            };
            if (tab === 'proyek') next.active = Math.max(0, Math.min(a, rest.length - 1));
            this.setState(next);
            this.persist(collKey);
          }
        };
      }),

      fields: defs.map((d) => ({
        id: 'fld-' + d[0],
        label: d[1],
        hint: d[3] || '',
        hasHint: !!d[3],
        multi: d[2] === 'm',
        single: d[2] !== 'm' && d[2] !== 'i' && d[2] !== 'p',
        isImg: d[2] === 'i',
        isPdf: d[2] === 'p',
        hasVal: !!(isList ? form[d[0]] : site[d[0]]),
        onFile: d[2] === 'p' ? onPdf(d[0]) : onFile(d[0]),
        clear: () => setVal(d[0], ''),
        rows: d[0] === 'exp' || d[0] === 'g1rows' || d[0] === 'g2rows' ? 4 : 3,
        val: isList ? (form[d[0]] || '') : (site[d[0]] == null ? '' : site[d[0]]),
        on: setField(d[0])
      })),
      editing: editing,
      formHeading: (editing ? 'Edit ' : 'Tambah ') + (tab === 'proyek' ? 'proyek' : 'sertifikat'),
      saveLabel: editing ? 'Simpan perubahan' : 'Tambah',
      formMsg: s.formMsg || '',
      formMsgColor: s.formOk ? '#7EE0A0' : '#FF9A9A',
      cancelEdit: () => this.setState({ editId: null, form: {}, formMsg: '' }),
      saveStatus: s.saveStatus || 'Perubahan tersimpan otomatis ke database.',
      saveColor: s.saveKind === 'err' ? '#FF9A9A' : s.saveKind === 'ok' ? '#7EE0A0' : '#A4A6B8',
      save: () => {
        const st = this.state || {};
        const f = st.form || {};
        if (!trim(f.title)) { this.setState({ formMsg: 'Judul wajib diisi.', formOk: false }); return; }
        const item = { id: st.editId != null ? st.editId : Date.now() };
        DEFS[tab].forEach((d) => { item[d[0]] = trim(f[d[0]]); });
        if (st.editId != null) {
          this.setState({ [collKey]: coll.map((x) => (x.id === st.editId ? item : x)), editId: null, form: {}, formMsg: 'Perubahan disimpan.', formOk: true, delId: null });
        } else {
          const next = { [collKey]: coll.concat([item]), form: {}, formMsg: 'Ditambahkan.', formOk: true, delId: null };
          if (tab === 'proyek') next.active = coll.length;
          this.setState(next);
        }
        this.persist(collKey);
      }
    };
    return out;
  }
}
