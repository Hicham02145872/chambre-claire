const TONES = {
  cream: { bg: '#fffcf4', fg: '#22332c' },
  film: { bg: '#2e6b4e', fg: '#fffcf4' },
  flash: { bg: '#e4572e', fg: '#fffcf4' },
  ink: { bg: '#22332c', fg: '#fffcf4' },
}

export function Polaroid({
  src,
  alt = '',
  caption,
  date,
  rotate = 0,
  tape = 'cream',
  developing = false,
  tone = 'cream',
  aspect = 'square',
  className = '',
  style = {},
}) {
  const t = TONES[tone] ?? TONES.cream
  const tapeBg = {
    cream: 'rgba(255,252,244,0.75)',
    film: 'rgba(155,196,172,0.75)',
    flash: 'rgba(228,87,46,0.85)',
    ink: 'rgba(34,51,44,0.8)',
  }
  const tapePos = { top: '-0.75rem', left: '50%', marginLeft: '-2.5rem' }

  return (
    <figure
      className={`polaroid ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
    >
      <div className="polaroid__img" style={{ aspectRatio: aspect === '4/5' ? '4/5' : aspect === '4/3' ? '4/3' : '1' }}>
        <img
          className={`polaroid__photo ${developing ? 'developing__photo' : ''}`}
          src={src}
          alt={alt}
          loading={developing ? 'eager' : 'lazy'}
        />
        {developing && <div className="polaroid__wash developing__wash" aria-hidden="true" />}
      </div>
      <div className="polaroid__foot" style={{ color: t.fg }}>
        {caption && <span className="hand text-lg leading-none">{caption}</span>}
        {date && (
          <span className="mono text-[10px] font-medium tracking-[0.14em] opacity-80">{date}</span>
        )}
      </div>
      {tape && (
        <span
          className="tape"
          style={{ ...tapePos, background: tapeBg[tape] ?? tapeBg.cream, transform: 'rotate(-4deg)' }}
          aria-hidden="true"
        />
      )}
    </figure>
  )
}
