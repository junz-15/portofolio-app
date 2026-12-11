'use client';
import { useState } from 'react';
import { pad2, trim } from '@/lib/format';
import { uploadImage, uploadPdf } from '@/lib/clientUpload';
import { FIELDS, TABS } from './fields';
import FieldInput from './FieldInput';
import ItemRow from './ItemRow';

const EMPTY_MSG = { text: '', ok: false };
// Tab yang berisi daftar item (bukan isian tunggal). name = isian yang jadi judul baris.
const LISTS = {
  proyek: {
    content: 'projects',
    setter: 'setProjects',
    heading: 'Proyek',
    noun: 'proyek',
    name: 'title',
    missing: 'Judul wajib diisi.'
  },
  sertifikat: {
    content: 'certs',
    setter: 'setCerts',
    heading: 'Sertifikat',
    noun: 'sertifikat',
    name: 'title',
    missing: 'Judul wajib diisi.'
  },
  medsos: {
    content: 'socials',
    setter: 'setSocials',
    heading: 'Medsos',
    noun: 'medsos',
    name: 'label',
    missing: 'Nama platform wajib diisi.',
    check: (v) => (/^https:\/\/\S+$/.test(trim(v.url)) ? null : 'Tautan harus diawali https://')
  }
};

/**
 * Panel admin: sisi kanan layar. Tab Proyek/Sertifikat = daftar + form tambah/edit,
 * tab lain = isian teks/foto yang langsung tersimpan (lihat useContent).
 */
export default function AdminPanel({ open, content, active, setActive, onClose, onLogout, onExpired }) {
  const { site, projects, certs, status } = content;
  const [tab, setTab] = useState('profil');
  const [form, setForm] = useState({}); // isian form tambah/edit (hanya tab daftar)
  const [editId, setEditId] = useState(null);
  const [delId, setDelId] = useState(null); // item yang menunggu konfirmasi hapus
  const [formMsg, setFormMsg] = useState(EMPTY_MSG);

  if (!open) return null;

  const list = LISTS[tab]; // undefined kalau tab ini isian biasa
  const isList = Boolean(list);
  const items = list ? content[list.content] : [];
  const setItems = list ? content[list.setter] : null;
  const defs = FIELDS[tab];
  const editing = editId != null && isList;
  const current = Math.max(0, Math.min(active, projects.length - 1));

  const resetForm = () => {
    setEditId(null);
    setDelId(null);
    setForm({});
    setFormMsg(EMPTY_MSG);
  };

  // Nilai satu isian: dari form (tab daftar) atau langsung dari site (tab lain).
  const setValue = (key, value) => {
    if (isList) {
      setForm((f) => ({ ...f, [key]: value }));
      setFormMsg(EMPTY_MSG);
    } else {
      content.setSiteField(key, value);
    }
  };

  const fail = (message) => {
    content.setStatus({ text: message, kind: 'err' });
    setFormMsg({ text: message, ok: false });
  };

  const handleFile = (key, upload, labels) => async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    content.setStatus({ text: labels.busy, kind: 'busy' });
    try {
      const url = await upload(file);
      setValue(key, url);
      content.setStatus({ text: labels.done, kind: 'ok' });
    } catch (err) {
      if (err.expired) onExpired('Sesi habis. Masuk lagi.');
      else fail(err.message);
    }
  };

  const fields = defs.map(({ key, label, kind = 'text', hint = '' }) => {
    const value = isList ? form[key] || '' : site[key] == null ? '' : site[key];
    const onFile =
      kind === 'pdf'
        ? handleFile(key, uploadPdf, { busy: 'Mengunggah CV…', done: 'CV terunggah.' })
        : handleFile(key, uploadImage, { busy: 'Mengunggah gambar…', done: 'Gambar terunggah.' });
    return {
      id: 'fld-' + key,
      label,
      kind,
      hint,
      value,
      rows: ['exp', 'g1rows', 'g2rows'].includes(key) ? 4 : 3,
      onChange: (e) => setValue(key, e.target.value),
      onFile,
      clear: () => setValue(key, '')
    };
  });

  const tabs = TABS.map(([key, label]) => ({
    label,
    on: tab === key,
    bg: tab === key ? 'var(--ac)' : 'transparent',
    fg: tab === key ? '#08080C' : '#F2F2EA',
    bd: tab === key ? 'var(--ac)' : '#34344A',
    pick: () => {
      setTab(key);
      resetForm();
    }
  }));

  const rows = items.map((item, i) => {
    const confirming = delId === item.id;
    return {
      id: item.id,
      num: pad2(i + 1),
      title: item[list.name],
      bd: editId === item.id ? 'var(--ac)' : '#25252F',
      editLabel: 'Edit ' + item[list.name],
      delAria: (confirming ? 'Konfirmasi hapus ' : 'Hapus ') + item[list.name],
      delLabel: confirming ? 'Yakin?' : 'Hapus',
      delBd: confirming ? '#FF6B7A' : '#34344A',
      delBg: confirming ? '#4A1620' : 'transparent',
      edit: () => {
        const values = {};
        defs.forEach(({ key }) => (values[key] = item[key] || ''));
        setEditId(item.id);
        setDelId(null);
        setFormMsg(EMPTY_MSG);
        setForm(values);
        if (tab === 'proyek') setActive(i);
      },
      del: () => {
        if (delId !== item.id) {
          setDelId(item.id); // klik pertama: minta konfirmasi
          return;
        }
        const rest = items.filter((x) => x.id !== item.id);
        setDelId(null);
        if (editId === item.id) {
          setEditId(null);
          setForm({});
        }
        setFormMsg({ text: 'Dihapus.', ok: true });
        setItems(rest);
        if (tab === 'proyek') setActive(Math.max(0, Math.min(current, rest.length - 1)));
      }
    };
  });

  const save = () => {
    if (!trim(form[list.name])) {
      setFormMsg({ text: list.missing, ok: false });
      return;
    }
    const problem = list.check?.(form);
    if (problem) {
      setFormMsg({ text: problem, ok: false });
      return;
    }
    const item = { id: editing ? editId : Date.now() };
    defs.forEach(({ key }) => (item[key] = trim(form[key])));
    if (editing) {
      setItems(items.map((x) => (x.id === editId ? item : x)));
      setEditId(null);
      setFormMsg({ text: 'Perubahan disimpan.', ok: true });
    } else {
      setItems([...items, item]);
      setFormMsg({ text: 'Ditambahkan.', ok: true });
      if (tab === 'proyek') setActive(items.length);
    }
    setForm({});
    setDelId(null);
  };

  const showList = isList;
  const showSiteNote = !isList;
  const listHeading = list ? list.heading + ' (' + items.length + ')' : '';
  const listEmpty = items.length === 0;
  const formHeading = list ? (editing ? 'Edit ' : 'Tambah ') + list.noun : '';
  const saveLabel = editing ? 'Simpan perubahan' : 'Tambah';
  const cancelEdit = () => {
    setEditId(null);
    setForm({});
    setFormMsg(EMPTY_MSG);
  };
  const formMsgColor = formMsg.ok ? '#7EE0A0' : '#FF9A9A';
  const statusText = status.text || 'Perubahan tersimpan otomatis ke database.';
  const statusColor = status.kind === 'err' ? '#FF9A9A' : status.kind === 'ok' ? '#7EE0A0' : '#A4A6B8';

  return (
    <div
      style={{
        position: 'fixed',
        inset: '0',
        zIndex: '100',
        display: 'flex',
        justifyContent: 'flex-end'
      }}
    >
      <button
        className="scrim"
        aria-label="Tutup panel"
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: '0',
          border: '0',
          padding: '0',
          background: 'rgba(4,4,8,.6)',
          cursor: 'default'
        }}
      ></button>
      <aside
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Panel admin"
        style={{
          position: 'relative',
          width: 'min(480px, 100%)',
          height: '100%',
          boxSizing: 'border-box',
          overflowY: 'auto',
          background: '#0D0D14',
          borderLeft: '1px solid #25252F',
          padding: '20px 20px 48px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          color: '#F2F2EA'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
              minWidth: '0'
            }}
          >
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12px',
                fontWeight: '600',
                letterSpacing: '.1em',
                textTransform: 'uppercase',
                color: '#A4A6B8'
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#5BE08A'
                }}
              ></span>
              Mode admin
            </span>
            <h2
              style={{
                margin: '0',
                fontFamily: "'Sora',sans-serif",
                fontWeight: '700',
                fontSize: '22px',
                letterSpacing: '-.02em'
              }}
            >
              Kelola isi web
            </h2>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '8px',
              flex: 'none'
            }}
          >
            <button
              className="sm"
              onClick={onClose}
              style={{
                minHeight: '44px',
                padding: '10px 16px',
                borderRadius: '999px',
                border: '1px solid #34344A',
                background: 'transparent',
                color: '#F2F2EA',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              Tutup
            </button>
            <button
              className="sm"
              onClick={onLogout}
              style={{
                minHeight: '44px',
                padding: '10px 16px',
                borderRadius: '999px',
                border: '1px solid #34344A',
                background: 'transparent',
                color: '#FF9A9A',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              Keluar
            </button>
          </div>
        </div>
        <p
          aria-live="polite"
          style={{
            margin: '0',
            padding: '12px 14px',
            borderRadius: '14px',
            background: '#101018',
            border: '1px solid #25252F',
            fontSize: '13px',
            lineHeight: '1.55',
            color: statusColor
          }}
        >
          {statusText}
        </p>
        <div
          style={{
            flex: 'none',
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '4px',
            margin: '0 -20px',
            paddingLeft: '20px',
            paddingRight: '20px',
            scrollbarWidth: 'none'
          }}
        >
          {tabs.map((t, i) => (
            <button
              key={i}
              className="sm"
              aria-pressed={t.on}
              onClick={t.pick}
              style={{
                flex: 'none',
                minHeight: '44px',
                padding: '10px 18px',
                borderRadius: '999px',
                border: `1px solid ${t.bd}`,
                background: t.bg,
                color: t.fg,
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        {showList && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            <h3
              style={{
                margin: '0',
                fontSize: '13px',
                fontWeight: '600',
                letterSpacing: '.08em',
                textTransform: 'uppercase',
                color: '#A4A6B8'
              }}
            >
              {listHeading}
            </h3>
            {listEmpty && (
              <p
                style={{
                  margin: '0',
                  fontSize: '14px',
                  color: '#A4A6B8'
                }}
              >
                Belum ada isi. Tambahkan lewat form di bawah.
              </p>
            )}
            {rows.map((row) => (
              <ItemRow key={row.id} row={row} />
            ))}
          </div>
        )}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            paddingTop: '20px',
            borderTop: '1px solid #25252F'
          }}
        >
          {showList && (
            <h3
              style={{
                margin: '0',
                fontFamily: "'Sora',sans-serif",
                fontWeight: '700',
                fontSize: '18px',
                letterSpacing: '-.01em'
              }}
            >
              {formHeading}
            </h3>
          )}
          {showSiteNote && (
            <p
              style={{
                margin: '0',
                fontSize: '13px',
                color: '#A4A6B8'
              }}
            >
              Perubahan di sini langsung tampil di halaman.
            </p>
          )}
          {fields.map((field) => (
            <FieldInput key={field.id} field={field} />
          ))}
          {showList && (
            <>
              <p
                style={{
                  margin: '0',
                  fontSize: '13px',
                  color: '#A4A6B8'
                }}
              >
                Gambar dipilih dari galeri, diperkecil otomatis, lalu diunggah ke penyimpanan.
              </p>
              <p
                aria-live="polite"
                style={{
                  margin: '0',
                  minHeight: '20px',
                  fontSize: '14px',
                  color: formMsgColor
                }}
              >
                {formMsg.text}
              </p>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px'
                }}
              >
                <button
                  className="btn"
                  onClick={save}
                  style={{
                    minHeight: '48px',
                    padding: '12px 26px',
                    borderRadius: '999px',
                    border: '0',
                    background: 'linear-gradient(145deg, color-mix(in srgb, var(--ac) 70%, #ffffff), var(--ac))',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), inset 0 -2px 4px rgba(0,0,0,.18)',
                    color: '#08080C',
                    fontWeight: '600',
                    fontSize: '15px',
                    cursor: 'pointer'
                  }}
                >
                  {saveLabel}
                </button>
                {editing && (
                  <button
                    className="sm"
                    onClick={cancelEdit}
                    style={{
                      minHeight: '48px',
                      padding: '12px 22px',
                      borderRadius: '999px',
                      border: '1px solid #34344A',
                      background: 'transparent',
                      color: '#F2F2EA',
                      fontSize: '15px',
                      cursor: 'pointer'
                    }}
                  >
                    Batal edit
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
