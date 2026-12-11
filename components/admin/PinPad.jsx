/** Papan angka PIN. Isi PIN dikirim ke server untuk diperiksa; tidak ada PIN di kode ini. */
export default function PinPad({ initial, pin, pinLength, message, shake, busy, onDigit, onBackspace, onClose }) {
  const dots = Array.from({ length: pinLength }, (_, i) => ({
    bg: i < pin.length ? 'var(--ac)' : 'transparent',
    bd: i < pin.length ? 'var(--ac)' : 'rgba(255,255,255,.45)'
  }));
  const SORA = "'Sora',sans-serif";
  const INTER = "'Inter',system-ui,sans-serif";
  const digit = (d) => ({ label: d, press: () => onDigit(d), off: busy, fs: '22px', fam: SORA });
  const keys = [
    ...['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(digit),
    { label: 'Batal', press: onClose, off: false, fs: '14px', fam: INTER },
    digit('0'),
    { label: 'Hapus', press: onBackspace, off: busy, fs: '14px', fam: INTER }
  ];
  return (
    <div
      style={{
        position: 'fixed',
        inset: '0',
        zIndex: '100',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        boxSizing: 'border-box'
      }}
    >
      <button
        className="scrim"
        aria-label="Tutup"
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: '0',
          border: '0',
          padding: '0',
          background: 'rgba(4,4,8,.72)',
          WebkitBackdropFilter: 'blur(10px)',
          backdropFilter: 'blur(10px)',
          cursor: 'default'
        }}
      ></button>
      <div
        className="pop"
        role="dialog"
        aria-modal="true"
        aria-label="Masuk admin"
        style={{
          position: 'relative',
          width: 'min(340px, 100%)',
          maxHeight: '100%',
          overflowY: 'auto',
          boxSizing: 'border-box',
          padding: '28px 24px 20px',
          borderRadius: '28px',
          background: 'rgba(22,24,36,.82)',
          border: '1px solid rgba(255,255,255,.2)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          backdropFilter: 'blur(24px) saturate(180%)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,.35), 0 30px 80px -20px rgba(0,0,0,.7)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px'
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '999px',
            background: 'linear-gradient(145deg, color-mix(in srgb, var(--ac) 70%, #ffffff), var(--ac))',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), inset 0 -2px 4px rgba(0,0,0,.18)',
            color: '#08080C',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Shippori Mincho',serif",
            fontWeight: '800',
            fontSize: '21px'
          }}
        >
          {initial}
        </span>
        <div
          style={{
            textAlign: 'center'
          }}
        >
          <h2
            style={{
              margin: '0',
              fontFamily: "'Sora',sans-serif",
              fontWeight: '700',
              fontSize: '20px',
              letterSpacing: '-.02em'
            }}
          >
            Masuk admin
          </h2>
          <p
            style={{
              margin: '4px 0 0',
              fontSize: '14px',
              color: '#A4A6B8'
            }}
          >
            Masukkan PIN 4 digit
          </p>
        </div>
        <div
          className={shake}
          style={{
            display: 'flex',
            gap: '10px',
            padding: '6px 0'
          }}
        >
          {dots.map((d, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                boxSizing: 'border-box',
                background: d.bg,
                border: `1.5px solid ${d.bd}`,
                transition: 'background .15s, border-color .15s'
              }}
            ></span>
          ))}
        </div>
        <p
          aria-live="polite"
          style={{
            margin: '0',
            minHeight: '22px',
            fontSize: '14px',
            color: '#FF9A9A',
            textAlign: 'center'
          }}
        >
          {message}
        </p>
        <div
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '10px'
          }}
        >
          {keys.map((k, i) => (
            <button
              key={i}
              className="key"
              onClick={k.press}
              disabled={k.off}
              style={{
                height: '56px',
                borderRadius: '18px',
                border: '1px solid rgba(255,255,255,.18)',
                background: 'rgba(255,255,255,.07)',
                color: '#F2F2EA',
                fontFamily: k.fam,
                fontSize: k.fs,
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {k.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
