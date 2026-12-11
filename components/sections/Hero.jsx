import { trim } from '@/lib/format';

/** Bagian paling atas: sapaan, statistik singkat, dan kartu ID. */
export default function Hero({ site }) {
  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '0',
          backgroundImage:
            'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.11) 50%, rgba(255,255,255,0))',
          backgroundSize: '56px 100%',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 60%, #000 10%, transparent 75%)',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 60%, #000 10%, transparent 75%)'
        }}
      ></div>
      <div
        className="fl"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-100px',
          right: '-180px',
          width: '560px',
          height: '560px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, color-mix(in srgb, var(--ac) 28%, transparent), transparent 66%)'
        }}
      ></div>
      <div
        style={{
          position: 'relative',
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '48px 24px 96px',
          boxSizing: 'border-box'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '48px 56px'
          }}
        >
          <div
            style={{
              flex: '1.2 1 340px',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '22px'
            }}
          >
            <div
              className="up glass"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px 16px',
                borderRadius: '999px',
                fontSize: '14px',
                color: '#C9CBD8'
              }}
            >
              <span
                className="pu"
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--ac)'
                }}
              ></span>
              {site.status}
            </div>
            <h1
              className="up"
              style={{
                animationDelay: '.1s',
                margin: '0',
                fontFamily: "'Sora',sans-serif",
                fontWeight: '700',
                fontSize: 'clamp(36px, 7vw, 76px)',
                lineHeight: '1.02',
                letterSpacing: '-.045em'
              }}
            >
              {`Saya ${trim(site.name)}, mahasiswa ${trim(site.jurusan)} yang bikin ide jadi `}
              <span
                style={{
                  fontFamily: "'Shippori Mincho',serif",
                  fontWeight: '800',
                  letterSpacing: '-.01em',
                  color: 'var(--ac)'
                }}
              >
                nyata.
              </span>
            </h1>
            <div
              className="sl"
              aria-hidden="true"
              style={{
                transformOrigin: 'left',
                height: '3px',
                width: 'min(260px, 55%)',
                background: 'var(--ac)',
                marginTop: '-6px',
                transform: 'rotate(-2deg)'
              }}
            ></div>
            <p
              className="up"
              style={{
                animationDelay: '.2s',
                margin: '0',
                fontSize: '18px',
                color: '#A4A6B8',
                maxWidth: '520px'
              }}
            >
              {`Mahasiswa semester ${trim(site.semester)} di ${trim(site.univ)}. ${trim(site.heroLine)}`}
            </p>
            <div
              className="up"
              style={{
                animationDelay: '.3s',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              <a
                className="btn"
                href="#proyek"
                style={{
                  padding: '15px 30px',
                  borderRadius: '999px',
                  background: 'var(--ac)',
                  color: '#08080C',
                  fontWeight: '600'
                }}
              >
                Lihat proyek →
              </a>
              <a
                className="btn"
                href="#kontak"
                style={{
                  padding: '13px 28px',
                  borderRadius: '999px',
                  border: '2px solid #34344A',
                  fontWeight: '600'
                }}
              >
                Hubungi saya
              </a>
            </div>
            <div
              className="up"
              style={{
                animationDelay: '.4s',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                paddingTop: '8px'
              }}
            >
              <div
                className="glass"
                style={{
                  padding: '10px 18px',
                  borderRadius: '16px'
                }}
              >
                <div
                  style={{
                    fontFamily: "'Sora',sans-serif",
                    fontWeight: '700',
                    fontSize: '22px',
                    lineHeight: '1.2'
                  }}
                >
                  {site.s1}
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: '#A4A6B8'
                  }}
                >
                  Proyek
                </div>
              </div>
              <div
                className="glass"
                style={{
                  padding: '10px 18px',
                  borderRadius: '16px'
                }}
              >
                <div
                  style={{
                    fontFamily: "'Sora',sans-serif",
                    fontWeight: '700',
                    fontSize: '22px',
                    lineHeight: '1.2'
                  }}
                >
                  {site.s2}
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: '#A4A6B8'
                  }}
                >
                  Organisasi
                </div>
              </div>
              <div
                className="glass"
                style={{
                  padding: '10px 18px',
                  borderRadius: '16px'
                }}
              >
                <div
                  style={{
                    fontFamily: "'Sora',sans-serif",
                    fontWeight: '700',
                    fontSize: '22px',
                    lineHeight: '1.2'
                  }}
                >
                  {site.s3}
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: '#A4A6B8'
                  }}
                >
                  Sertifikat
                </div>
              </div>
            </div>
          </div>
          <div
            className="up"
            style={{
              animationDelay: '.2s',
              flex: '1 1 280px',
              maxWidth: '340px',
              minWidth: '0',
              margin: '0 auto',
              position: 'relative',
              perspective: '1000px',
              padding: '24px 0'
            }}
          >
            <div
              className="fl"
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-30px',
                right: '-30px',
                top: '0',
                bottom: '0',
                borderRadius: '50%',
                background: 'radial-gradient(circle, color-mix(in srgb, var(--ac) 30%, transparent), transparent 68%)'
              }}
            ></div>
            <div
              className="sway"
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                padding: '22px 20px 20px',
                borderRadius: '28px',
                background: 'linear-gradient(160deg, rgba(255,255,255,.12), rgba(255,255,255,.03))',
                border: '1px solid rgba(255,255,255,.2)',
                boxShadow: '0 40px 80px -30px color-mix(in srgb, var(--ac) 60%, transparent)'
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '10px',
                  left: '50%',
                  width: '44px',
                  height: '8px',
                  marginLeft: '-22px',
                  borderRadius: '999px',
                  background: '#08080C',
                  border: '1px solid #34344A'
                }}
              ></span>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '8px',
                  paddingTop: '8px',
                  fontSize: '11px',
                  fontWeight: '600',
                  letterSpacing: '.14em',
                  textTransform: 'uppercase',
                  color: '#A4A6B8'
                }}
              >
                <span>Portofolio ID</span>
                <span>2026</span>
              </div>
              <div
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  width: '100%',
                  aspectRatio: '1 / 1',
                  background: '#1A1A26',
                  borderRadius: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#A4A6B8',
                  fontSize: '14px'
                }}
              >
                Foto kamu
                {site.photoHero && (
                  <img
                    src={site.photoHero}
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
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: '12px'
                }}
              >
                <div
                  style={{
                    minWidth: '0'
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Sora',sans-serif",
                      fontWeight: '700',
                      fontSize: '30px',
                      lineHeight: '1.1',
                      letterSpacing: '-.03em'
                    }}
                  >
                    {site.name}
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      color: '#A4A6B8'
                    }}
                  >
                    {`Mahasiswa ${trim(site.jurusan)}`}
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: "'Shippori Mincho',serif",
                    fontWeight: '800',
                    fontSize: '22px',
                    lineHeight: '1.2',
                    color: 'var(--ac)'
                  }}
                >
                  {site.kana}
                </span>
              </div>
              <div
                aria-hidden="true"
                style={{
                  height: '34px',
                  borderRadius: '4px',
                  opacity: '.55',
                  background:
                    'repeating-linear-gradient(90deg, #F2F2EA 0 2px, transparent 2px 5px, #F2F2EA 5px 6px, transparent 6px 10px)'
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
