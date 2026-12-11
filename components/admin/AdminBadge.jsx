/** Tombol kecil di pojok untuk membuka panel saat sudah masuk sebagai admin. */
export default function AdminBadge({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'fixed',
        right: '16px',
        bottom: '16px',
        zIndex: '90',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '12px 18px',
        minHeight: '44px',
        borderRadius: '999px',
        border: '1px solid rgba(255,255,255,.28)',
        background: 'rgba(18,20,30,.7)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        backdropFilter: 'blur(20px) saturate(180%)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.4), 0 10px 30px -10px rgba(0,0,0,.6)',
        color: '#F2F2EA',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer'
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: '#5BE08A'
        }}
      ></span>
      Mode admin · Buka panel
    </button>
  );
}
