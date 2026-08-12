export function Header() {
  const links = [
    { href: '#tirage', label: 'Le tirage' },
    { href: '#cadres', label: 'Cadres' },
    { href: '#formules', label: 'Formules' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <div className="wrap flex items-center justify-between gap-3 py-3">
        <a href="#top" className="flex items-center gap-2.5" aria-label="La Chambre Claire — retour en haut">
          <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
            <rect x="2" y="5" width="28" height="22" rx="2.5" fill="#fffcf4" stroke="#22332c" strokeWidth="2" />
            <rect x="5.5" y="8.5" width="15" height="13" rx="1" fill="#9bc4ac" />
            <circle cx="22.5" cy="10.5" r="1.6" fill="#e4572e" />
            <rect x="20.5" y="21" width="7" height="2" rx="1" fill="#22332c" />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight">
            Chambre Claire
            <span className="ml-1.5 hidden font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ink-soft sm:inline">
              studio instantané
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#reserver" className="btn-flash px-4 py-2 text-sm sm:px-6">
          Réserver une date
        </a>
      </div>
    </header>
  )
}
