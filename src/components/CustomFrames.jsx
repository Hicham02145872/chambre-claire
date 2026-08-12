import { useState } from 'react'
import { Polaroid } from './Polaroid'
import { frameTones, tapeColors, photos } from '../data/site'

const photoOptions = [
  { src: photos.heroMain, label: 'Laurent & Milo' },
  { src: photos.heroSide, label: 'Emma & Tom' },
  { src: photos.heroSide2, label: 'Rideau doré' },
  { src: photos.strips, label: 'Bandelette' },
]

export function CustomFrames() {
  const [tone, setTone] = useState(frameTones[0])
  const [tape, setTape] = useState(tapeColors[0])
  const [caption, setCaption] = useState('le tirage de la nuit')
  const [photo, setPhoto] = useState(photoOptions[0])

  return (
    <section id="cadres" className="relative bg-paper-2 py-20 sm:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="reveal film-label justify-center">Ton cadre, ta touche</p>
          <h2 className="reveal mt-5 font-display text-4xl font-black leading-[1.05] tracking-tight text-balance sm:text-5xl">
            Chaque tirage sort avec un cadre qui te ressemble.
          </h2>
          <p className="reveal mt-5 text-lg leading-relaxed text-ink-soft">
            Quatre couleurs de cadre, quatre rubans, une légende manuscrite. Compose le tien ici —
            c’est le même réglage qu’on applique le jour J.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            <div className="relative w-64 sm:w-72">
              <Polaroid
                src={photo.src}
                caption={caption || 'une légende…'}
                date="le jour J"
                rotate={-1.5}
                tape={tape.id}
                tone={tone.id}
                aspect="4/3"
                className="w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <p className="mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                  Cadre
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {frameTones.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTone(t)}
                      className={`flex h-11 items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold transition-all cursor-pointer ${
                        tone.id === t.id
                          ? 'border-ink bg-ink text-cream'
                          : 'border-ink/15 bg-cream text-ink hover:border-ink/40'
                      }`}
                      aria-pressed={tone.id === t.id}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-ink/20"
                        style={{ background: t.bg }}
                        aria-hidden="true"
                      />
                      {t.name}
                    </button>
                  ))}
                </div>

                <p className="mono mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                  Ruban de tape
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {tapeColors.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTape(t)}
                      className={`flex h-11 items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold transition-all cursor-pointer ${
                        tape.id === t.id
                          ? 'border-ink bg-ink text-cream'
                          : 'border-ink/15 bg-cream text-ink hover:border-ink/40'
                      }`}
                      aria-pressed={tape.id === t.id}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-ink/20"
                        style={{ background: t.bg }}
                        aria-hidden="true"
                      />
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="legende"
                  className="mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft"
                >
                  Légende manuscrite
                </label>
                <input
                  id="legende"
                  type="text"
                  value={caption}
                  maxLength={32}
                  onChange={(e) => setCaption(e.target.value)}
                  className="hand mt-3 w-full rounded-xl border-2 border-ink/15 bg-cream px-4 py-3 text-2xl text-ink outline-none transition-colors placeholder:text-ink-soft/50 focus:border-flash"
                  placeholder="ta légende…"
                />

                <p className="mono mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                  Photo d’exemple
                </p>
                <div className="mt-3 grid grid-cols-4 gap-2.5">
                  {photoOptions.map((p) => (
                    <button
                      key={p.src}
                      type="button"
                      onClick={() => setPhoto(p)}
                      className={`overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                        photo.src === p.src
                          ? 'border-flash'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                      aria-pressed={photo.src === p.src}
                      aria-label={p.label}
                    >
                      <img src={p.src} alt="" className="aspect-square w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-8 rounded-xl border border-film/25 bg-developer/30 px-5 py-4 text-sm leading-relaxed text-ink">
              <span className="font-semibold">Inclus dans toutes les formules :</span> le choix du
              cadre et du ruban, la légende manuscrite, la date imprimée. La photo que tu vois ici
              est un exemple — sur place, c’est la tienne.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
