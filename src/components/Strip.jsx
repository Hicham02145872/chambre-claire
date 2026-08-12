const items = [
  '90 secondes de développement',
  'tirage réel 8.9 × 10.8 cm',
  'cadre au choix',
  'légende manuscrite',
  'date imprimée',
  'livre d’or',
  'déplacement Île-de-France',
  'sans fichier, sans perte',
]

export function Strip() {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden bg-film py-3" aria-hidden="true">
      <div className="flex w-max" style={{ animation: 'marquee 28s linear infinite' }}>
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {row.map((item, i) => (
              <span
                key={`${half}-${i}`}
                className="flex items-center font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-cream/90"
              >
                <span className="px-6">{item}</span>
                <span className="text-flash">✕</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
