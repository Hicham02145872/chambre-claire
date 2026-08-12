import { steps } from '../data/site'

export function Process() {
  return (
    <section className="relative bg-ink py-20 text-cream sm:py-28">
      <div className="halftone pointer-events-none absolute inset-0 opacity-[0.12]" aria-hidden="true" />
      <div className="wrap relative">
        <p className="reveal film-label text-developer!">Comment ça se passe</p>
        <h2 className="reveal mt-5 max-w-2xl font-display text-4xl font-black leading-[1.05] tracking-tight text-balance sm:text-5xl">
          De la pose au tirage, sous tes yeux.
        </h2>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className="reveal relative border-t-2 border-cream/15 pt-5"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <span className="font-mono text-sm font-semibold text-flash">{s.n}</span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-cream/85">{s.text}</p>
            </li>
          ))}
        </ol>

        <p className="reveal mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/70">
          Cabine montée en 20 minutes · opérateur·rice sur place · démontage compris
        </p>
      </div>
    </section>
  )
}
