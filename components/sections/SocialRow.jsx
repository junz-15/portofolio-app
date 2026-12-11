/** Dua huruf untuk lencana: "TikTok" -> "TI", "Stack Overflow" -> "SO". */
export const badgeOf = (label) => {
  const words = String(label || '')
    .trim()
    .split(/\s+/);
  const letters = words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2);
  return letters.toUpperCase();
};

/** Satu baris tautan di bagian Kontak: lencana, teks, dan tombol panah. */
export default function SocialRow({ href, badge, text, divider, external }) {
  return (
    <a
      className="lk"
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '14px 0',
        ...(divider ? { borderBottom: '1px solid #E4E1D8' } : {})
      }}
    >
      <span
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          background: '#08080C',
          color: '#F2F2EA',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px',
          fontWeight: '700'
        }}
      >
        {badge}
      </span>
      <span style={{ flex: '1', minWidth: '0', fontSize: '15px', overflowWrap: 'anywhere' }}>{text}</span>
      <span
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          background: '#08080C',
          color: '#F2F2EA',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 17L17 7M8 7h9v9"></path>
        </svg>
      </span>
    </a>
  );
}
