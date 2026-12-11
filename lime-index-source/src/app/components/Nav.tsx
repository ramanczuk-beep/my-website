import { Link } from 'react-router'

import { useLang } from '../lib/i18n'
import { Arrow, LangToggle } from './ui'

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-baseline gap-1.5 ${className}`} aria-label="Lime Index, home">
      <span className="font-display text-[27px] leading-none tracking-[-0.02em] text-paper">Lime Index</span>
      <span className="size-1.5 translate-y-[-3px] bg-lime transition-transform duration-300 group-hover:rotate-45" aria-hidden />
    </Link>
  )
}

export function Nav() {
  const { t } = useLang()
  const links = [
    { to: '/catalogue', label: t.nav.catalogue, n: '01' },
    { to: '/order', label: t.nav.order, n: '02' },
    { to: '/contact', label: t.nav.contact, n: '03' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-md">
      <div className="hidden border-b border-line sm:block">
        <div className="mx-auto flex h-8 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <p className="label text-faint">{t.nav.topbar}</p>
          <p className="label text-faint">
            {t.common.phone} <span className="text-paper">+48 789 888 174</span>
          </p>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <Wordmark />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="group flex items-baseline gap-1.5 text-[14px] text-muted transition-colors hover:text-paper">
              <span className="label text-faint transition-colors group-hover:text-lime">{l.n}</span>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <Link
            to="/contact"
            className="hidden h-9 items-center gap-2 border border-line2 px-4 text-[12px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:border-lime hover:text-lime sm:inline-flex"
          >
            {t.nav.ask}
            <Arrow className="size-3.5" />
          </Link>
          <Link to="/order" className="grid size-9 place-items-center bg-lime text-ink transition-colors hover:bg-paper md:hidden" aria-label={t.nav.order}>
            <Arrow />
          </Link>
        </div>
      </div>

      <nav className="flex items-center justify-between gap-4 overflow-x-auto border-t border-line px-5 py-2.5 text-[13px] md:hidden" aria-label="Main">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="shrink-0 text-muted transition-colors hover:text-paper">
            <span className="label mr-1.5 text-faint">{l.n}</span>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
