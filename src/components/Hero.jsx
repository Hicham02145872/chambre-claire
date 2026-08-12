import { Polaroid } from './Polaroid'
import { photos } from '../data/site'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="halftone lightleak pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="wrap relative grid items-center gap-10 pb-14 pt-10 sm:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        <div className="lg:col-span-6">
          <p className="reveal film-label">
            Studio de photo instantanée
            <span className="mono normal-case tracking-normal text-ink-faint">— Paris &amp; Île-de-France</span>
          </p>

          <h1 className="reveal mt-4 font-display text-4xl font-black leading-[1.04] tracking-tight text-balance sm:text-6xl lg:text-[4.4rem]">
            La photo développée{' '}
            <em className="not-italic underline decoration-flash decoration-[6px] underline-offset-4">
              sous tes yeux
            </em>
            , en 90 secondes.
          </h1>

          <p className="hand reveal mt-4 text-2xl leading-relaxed text-ink-soft sm:text-3xl">
            Tirage réel, cadre personnalisé, légende manuscrite — la cabine vient à toi.
          </p>

          <div
            className="reveal mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
            style={{ animationDelay: '0.3s' }}
          >
            <a href="#reserver" className="btn-flash w-full justify-center sm:w-auto">
              Réserver une date
            </a>
            <a href="#cadres" className="btn-ghost w-full justify-center sm:w-auto">
              Choisir mon cadre
            </a>
          </div>

          <p
            className="reveal mt-6 font-mono text-[11px] uppercase leading-loose tracking-[0.18em] text-ink-soft"
            style={{ animationDelay: '0.4s' }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 bg-cream px-3.5 py-1.5 text-xs font-semibold tracking-[0.16em] text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-flash" aria-hidden="true" />
              Formules dès 380 €
            </span>
            <span className="mx-2 hidden sm:inline">·</span>
            <span className="block pt-1 sm:inline sm:pt-0">
              mariages · fêtes · entreprises — déplacement compris en Île-de-France
            </span>
          </p>
        </div>

        <div className="reveal relative lg:col-span-6" style={{ animationDelay: '0.15s' }}>
          <div className="relative mx-auto flex w-full max-w-md items-center justify-center pb-6 pt-2 sm:pb-14 sm:pt-10">
            <Polaroid
              src={photos.heroSide2}
              caption="rideau doré"
              date="juillet 2026"
              rotate={-6}
              tape="film"
              aspect="4/3"
              className="absolute left-0 top-0 z-0 hidden w-40 sm:block lg:w-44"
            />

            <div className="relative z-10 w-56 sm:w-72">
              <Polaroid
                src={photos.heroMain}
                caption="Laurent & Milo"
                date="30.06.2026"
                rotate={-2}
                tape="cream"
                developing
                aspect="4/3"
                className="w-full float"
                style={{ '--tilt': '-2deg' }}
              />
              <span
                className="mono absolute -right-6 -top-4 z-20 flex h-16 w-16 rotate-6 items-center justify-center rounded-full bg-flash text-center text-[10px] font-bold uppercase leading-tight tracking-wide text-cream shadow-[0_10px_24px_-10px_rgba(228,87,46,0.8)]"
                aria-hidden="true"
              >
                90 s
                <br />
                chimie
              </span>
            </div>

            <Polaroid
              src={photos.heroSide}
              caption="Emma & Tom"
              date="14.06.2026"
              rotate={5}
              tape="flash"
              className="absolute -bottom-0 right-0 z-20 hidden w-40 sm:block lg:w-44"
            />
          </div>

          <p className="mono mt-1 text-center text-[11px] uppercase tracking-[0.14em] text-ink-soft sm:tracking-[0.2em]">
            8.9 × 10.8 cm<span className="hidden sm:inline"> · chimie argentique</span> · tirage
            unique
          </p>
        </div>
      </div>
    </section>
  )
}
