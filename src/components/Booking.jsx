export function Booking() {
  const wa = 'https://wa.me/33600000000?text=' + encodeURIComponent(
    'Bonjour, je souhaite réserver la cabine photo instantanée pour un événement.'
  )

  return (
    <section id="reserver" className="relative overflow-hidden bg-film py-20 text-cream sm:py-28">
      <div className="halftone pointer-events-none absolute inset-0 opacity-[0.12]" aria-hidden="true" />
      <div className="lightleak pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="wrap relative mx-auto max-w-4xl text-center">
        <p className="reveal film-label justify-center text-developer!">Réservation</p>
        <h2 className="reveal mt-5 font-display text-4xl font-black leading-[1.05] tracking-tight text-balance sm:text-6xl">
          La cabine vient chez toi.
          <br />
          La date, c’est toi qui la choisis.
        </h2>
        <p className="reveal mt-6 mx-auto max-w-xl text-lg leading-relaxed text-cream/85">
          Mariage, anniversaire, soirée d’entreprise. Écris-nous avec ta date et le nombre de
          personnes — on te répond sous 24 h avec une confirmation.
        </p>

        <div className="reveal mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a href={wa} className="btn-flash w-full justify-center sm:w-auto" target="_blank" rel="noreferrer">
            Réserver sur WhatsApp
          </a>
          <a href="mailto:bonjour@chambre-claire.fr" className="btn-ghost w-full justify-center border-cream/30 text-cream hover:border-cream hover:bg-cream/10 sm:w-auto">
            bonjour@chambre-claire.fr
          </a>
        </div>

        <p className="reveal mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/80">
          Formules dès 380 € · réponse sous 24 h · acompte 30 % · annulation gratuite jusqu’à 15 jours avant
        </p>
      </div>
    </section>
  )
}
