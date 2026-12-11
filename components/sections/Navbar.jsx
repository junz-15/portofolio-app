'use client';
import { useState } from 'react';
import { initialOf } from '@/lib/format';

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#kemampuan', label: 'Kemampuan' },
  { href: '#sertifikat', label: 'Sertifikat' },
  { href: '#kontak', label: 'Kontak' }
];
const LINK_WIDTH = 96;
const navLinkStyle = { position: 'relative', width: LINK_WIDTH + 'px', padding: '12px 0', textAlign: 'center' };

/** Navbar kaca yang menyusut saat discroll (CSS di globals.css). Ketuk logo 2x membuka admin. */
export default function Navbar({ site, onLogoTap }) {
  const [nav, setNav] = useState(-1); // tautan aktif, -1 = tidak ada

  const pick = (i) => {
    setNav(i);
    document.querySelector('nav.nv')?.scrollTo({ left: Math.max(0, i * LINK_WIDTH - 60), behavior: 'smooth' });
  };
  const handleLogo = () => {
    setNav(-1);
    onLogoTap();
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: '12px',
        zIndex: '50',
        display: 'flex',
        justifyContent: 'center',
        padding: '12px 12px 0',
        boxSizing: 'border-box',
        pointerEvents: 'none'
      }}
    >
      <div
        className="pill"
        style={{
          pointerEvents: 'auto',
          position: 'relative',
          isolation: 'isolate',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          maxWidth: '100%',
          padding: '6px',
          borderRadius: '999px',
          background: 'rgba(18,20,30,.55)',
          border: '1px solid rgba(255,255,255,.22)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          backdropFilter: 'blur(24px) saturate(180%)',
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,.45), inset 0 -1px 0 rgba(255,255,255,.1), 0 10px 34px -10px rgba(0,0,0,.55)',
          color: '#F2F2EA'
        }}
      >
        <a
          href="#atas"
          aria-label="Ke atas"
          onClick={handleLogo}
          style={{
            flex: 'none',
            width: '40px',
            height: '40px',
            borderRadius: '999px',
            background: 'linear-gradient(145deg, color-mix(in srgb, var(--ac) 70%, #ffffff), var(--ac))',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), inset 0 -2px 4px rgba(0,0,0,.18)',
            color: '#08080C',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Shippori Mincho',serif",
            fontWeight: '800',
            fontSize: '19px'
          }}
        >
          {initialOf(site.name)}
        </a>
        <nav
          className="nv"
          aria-label="Navigasi utama"
          style={{
            flex: '0 1 auto',
            minWidth: '0',
            display: 'flex',
            alignItems: 'center',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            scrollbarWidth: 'none',
            fontSize: '14px'
          }}
        >
          <div
            style={{
              position: 'relative',
              display: 'flex',
              flex: 'none'
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '0',
                top: '0',
                bottom: '0',
                width: '96px',
                boxSizing: 'border-box',
                borderRadius: '999px',
                background: 'linear-gradient(180deg, rgba(255,255,255,.3), rgba(255,255,255,.12))',
                border: '1px solid rgba(255,255,255,.35)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.55), 0 4px 14px -4px rgba(0,0,0,.45)',
                WebkitBackdropFilter: 'blur(8px)',
                backdropFilter: 'blur(8px)',
                transform: `translateX(${Math.max(nav, 0) * 100}%)`,
                opacity: nav < 0 ? 0 : 1,
                transition: 'transform .55s cubic-bezier(.34,1.56,.64,1), opacity .3s',
                pointerEvents: 'none'
              }}
            ></span>
            {NAV_LINKS.map((link, i) => (
              <a key={link.href} className="nl pl" href={link.href} onClick={() => pick(i)} style={navLinkStyle}>
                {link.label}
              </a>
            ))}
          </div>
        </nav>
        {site.cvUrl && (
          <a
            className="btn cta"
            href={site.cvUrl}
            target="_blank"
            rel="noopener"
            style={{
              flex: 'none',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              padding: '11px 20px',
              borderRadius: '999px',
              background: 'linear-gradient(145deg, color-mix(in srgb, var(--ac) 70%, #ffffff), var(--ac))',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), inset 0 -2px 4px rgba(0,0,0,.18)',
              color: '#08080C',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            CV ↓
          </a>
        )}
      </div>
    </header>
  );
}
