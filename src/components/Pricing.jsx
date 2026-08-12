import { prices } from '../data/site'

export function Pricing() {
  return (
    <section id="formules" className="relative py-20 sm:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="reveal film-label justify-center">Formules</p>
          <h2 className="reveal mt-5 font-display text-4xl font-black leading-[1.05] tracking-tight text-balance sm:text-5xl">
            Trois formats, zéro piège.
          </h2>
          <p className="reveal mt-5 text-lg leading-relaxed text-ink-soft">
            Déplacement compris en Île-de-France. Les tirages supplémentaires ne coûtent rien de
            plus.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {prices.map((p, i) => (
            <article
              key={p.name}
              className={`reveal relative flex flex-col rounded-2xl border-2 p-7 ${
                p.highlighted
                  ? 'border-film bg-ink text-cream shadow-[0_24px_50px_-24px_rgba(31,77,56,0.6)]'
                  : 'border-ink/10 bg-cream/70'
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {p.highlighted && (
                <span className="mono absolute -top-3.5 left-6 rounded-full bg-flash px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cream">
                  Le plus choisi
                </span>
              )}
              <header className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl font-bold tracking-tight">{p.name}</h3>
                <span
                  className={`mono text-[11px] uppercase tracking-[0.16em] ${
                    p.highlighted ? 'text-developer' : 'text-ink-faint'
                  }`}
                >
                  {p.time}
                </span>
              </header>

              <p
                className={`mt-6 font-mono text-sm ${
                  p.highlighted ? 'text-developer' : 'text-film'
                }`}
              >
                {p.prints}
              </p>
              <p className="mt-1 font-display text-5xl font-black tracking-tight">{p.price}</p>

              <ul className="mt-7 flex flex-1 flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px] leading-snug">
                    <span className={`mt-0.5 ${p.highlighted ? 'text-flash' : 'text-film'}`} aria-hidden="true">
                      ✕
                    </span>
                    <span className={p.highlighted ? 'text-cream/90' : 'text-ink-soft'}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#reserver"
                className={`mt-8 w-full justify-center ${p.highlighted ? 'btn-flash' : 'btn-ink'}`}
              >
                {p.cta}
              </a>
            </article>
          ))}
        </div>

        <p className="reveal mt-10 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
          Devis entreprise & événement sur-mesure sur demande
        </p>
      </div>
    </section>
  )
}
