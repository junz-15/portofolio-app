import { parseSkillRows } from '@/lib/format';

/** Satu kartu bidang kemampuan: judul + daftar "kemampuan | tool". */
function SkillCard({ title, rows }) {
  return (
    <div
      className="glass rv"
      style={{
        flex: '1 1 360px',
        minWidth: '0',
        borderRadius: '24px',
        padding: '28px',
        boxSizing: 'border-box'
      }}
    >
      <span
        style={{
          display: 'inline-block',
          padding: '6px 18px',
          borderRadius: '999px',
          background: '#F2F2EA',
          color: '#08080C',
          fontSize: '14px',
          fontWeight: '600',
          marginBottom: '12px'
        }}
      >
        {title}
      </span>
      {rows.map((r, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px 16px',
            padding: '14px 0',
            borderBottom: i === rows.length - 1 ? 'none' : '1px solid rgba(255,255,255,.12)'
          }}
        >
          <span
            style={{
              fontWeight: '500'
            }}
          >
            {r.name}
          </span>
          {r.tools && (
            <span
              style={{
                padding: '3px 10px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,.1)',
                fontSize: '12px'
              }}
            >
              {r.tools}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Skills({ site }) {
  return (
    <section
      id="kemampuan"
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
          03 / Kemampuan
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
          {`Kemampuan `}
          <span
            style={{
              fontFamily: "'Shippori Mincho',serif",
              fontWeight: '800',
              color: 'var(--ac)'
            }}
          >
            utama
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
          {site.skillIntro}
        </p>
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '24px'
        }}
      >
        <SkillCard title={site.g1} rows={parseSkillRows(site.g1rows)} />
        <SkillCard title={site.g2} rows={parseSkillRows(site.g2rows)} />
      </div>
    </section>
  );
}
