/*
 * Swap-ready image component.
 * Replace placeholder with real image: add src="/images/your-file.jpg"
 * The label becomes the alt text when src is provided.
 *
 * Usage:
 *   <Img label="Officina — tornio CNC" aspect="16/9" />
 *   <Img src="/images/workshop.jpg" label="Officina — tornio CNC" aspect="16/9" />
 */
export default function Img({ src, label, aspect = '16/9', className = '', style = {}, overlay = false }) {
  return (
    <div
      className={`img-wrap ${className}`}
      style={{ aspectRatio: aspect, ...style }}
    >
      {src ? (
        <>
          <img src={src} alt={label} loading="lazy" />
          {overlay && (
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 50%)',
              pointerEvents: 'none',
            }} />
          )}
        </>
      ) : (
        <div className="img-ph" style={{ position: 'absolute', inset: 0 }}>
          <span className="img-ph-label">[IMG: {label}]</span>
        </div>
      )}
    </div>
  )
}
