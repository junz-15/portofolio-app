/** Satu baris di daftar proyek/sertifikat di panel: nomor, judul, tombol Edit dan Hapus. */
export default function ItemRow({ row }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '8px 8px 8px 14px',
        borderRadius: '14px',
        background: '#101018',
        border: `1px solid ${row.bd}`
      }}
    >
      <span
        aria-hidden="true"
        style={{
          flex: 'none',
          fontFamily: "'Sora',sans-serif",
          fontWeight: '700',
          fontSize: '14px',
          color: '#A4A6B8'
        }}
      >
        {row.num}
      </span>
      <span
        style={{
          flex: '1',
          minWidth: '0',
          fontSize: '15px',
          fontWeight: '500',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}
      >
        {row.title}
      </span>
      <button
        className="sm"
        aria-label={row.editLabel}
        onClick={row.edit}
        style={{
          flex: 'none',
          minHeight: '44px',
          padding: '10px 14px',
          borderRadius: '12px',
          border: '1px solid #34344A',
          background: 'transparent',
          color: '#F2F2EA',
          fontSize: '14px',
          cursor: 'pointer'
        }}
      >
        Edit
      </button>
      <button
        className="sm"
        aria-label={row.delAria}
        onClick={row.del}
        style={{
          flex: 'none',
          minHeight: '44px',
          padding: '10px 14px',
          borderRadius: '12px',
          border: `1px solid ${row.delBd}`,
          background: row.delBg,
          color: '#FF9A9A',
          fontSize: '14px',
          cursor: 'pointer'
        }}
      >
        {row.delLabel}
      </button>
    </div>
  );
}
