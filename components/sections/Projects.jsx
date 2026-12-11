import { isHttpUrl, pad2, toList } from '@/lib/format';
import ProjectCard from './ProjectCard';

/** Karusel proyek 3D (coverflow) + rincian proyek yang dipilih. */
export default function Projects({ site, projects, active, onSelect }) {
  const N = projects.length;
  const a = Math.max(0, Math.min(active, N - 1)); // indeks proyek terpilih
  const cur = N ? projects[a] : null;
  return (
    <section
      id="proyek"
      style={{
        background: '#EFEDE6',
        color: '#08080C',
        clipPath: 'polygon(0 40px, 100% 0, 100% calc(100% - 40px), 0 100%)'
      }}
    >
      <div
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '136px 32px',
          boxSizing: 'border-box'
        }}
      >
        <div
          className="rv"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '40px'
          }}
        >
          <p
            style={{
              margin: '0',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '.1em',
              textTransform: 'uppercase',
              color: 'var(--acd)'
            }}
          >
            02 / Karya
          </p>
          <h2
            style={{
              margin: '0',
              fontFamily: "'Sora',sans-serif",
              fontWeight: '700',
              fontSize: 'clamp(34px, 5vw, 58px)',
              lineHeight: '1.05',
              letterSpacing: '-.04em'
            }}
          >
            {`Proyek `}
            <span
              style={{
                fontFamily: "'Shippori Mincho',serif",
                fontWeight: '800',
                color: 'var(--acd)'
              }}
            >
              pilihan
            </span>
          </h2>
          <p
            style={{
              margin: '0',
              color: '#4A4C5C',
              fontSize: '17px',
              maxWidth: '520px'
            }}
          >
            {site.projIntro}
          </p>
        </div>
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            margin: '0 -32px'
          }}
        >
          <div
            style={{
              position: 'relative',
              height: 'clamp(300px, 46vw, 470px)',
              perspective: '1600px'
            }}
          >
            {projects.map((p, i) => (
              <ProjectCard key={p.id ?? i} project={p} offset={i - a} onPick={() => onSelect(i)} />
            ))}
            {N === 0 && (
              <p
                style={{
                  position: 'absolute',
                  inset: '0',
                  margin: '0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#4A4C5C',
                  fontSize: '16px'
                }}
              >
                Belum ada proyek.
              </p>
            )}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            marginTop: '24px'
          }}
        >
          <button
            aria-label="Proyek sebelumnya"
            onClick={() => onSelect(Math.max(0, a - 1))}
            disabled={a === 0}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              border: '1.5px solid #08080C',
              background: 'transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: a === 0 ? 0.35 : 1
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M11 6l-6 6 6 6"></path>
            </svg>
          </button>
          <div
            style={{
              display: 'flex',
              alignItems: 'center'
            }}
          >
            {projects.map((p, i) => (
              <button
                key={i}
                aria-label={`Proyek ${i + 1}`}
                className="dotb"
                onClick={() => onSelect(i)}
                style={{
                  boxSizing: 'content-box',
                  width: i === a ? '28px' : '8px',
                  height: '8px',
                  padding: '18px 4px',
                  border: '0',
                  borderRadius: '999px',
                  backgroundClip: 'content-box',
                  backgroundColor: i === a ? '#08080C' : '#B9B5A8',
                  cursor: 'pointer'
                }}
              ></button>
            ))}
          </div>
          <button
            aria-label="Proyek berikutnya"
            onClick={() => onSelect(Math.min(N - 1, a + 1))}
            disabled={a >= N - 1}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              border: '1.5px solid #08080C',
              background: 'transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: a >= N - 1 ? 0.35 : 1
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6"></path>
            </svg>
          </button>
        </div>
        <p
          style={{
            margin: '0',
            textAlign: 'center',
            fontSize: '14px',
            color: '#4A4C5C'
          }}
        >
          {N ? `${pad2(a + 1)} / ${pad2(N)}` : ''}
        </p>
        {cur && (
          <div
            className={a % 2 ? 'up2' : 'up'}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '24px 48px',
              marginTop: '32px',
              paddingTop: '32px',
              borderTop: '1px solid #D5D2C8'
            }}
          >
            <div
              style={{
                flex: '1 1 300px',
                minWidth: '0',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  fontFamily: "'Sora',sans-serif",
                  fontWeight: '700',
                  fontSize: '64px',
                  lineHeight: '1',
                  color: 'transparent',
                  WebkitTextStroke: '1px var(--acd)'
                }}
              >
                {pad2(a + 1)}
              </span>
              <h3
                style={{
                  margin: '0',
                  fontFamily: "'Sora',sans-serif",
                  fontWeight: '700',
                  fontSize: 'clamp(26px, 3vw, 36px)',
                  lineHeight: '1.1',
                  letterSpacing: '-.03em',
                  overflowWrap: 'anywhere'
                }}
              >
                {cur.title}
              </h3>
              <p
                style={{
                  margin: '0',
                  fontSize: '16px',
                  color: '#4A4C5C',
                  overflowWrap: 'anywhere'
                }}
              >
                {cur.desc}
              </p>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  fontSize: '13px',
                  color: '#4A4C5C'
                }}
              >
                {toList(cur.tech).map((tag, i) => (
                  <span
                    key={i}
                    style={{
                      padding: '4px 12px',
                      border: '1px solid #C9C5B8',
                      borderRadius: '999px'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div
              style={{
                flex: '1 1 320px',
                minWidth: '0',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                justifyContent: 'center'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderTop: '1px solid #D5D2C8'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '4px 16px',
                    padding: '12px 0',
                    borderBottom: '1px solid #D5D2C8'
                  }}
                >
                  <span
                    style={{
                      flex: '0 0 80px',
                      fontSize: '12px',
                      fontWeight: '600',
                      letterSpacing: '.08em',
                      textTransform: 'uppercase',
                      color: 'var(--acd)'
                    }}
                  >
                    Masalah
                  </span>
                  <span
                    style={{
                      flex: '1 1 200px',
                      minWidth: '0',
                      fontSize: '15px',
                      color: '#4A4C5C',
                      overflowWrap: 'anywhere'
                    }}
                  >
                    {cur.masalah}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '4px 16px',
                    padding: '12px 0',
                    borderBottom: '1px solid #D5D2C8'
                  }}
                >
                  <span
                    style={{
                      flex: '0 0 80px',
                      fontSize: '12px',
                      fontWeight: '600',
                      letterSpacing: '.08em',
                      textTransform: 'uppercase',
                      color: 'var(--acd)'
                    }}
                  >
                    Peran
                  </span>
                  <span
                    style={{
                      flex: '1 1 200px',
                      minWidth: '0',
                      fontSize: '15px',
                      color: '#4A4C5C',
                      overflowWrap: 'anywhere'
                    }}
                  >
                    {cur.peran}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '4px 16px',
                    padding: '12px 0',
                    borderBottom: '1px solid #D5D2C8'
                  }}
                >
                  <span
                    style={{
                      flex: '0 0 80px',
                      fontSize: '12px',
                      fontWeight: '600',
                      letterSpacing: '.08em',
                      textTransform: 'uppercase',
                      color: 'var(--acd)'
                    }}
                  >
                    Hasil
                  </span>
                  <span
                    style={{
                      flex: '1 1 200px',
                      minWidth: '0',
                      fontSize: '15px',
                      overflowWrap: 'anywhere'
                    }}
                  >
                    {cur.hasil}
                  </span>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}
              >
                <a
                  className="btn"
                  href={isHttpUrl(cur.url) ? cur.url : '#proyek'}
                  style={{
                    padding: '13px 26px',
                    borderRadius: '999px',
                    background: '#08080C',
                    color: '#F2F2EA',
                    fontWeight: '600'
                  }}
                >
                  Lihat demo →
                </a>
                <a
                  className="btn"
                  href="#proyek"
                  style={{
                    padding: '11px 24px',
                    borderRadius: '999px',
                    border: '2px solid #08080C',
                    fontWeight: '600'
                  }}
                >
                  Kode
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
