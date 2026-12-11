'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

const PIN_LENGTH = 4;
const DOUBLE_TAP_MS = 1800;

/**
 * Sesi admin: ketuk logo 2x -> papan PIN -> panel. PIN diperiksa server (/api/admin/login).
 * view: 'none' | 'pin' | 'panel'
 */
export function useAdminSession({ onAuthed } = {}) {
  const [authed, setAuthed] = useState(false);
  const [view, setView] = useState('none');
  const [pin, setPin] = useState('');
  const [pinBusy, setPinBusy] = useState(false);
  const [pinMsg, setPinMsg] = useState('');
  const [shake, setShake] = useState('');
  const [sessionId, setSessionId] = useState(0); // naik saat keluar, untuk mereset state panel
  const fails = useRef(0);
  const tap = useRef({ n: 0, at: 0 });
  const onAuthedRef = useRef(onAuthed);
  onAuthedRef.current = onAuthed;

  // Cookie penanda (bukan rahasia): hanya kalau ada, kita tanya server apakah sesi masih berlaku.
  useEffect(() => {
    if (!/(?:^|; )adm=1/.test(document.cookie)) return;
    fetch('/api/admin/session', { cache: 'no-store' })
      .then((r) => {
        if (r.ok) setAuthed(true);
        else document.cookie = 'adm=; Max-Age=0; Path=/';
      })
      .catch(() => {});
  }, []);

  const showPin = useCallback(() => {
    setView('pin');
    setPin('');
    setShake('');
    setPinMsg('');
  }, []);

  /** Dipanggil tiap logo diketuk; dua ketukan berturut-turut membuka admin. */
  const tapLogo = useCallback(() => {
    const now = Date.now();
    const n = now - tap.current.at < DOUBLE_TAP_MS ? tap.current.n + 1 : 1;
    if (n >= 2) {
      tap.current = { n: 0, at: 0 };
      if (authed) setView('panel');
      else showPin();
    } else {
      tap.current = { n, at: now };
    }
  }, [authed, showPin]);

  const login = useCallback(async (code) => {
    setPin(code);
    setPinBusy(true);
    setPinMsg('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ pin: code })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setAuthed(true);
        setView('panel');
        setPin('');
        setPinBusy(false);
        setShake('');
        onAuthedRef.current?.();
        return;
      }
      fails.current += 1;
      setShake(fails.current % 2 ? 'sh1' : 'sh2');
      setPin('');
      setPinBusy(false);
      setPinMsg(json.message || 'PIN salah.');
    } catch {
      setPin('');
      setPinBusy(false);
      setPinMsg('Tidak bisa terhubung ke server.');
    }
  }, []);

  const pressDigit = useCallback(
    (digit) => {
      if (pinBusy) return;
      const next = pin + digit;
      if (next.length < PIN_LENGTH) {
        setPin(next);
        setPinMsg('');
        setShake('');
      } else {
        login(next);
      }
    },
    [pin, pinBusy, login]
  );

  const backspace = useCallback(() => {
    setPin((p) => p.slice(0, -1));
    setPinMsg('');
  }, []);

  const closeView = useCallback(() => {
    setView('none');
    setPin('');
    setShake('');
  }, []);

  const openPanel = useCallback(() => setView('panel'), []);

  const logout = useCallback(() => {
    fetch('/api/admin/logout', { method: 'POST' }).catch(() => {});
    setAuthed(false);
    setView('none');
    setSessionId((n) => n + 1);
  }, []);

  /** Sesi habis di tengah jalan: minta PIN lagi. */
  const expire = useCallback((message) => {
    setAuthed(false);
    setView('pin');
    setPin('');
    setPinMsg(message);
  }, []);

  return {
    authed,
    view,
    pin,
    pinLength: PIN_LENGTH,
    pinBusy,
    pinMsg,
    shake,
    sessionId,
    tapLogo,
    pressDigit,
    backspace,
    closeView,
    openPanel,
    logout,
    expire
  };
}
