import { trim } from '@/lib/format';

export default function Footer({ site }) {
  return (
    <footer
      style={{
        position: 'relative',
        maxWidth: '1120px',
        margin: '0 auto',
        padding: '48px 32px 40px',
        boxSizing: 'border-box'
      }}
    >
      <div
        aria-hidden="true"
        style={{
          fontFamily: "'Sora',sans-serif",
          fontWeight: '700',
          fontSize: 'clamp(72px, 21vw, 300px)',
          lineHeight: '.9',
          letterSpacing: '-.05em',
          textAlign: 'center',
          color: 'transparent',
          WebkitTextStroke: '1px #34344A',
          userSelect: 'none'
        }}
      >
        {trim(site.name).toUpperCase()}
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '8px',
          marginTop: '24px',
          fontSize: '14px',
          color: '#A4A6B8'
        }}
      >
        <span
          style={{
            padding: '8px 0'
          }}
        >
          {`© ${new Date().getFullYear()} ${trim(site.name)}`}
        </span>
        <a
          className="nl"
          href="#atas"
          style={{
            padding: '8px 0'
          }}
        >
          Kembali ke atas ↑
        </a>
      </div>
    </footer>
  );
}
