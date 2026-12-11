/** Satu isian di panel: teks pendek, teks panjang, gambar, atau PDF. */
export default function FieldInput({ field }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
      }}
    >
      <label
        htmlFor={field.id}
        style={{
          fontSize: '13px',
          color: '#A4A6B8'
        }}
      >
        {field.label}
      </label>
      {field.hint && (
        <p
          style={{
            margin: '0',
            fontSize: '12px',
            color: '#8A8CA0'
          }}
        >
          {field.hint}
        </p>
      )}
      {field.kind === 'image' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}
        >
          {field.value && (
            <img
              src={field.value}
              alt="Pratinjau gambar"
              style={{
                display: 'block',
                width: '100%',
                maxHeight: '200px',
                objectFit: 'cover',
                borderRadius: '12px',
                border: '1px solid #25252F'
              }}
            />
          )}
          <input id={field.id} className="fld" type="file" accept="image/*" onChange={field.onFile} />
          {field.value && (
            <button
              className="sm"
              onClick={field.clear}
              style={{
                alignSelf: 'flex-start',
                minHeight: '44px',
                padding: '10px 18px',
                borderRadius: '999px',
                border: '1px solid #34344A',
                background: 'transparent',
                color: '#FF9A9A',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              Hapus gambar
            </button>
          )}
        </div>
      )}
      {field.kind === 'pdf' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}
        >
          {field.value && (
            <a
              href={field.value}
              target="_blank"
              rel="noopener"
              style={{
                color: 'var(--ac)',
                fontSize: '14px',
                wordBreak: 'break-all'
              }}
            >
              CV saat ini: buka PDF ↗
            </a>
          )}
          <input id={field.id} className="fld" type="file" accept="application/pdf,.pdf" onChange={field.onFile} />
          {field.value && (
            <button
              className="sm"
              onClick={field.clear}
              style={{
                alignSelf: 'flex-start',
                minHeight: '44px',
                padding: '10px 18px',
                borderRadius: '999px',
                border: '1px solid #34344A',
                background: 'transparent',
                color: '#FF9A9A',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              Hapus CV
            </button>
          )}
        </div>
      )}
      {field.kind === 'text' && (
        <input
          id={field.id}
          className="fld"
          type="text"
          autoComplete="off"
          value={field.value}
          onChange={field.onChange}
        />
      )}
      {field.kind === 'textarea' && (
        <textarea
          id={field.id}
          className="fld"
          rows={field.rows}
          style={{
            resize: 'vertical'
          }}
          value={field.value}
          onChange={field.onChange}
        ></textarea>
      )}
    </div>
  );
}
