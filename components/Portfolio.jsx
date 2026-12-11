'use client';
import { useRef, useState } from 'react';
import { useAdminSession } from '@/hooks/useAdminSession';
import { useContent } from '@/hooks/useContent';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import AdminBadge from './admin/AdminBadge';
import PinPad from './admin/PinPad';
import AdminPanel from './admin/AdminPanel';
import { initialOf } from '@/lib/format';

const ACCENT = '#4C7DFF';

/**
 * Halaman portofolio. `initial` = isi yang dibaca server dari database (site, projects, certs).
 * Admin (PIN + panel) menumpang di halaman yang sama dan hanya muncul setelah ketuk logo 2x.
 */
export default function Portfolio({ initial = {}, accent = ACCENT }) {
  const [active, setActive] = useState(0); // proyek yang sedang di tengah karusel

  // content & admin saling butuh (sesi habis -> minta PIN; masuk -> simpan yang tertunda).
  const adminRef = useRef(null);
  const content = useContent(initial, { onExpired: (message) => adminRef.current?.expire(message) });
  const admin = useAdminSession({
    onAuthed: () => {
      content.setStatus({ text: 'Kamu masuk sebagai admin.', kind: 'ok' });
      content.flushDirty();
    }
  });
  adminRef.current = admin;

  const { site, projects, certs, socials } = content;

  return (
    <div
      id="atas"
      style={{
        '--ac': accent,
        '--acd': 'color-mix(in srgb, var(--ac) 55%, #000000)',
        background: '#08080C',
        color: '#F2F2EA',
        fontFamily: "'Inter',system-ui,sans-serif",
        lineHeight: '1.6',
        overflowX: 'clip'
      }}
    >
      <Navbar site={site} onLogoTap={admin.tapLogo} />
      <Hero site={site} />
      <About site={site} />
      <Projects site={site} projects={projects} active={active} onSelect={setActive} />
      <Skills site={site} />
      <Certificates site={site} certs={certs} />
      <Contact site={site} socials={socials} />
      <Footer site={site} />

      {admin.authed && admin.view === 'none' && <AdminBadge onClick={admin.openPanel} />}
      {admin.view === 'pin' && (
        <PinPad
          initial={initialOf(site.name)}
          pin={admin.pin}
          pinLength={admin.pinLength}
          message={admin.pinMsg}
          shake={admin.shake}
          busy={admin.pinBusy}
          onDigit={admin.pressDigit}
          onBackspace={admin.backspace}
          onClose={admin.closeView}
        />
      )}
      <AdminPanel
        key={admin.sessionId}
        open={admin.view === 'panel'}
        content={content}
        active={active}
        setActive={setActive}
        onClose={admin.closeView}
        onLogout={admin.logout}
        onExpired={admin.expire}
      />
    </div>
  );
}
