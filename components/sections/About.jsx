import { parseExperience, socialLinks, toList, trim } from '@/lib/format';

/** Tentang: paragraf, pengalaman, pendidikan, tools, dan foto dengan kartu media sosial. */
export default function About({ site }) {
  const links = socialLinks(site);
  return (
    <section
      id="tentang"
      style={{
        maxWidth: '1120px',
        margin: '0 auto',
        padding: '96px 32px',
        boxSizing: 'border-box'
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          gap: '56px'
        }}
      >
        <div
          style={{
            flex: '1.2 1 420px',
            minWidth: '0',
            display: 'flex',
            flexDirection: 'column',
            gap: '32px'
          }}
        >
          <div
            className="rv"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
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
              01 / Tentang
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
              {`Halo, saya `}
              <span
                style={{
                  fontFamily: "'Shippori Mincho',serif",
                  fontWeight: '800',
                  color: 'var(--ac)'
                }}
              >
                {site.name}
              </span>
            </h2>
          </div>
          <p
            className="rv"
            style={{
              margin: '0',
              fontSize: '18px',
              color: '#A4A6B8'
            }}
          >
            {site.about}
          </p>
          <div
            className="rv"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '32px'
            }}
          >
            <div
              style={{
                flex: '1 1 240px',
                minWidth: '0',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <h3
                style={{
                  margin: '0',
                  fontFamily: "'Sora',sans-serif",
                  fontSize: '18px'
                }}
              >{`Pengalaman & Organisasi`}</h3>
              {parseExperience(site.exp).map((e, i) => (
                <div
                  key={i}
                  style={{
                    borderTop: '1px solid #25252F',
                    paddingTop: '12px'
                  }}
                >
                  <div
                    style={{
                      fontSize: '13px',
                      color: '#A4A6B8'
                    }}
                  >
                    {e.when}
                  </div>
                  <div
                    style={{
                      fontWeight: '600'
                    }}
                  >
                    {e.role}
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                flex: '1 1 240px',
                minWidth: '0',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <h3
                style={{
                  margin: '0',
                  fontFamily: "'Sora',sans-serif",
                  fontSize: '18px'
                }}
              >
                Pendidikan
              </h3>
              <div
                style={{
                  borderTop: '1px solid #25252F',
                  paddingTop: '12px'
                }}
              >
                <div
                  style={{
                    fontSize: '13px',
                    color: '#A4A6B8'
                  }}
                >
                  {`${trim(site.masuk)} - sekarang`}
                </div>
                <div
                  style={{
                    fontWeight: '600'
                  }}
                >
                  {`${trim(site.jurusan)}, ${trim(site.univ)} · Semester ${trim(site.semester)}`}
                </div>
              </div>
            </div>
          </div>
          <div
            className="rv"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            <h3
              style={{
                margin: '0',
                fontFamily: "'Sora',sans-serif",
                fontSize: '18px'
              }}
            >
              Tools
            </h3>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px'
              }}
            >
              {toList(site.tools).map((tool, i) => (
                <span
                  key={i}
                  className="glass"
                  style={{
                    padding: '8px 16px',
                    borderRadius: '12px',
                    fontSize: '14px'
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div
          className="rv"
          style={{
            flex: '1 1 300px',
            maxWidth: '400px',
            minWidth: '0',
            position: 'relative',
            margin: '0 auto'
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '0',
              border: '1px solid var(--ac)',
              borderRadius: '28px',
              transform: 'rotate(-5deg)'
            }}
          ></div>
          <div
            style={{
              overflow: 'hidden',
              position: 'relative',
              width: '100%',
              aspectRatio: '4 / 5',
              background: '#1A1A26',
              borderRadius: '28px',
              transform: 'rotate(2deg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#A4A6B8',
              fontSize: '14px'
            }}
          >
            Foto kamu
            {site.photoAbout && (
              <img
                src={site.photoAbout}
                alt={true}
                style={{
                  position: 'absolute',
                  inset: '0',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: 'inherit'
                }}
              />
            )}
          </div>
          <div
            className="glass"
            style={{
              position: 'absolute',
              left: '16px',
              right: '16px',
              bottom: '-20px',
              borderRadius: '20px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            <span
              style={{
                alignSelf: 'flex-start',
                padding: '4px 14px',
                borderRadius: '999px',
                background: '#F2F2EA',
                color: '#08080C',
                fontSize: '13px',
                fontWeight: '600'
              }}
            >
              Media Sosialku
            </span>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px'
              }}
            >
              <a
                className="chip"
                href={links.instagram}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 5px 5px 14px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,.88)',
                  border: '1px solid rgba(8,8,12,.14)',
                  color: '#08080C',
                  fontSize: '14px',
                  fontWeight: '600'
                }}
              >
                Instagram
                <span
                  style={{
                    width: '28px',
                    height: '28px',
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
              <a
                className="chip"
                href={links.linkedin}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 5px 5px 14px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,.88)',
                  border: '1px solid rgba(8,8,12,.14)',
                  color: '#08080C',
                  fontSize: '14px',
                  fontWeight: '600'
                }}
              >
                LinkedIn
                <span
                  style={{
                    width: '28px',
                    height: '28px',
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
              <a
                className="chip"
                href={links.github}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 5px 5px 14px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,.88)',
                  border: '1px solid rgba(8,8,12,.14)',
                  color: '#08080C',
                  fontSize: '14px',
                  fontWeight: '600'
                }}
              >
                GitHub
                <span
                  style={{
                    width: '28px',
                    height: '28px',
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
