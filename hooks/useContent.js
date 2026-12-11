'use client';
import { useCallback, useRef, useState } from 'react';
import { DEFAULT_SITE, DEFAULT_PROJECTS, DEFAULT_CERTS, DEFAULT_SOCIALS } from '@/lib/defaults';

// Teks profil disimpan setelah berhenti mengetik 0,7 detik; daftar proyek/sertifikat langsung.
const DEBOUNCE_MS = { site: 700, projects: 0, certs: 0, socials: 0 };

/**
 * Isi web (profil, proyek, sertifikat) dan penyimpanannya ke database lewat /api/admin/content/*.
 * `onExpired(pesan)` dipanggil kalau sesi admin habis saat menyimpan.
 */
export function useContent(initial = {}, { onExpired } = {}) {
  const [content, setContent] = useState(() => ({
    site: initial.site || DEFAULT_SITE,
    projects: initial.projects || DEFAULT_PROJECTS,
    certs: initial.certs || DEFAULT_CERTS,
    socials: initial.socials || DEFAULT_SOCIALS
  }));
  const [status, setStatus] = useState({ text: '', kind: '' });

  const latest = useRef(content); // nilai terbaru, dibaca saat timer menyimpan
  const timers = useRef({});
  const dirty = useRef({}); // bagian yang belum berhasil disimpan
  const expiredRef = useRef(onExpired);
  expiredRef.current = onExpired;

  const save = useCallback((key) => {
    clearTimeout(timers.current[key]);
    dirty.current[key] = true;
    setStatus({ text: 'Menyimpan…', kind: 'busy' });
    timers.current[key] = setTimeout(async () => {
      try {
        const res = await fetch('/api/admin/content/' + key, {
          method: 'PUT',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(latest.current[key])
        });
        if (res.ok) {
          delete dirty.current[key];
          setStatus({ text: 'Tersimpan ke database.', kind: 'ok' });
          return;
        }
        if (res.status === 401 || res.status === 404) {
          expiredRef.current?.('Sesi habis. Masuk lagi, perubahanmu akan disimpan.');
          setStatus({ text: 'Sesi habis. Masuk lagi dengan PIN.', kind: 'err' });
          return;
        }
        const json = await res.json().catch(() => ({}));
        setStatus({ text: json.message || 'Gagal menyimpan.', kind: 'err' });
      } catch {
        setStatus({ text: 'Gagal menyimpan. Cek koneksi internet.', kind: 'err' });
      }
    }, DEBOUNCE_MS[key]);
  }, []);

  const update = useCallback(
    (key, value) => {
      latest.current = { ...latest.current, [key]: value };
      setContent(latest.current);
      save(key);
    },
    [save]
  );

  const setSiteField = useCallback(
    (field, value) => update('site', { ...latest.current.site, [field]: value }),
    [update]
  );
  const setProjects = useCallback((list) => update('projects', list), [update]);
  const setCerts = useCallback((list) => update('certs', list), [update]);
  const setSocials = useCallback((list) => update('socials', list), [update]);
  /** Simpan ulang bagian yang tertunda (dipanggil setelah masuk lagi). */
  const flushDirty = useCallback(() => Object.keys(dirty.current).forEach(save), [save]);

  return { ...content, status, setStatus, setSiteField, setProjects, setCerts, setSocials, flushDirty };
}
