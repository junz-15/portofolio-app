/** Satu kartu di karusel. `offset` = jarak dari kartu terpilih (0 = di tengah). */
export default function ProjectCard({ project, offset, onPick }) {
  const distance = Math.abs(offset);
  const transform =
    'translate(-50%, -50%) translateX(' +
    offset * 58 +
    '%) translateZ(' +
    -Math.min(distance, 3) * 180 +
    'px) rotateY(' +
    -Math.max(-2, Math.min(2, offset)) * 34 +
    'deg)';
  const opacity = [1, 0.62, 0.28][distance] ?? 0;
  const zIndex = 10 - distance;
  const pointerEvents = distance === 0 || distance > 2 ? 'none' : 'auto';
  return (
    <div
      className="cf"
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: 'min(520px, 74vw)',
        transform,
        opacity,
        zIndex,
        borderRadius: '18px',
        overflow: 'hidden',
        background: '#08080C',
        border: '1px solid #25252F',
        boxShadow: '0 40px 80px -30px rgba(8,8,12,.55)'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '10px 14px',
          borderBottom: '1px solid #25252F'
        }}
      >
        <span
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#34344A'
          }}
        ></span>
        <span
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#34344A'
          }}
        ></span>
        <span
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#34344A'
          }}
        ></span>
        <span
          style={{
            flex: '1',
            minWidth: '0',
            marginLeft: '8px',
            padding: '3px 12px',
            borderRadius: '999px',
            background: '#101018',
            fontSize: '12px',
            color: '#A4A6B8',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          {project.url}
        </span>
      </div>
      {project.img && (
        <img
          src={project.img}
          alt={project.title}
          style={{
            display: 'block',
            width: '100%',
            aspectRatio: '16 / 10',
            objectFit: 'cover'
          }}
        />
      )}
      {!project.img && (
        <div
          style={{
            width: '100%',
            aspectRatio: '16 / 10',
            background: '#1A1A26',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            boxSizing: 'border-box',
            textAlign: 'center',
            color: '#A4A6B8',
            fontSize: '14px'
          }}
        >{`Screenshot: ${project.title}`}</div>
      )}
      <button
        aria-label={`Pilih ${project.title}`}
        onClick={onPick}
        style={{
          position: 'absolute',
          inset: '0',
          border: '0',
          padding: '0',
          background: 'transparent',
          cursor: 'pointer',
          pointerEvents
        }}
      ></button>
    </div>
  );
}
