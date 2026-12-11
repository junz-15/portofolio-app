import { socialLinks } from '@/lib/format';

/** Kontak: media sosial, mockup HP, dan tombol Download CV. */
export default function Contact({ site }) {
  const links = socialLinks(site);
  return (
    <section
      id="kontak"
      style={{
        background: '#EFEDE6',
        color: '#08080C',
        clipPath: 'polygon(0 0, 100% 40px, 100% 100%, 0 100%)'
      }}
    >
      <div
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '136px 32px 96px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '40px'
        }}
      >
        <div
          className="rv"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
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
              color: 'var(--acd)'
            }}
          >
            05 / Kontak
          </p>
          <h2
            style={{
              margin: '0',
              fontFamily: "'Sora',sans-serif",
              fontWeight: '700',
              fontSize: 'clamp(40px, 8vw, 96px)',
              lineHeight: '1',
              letterSpacing: '-.05em'
            }}
          >
            {site.closing}
          </h2>
          <p
            style={{
              margin: '0',
              fontSize: '18px',
              color: '#4A4C5C'
            }}
          >
            {site.contactLine}
          </p>
        </div>
        <div
          className="rv"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'stretch',
            justifyContent: 'center',
            gap: '24px',
            width: '100%'
          }}
        >
          <div
            style={{
              flex: '0 1 230px',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                border: '8px solid #08080C',
                borderRadius: '40px',
                overflow: 'hidden',
                background: '#08080C',
                boxShadow: '0 30px 60px -30px rgba(8,8,12,.5)'
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '0',
                  left: '50%',
                  width: '70px',
                  height: '18px',
                  marginLeft: '-35px',
                  borderRadius: '0 0 12px 12px',
                  background: '#08080C',
                  zIndex: '1'
                }}
              ></span>
              <div
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  width: '100%',
                  aspectRatio: '9 / 16',
                  background: '#1A1A26',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#A4A6B8',
                  fontSize: '14px',
                  textAlign: 'center'
                }}
              >
                Proyek terbaru
                {site.photoPhone && (
                  <img
                    src={site.photoPhone}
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
            </div>
          </div>
          <div
            style={{
              flex: '1 1 240px',
              maxWidth: '300px',
              minWidth: '0',
              background: '#FFFFFF',
              border: '1px solid #D5D2C8',
              borderRadius: '24px',
              padding: '24px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '12px'
            }}
          >
            <div
              style={{
                position: 'relative',
                overflow: 'hidden',
                width: '88px',
                height: '88px',
                borderRadius: '50%',
                background: '#E4E1D8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#4A4C5C',
                fontSize: '12px'
              }}
            >
              Avatar
              {site.avatar && (
                <img
                  src={site.avatar}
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
                fontFamily: "'Sora',sans-serif",
                fontWeight: '700',
                fontSize: '20px'
              }}
            >
              {site.name}
            </div>
            <div
              style={{
                fontSize: '14px',
                color: '#4A4C5C'
              }}
            >
              {site.platform}
            </div>
            <a
              className="btn"
              href="#kontak"
              style={{
                padding: '11px 24px',
                borderRadius: '999px',
                background: '#08080C',
                color: '#F2F2EA',
                fontWeight: '600',
                fontSize: '14px'
              }}
            >
              Klik di sini ↗
            </a>
          </div>
          <div
            style={{
              flex: '1 1 320px',
              maxWidth: '380px',
              minWidth: '0',
              background: '#FFFFFF',
              border: '1px solid #D5D2C8',
              borderRadius: '24px',
              padding: '12px 20px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <a
              className="lk"
              href={links.instagram}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 0',
                borderBottom: '1px solid #E4E1D8'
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
                IG
              </span>
              <span
                style={{
                  flex: '1',
                  minWidth: '0',
                  fontSize: '15px',
                  overflowWrap: 'anywhere'
                }}
              >
                {site.ig}
              </span>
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
            <a
              className="lk"
              href={links.linkedin}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 0',
                borderBottom: '1px solid #E4E1D8'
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
                LI
              </span>
              <span
                style={{
                  flex: '1',
                  minWidth: '0',
                  fontSize: '15px',
                  overflowWrap: 'anywhere'
                }}
              >
                {site.linkedin}
              </span>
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
            <a
              className="lk"
              href={links.github}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 0',
                borderBottom: '1px solid #E4E1D8'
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
                GH
              </span>
              <span
                style={{
                  flex: '1',
                  minWidth: '0',
                  fontSize: '15px',
                  overflowWrap: 'anywhere'
                }}
              >
                {site.github}
              </span>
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
            <a
              className="lk"
              href={links.whatsapp}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 0',
                borderBottom: '1px solid #E4E1D8'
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
                WA
              </span>
              <span
                style={{
                  flex: '1',
                  minWidth: '0',
                  fontSize: '15px',
                  overflowWrap: 'anywhere'
                }}
              >
                {site.wa}
              </span>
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
            <a
              className="lk"
              href={links.email}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 0'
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
                @
              </span>
              <span
                style={{
                  flex: '1',
                  minWidth: '0',
                  fontSize: '15px',
                  overflowWrap: 'anywhere'
                }}
              >
                {site.email}
              </span>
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
          </div>
        </div>
        {site.cvUrl && (
          <a
            className="btn rv"
            href={site.cvUrl}
            target="_blank"
            rel="noopener"
            style={{
              padding: '15px 32px',
              borderRadius: '999px',
              background: 'var(--acd)',
              color: '#FFFFFF',
              fontWeight: '600'
            }}
          >
            Download CV ↓
          </a>
        )}
      </div>
    </section>
  );
}
