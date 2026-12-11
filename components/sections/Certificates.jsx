import { isHttpUrl } from '@/lib/format';

/** Daftar sertifikat dalam bentuk kartu. */
export default function Certificates({ site, certs }) {
  return (
    <section
      id="sertifikat"
      style={{
        borderTop: '1px solid #25252F'
      }}
    >
      <div
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '96px 32px',
          boxSizing: 'border-box'
        }}
      >
        <div
          className="rv"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '48px'
          }}
        >
          <p
            style={{
              margin: '0',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '.1em',
              textTransform: 'uppercase',
              color: 'var(--ac)'
            }}
          >
            04 / Sertifikat
          </p>
          <h2
            style={{
              margin: '0',
              fontFamily: "'Sora',sans-serif",
              fontWeight: '700',
              fontSize: 'clamp(36px, 5vw, 64px)',
              lineHeight: '1.05',
              letterSpacing: '-.03em'
            }}
          >
            {`Sertifikat & `}
            <span
              style={{
                fontFamily: "'Shippori Mincho',serif",
                fontWeight: '800',
                color: 'var(--ac)'
              }}
            >
              kredensial
            </span>
          </h2>
          <p
            style={{
              margin: '0',
              color: '#A4A6B8',
              fontSize: '17px',
              maxWidth: '520px'
            }}
          >
            {site.certIntro}
          </p>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '24px'
          }}
        >
          {certs.map((c, i) => (
            <article
              key={i}
              className="card rv"
              style={{
                flex: '1 1 230px',
                minWidth: '0',
                background: '#101018',
                border: '1px solid #25252F',
                borderRadius: '24px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                boxSizing: 'border-box'
              }}
            >
              {c.img && (
                <img
                  src={c.img}
                  alt={c.title}
                  style={{
                    display: 'block',
                    width: '100%',
                    aspectRatio: '4 / 3',
                    objectFit: 'cover',
                    borderRadius: '14px'
                  }}
                />
              )}
              {!c.img && (
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '4 / 3',
                    background: '#1A1A26',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#A4A6B8',
                    fontSize: '14px'
                  }}
                >
                  Gambar sertifikat
                </div>
              )}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  fontSize: '13px',
                  color: '#A4A6B8'
                }}
              >
                <span
                  style={{
                    padding: '4px 12px',
                    border: '1px solid #25252F',
                    borderRadius: '999px'
                  }}
                >
                  {c.issuer}
                </span>
                <span>{c.year}</span>
              </div>
              <h3
                style={{
                  margin: '0',
                  fontFamily: "'Sora',sans-serif",
                  fontWeight: '700',
                  fontSize: '20px',
                  lineHeight: '1.25',
                  overflowWrap: 'anywhere'
                }}
              >
                {c.title}
              </h3>
              <p
                style={{
                  margin: '0',
                  fontSize: '13px',
                  color: '#A4A6B8',
                  overflowWrap: 'anywhere'
                }}
              >
                {`ID: ${c.cid || '-'}`}
              </p>
              <a
                className="nl"
                href={isHttpUrl(c.url) ? c.url : '#sertifikat'}
                style={{
                  marginTop: 'auto',
                  padding: '10px 0',
                  fontWeight: '600',
                  fontSize: '15px',
                  color: 'var(--ac)'
                }}
              >
                Lihat kredensial ↗
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
