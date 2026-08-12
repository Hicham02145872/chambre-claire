import { Polaroid } from './Polaroid'
import { gallery } from '../data/site'

const rotates = [-3, 2, -1, 4, -4, 2, -2, 3]

export function Gallery() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="reveal film-label">Souvenirs</p>
            <h2 className="reveal mt-5 font-display text-4xl font-black leading-[1.05] tracking-tight text-balance sm:text-5xl">
              La chambre claire en tournée.
            </h2>
          </div>
          <p className="reveal max-w-xs text-sm leading-relaxed text-ink-soft">
            Photos d’illustration (libres de droits, Pexels). Chez toi, la cabine imprime tes vrais
            souvenirs.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {gallery.map((g, i) => (
            <div
              key={`${g.caption}-${i}`}
              className="reveal transition-transform duration-300 hover:z-10 hover:scale-[1.03]"
              style={{ animationDelay: `${(i % 4) * 0.08}s` }}
            >
              <Polaroid
                src={g.src}
                caption={g.caption}
                date={g.date}
                rotate={rotates[i % rotates.length]}
                tape={i % 3 === 0 ? 'film' : i % 3 === 1 ? 'cream' : 'flash'}
                aspect={g.src.includes('bandelette') || g.src.includes('soiree') ? '4/5' : '4/3'}
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
