import { Polaroid } from './Polaroid'
import { photos } from '../data/site'

const items = [
  {
    icon: '▚',
    title: 'Le tirage réel',
    text: 'Imprimé instantané, chimie argentique, pas un fichier. Chaque tirage est un objet unique qui vieillit comme une photo d’été.',
  },
  {
    icon: '✎',
    title: 'La légende manuscrite',
    text: '« la bande de la rentrée », « Emma & Tom » — une légende écrite à la main par notre studio sur chaque tirage.',
  },
  {
    icon: '▢',
    title: 'Le cadre personnalisé',
    text: 'Blanc polaroid, vert chimie, flash ou encre. Tape, angle mort, passe-partout : on compose le cadre avec toi.',
  },
  {
    icon: '✕',
    title: 'La date imprimée',
    text: 'Lieu, date et événement imprimés en bas du tirage. Jamais d’eau sur la photo, jamais de perte de souvenir.',
  },
]

export function Deliverables() {
  return (
    <section id="tirage" className="relative py-20 sm:py-28">
      <div className="wrap">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="reveal film-label">Ce que tu repars avec</p>
            <h2 className="reveal mt-5 font-display text-4xl font-black leading-[1.05] tracking-tight text-balance sm:text-5xl">
              Pas un fichier.
              <br />
              Un tirage dans la main.
            </h2>
            <p className="reveal mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
              La cabine imprime un objet que tu peux coller au frigo, signer, offrir, perdre et
              retrouver dans dix ans. C’est le seul souvenir qui ne dépend pas d’un téléphone.
            </p>
            <div className="reveal mt-8 flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:flex-row">
              <a href="#reserver" className="btn-ink w-full justify-center sm:w-auto">
                Voir les formules
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {items.map((it) => (
                <article
                  key={it.title}
                  className="reveal rounded-2xl border border-ink/10 bg-cream/60 p-6 shadow-[0_10px_30px_-18px_rgba(34,51,44,0.3)]"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 items-center justify-center font-mono text-lg text-flash"
                      aria-hidden="true"
                    >
                      {it.icon}
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight">{it.title}</h3>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{it.text}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex items-center justify-center gap-8">
              <Polaroid
                src={photos.strips}
                caption="bandelette du soir"
                date="27.06.2026"
                rotate={2}
                tape="film"
                aspect="4/3"
                className="w-44 sm:w-52"
              />
              <div className="hidden max-w-[220px] sm:block">
                <p className="hand text-2xl leading-snug text-ink-soft">
                  « On l’a gardée dans le portefeuille. »
                </p>
                <p className="mono mt-3 text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                  Clara, mariage — 06.2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
