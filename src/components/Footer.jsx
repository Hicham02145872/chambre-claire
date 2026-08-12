export function Footer() {
  return (
    <footer className="border-t border-ink/10 py-12">
      <div className="wrap flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-xl font-black tracking-tight">La Chambre Claire</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
            Studio de photo instantanée — Paris &amp; Île-de-France
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Liens du pied de page">
          <a href="#tirage" className="text-sm font-semibold text-ink-soft hover:text-ink">Le tirage</a>
          <a href="#cadres" className="text-sm font-semibold text-ink-soft hover:text-ink">Cadres</a>
          <a href="#formules" className="text-sm font-semibold text-ink-soft hover:text-ink">Formules</a>
          <a href="#reserver" className="text-sm font-semibold text-ink-soft hover:text-ink">Réserver</a>
        </nav>

        <p className="max-w-[240px] text-xs leading-relaxed text-ink-soft">
          Photos d’illustration : Pexels (licence libre). Les tirages sur place sont des photos
          réelles de votre événement.
        </p>
      </div>
      <p className="wrap mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft/70">
        © 2026 La Chambre Claire — chimie argentique &amp; bons souvenirs
      </p>
    </footer>
  )
}
