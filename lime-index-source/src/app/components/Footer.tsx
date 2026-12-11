import { Link } from 'react-router'

import { useLang } from '../lib/i18n'
import { telLink } from '../lib/contact'
import { Container } from './ui'
import { Wordmark } from './Nav'

export function Footer() {
  const { t } = useLang()

  const columns = [
    {
      title: t.footer.shop,
      links: [
        { to: '/catalogue', label: t.nav.catalogue },
        { to: '/catalogue?group=vintage', label: t.catalogue.filters.vintage },
        { to: '/catalogue?group=modern', label: t.catalogue.filters.modern },
        { to: '/catalogue?group=promo', label: t.catalogue.filters.promo },
        { to: '/catalogue?group=energy', label: t.catalogue.filters.energy },
      ],
    },
    {
      title: t.footer.help,
      links: [
        { to: '/order', label: t.footer.orderLink },
        { to: '/contact', label: t.footer.faq },
        { to: '/contact', label: t.footer.delivery },
        { to: '/contact', label: t.footer.condition },
      ],
    },
    {
      title: t.footer.about,
      links: [
        { to: '/contact', label: t.footer.contactLink },
        { to: '/order', label: t.footer.orderLink },
      ],
    },
  ]

  return (
    <footer className="mt-24 border-t border-line bg-panel">
      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1.2fr]">
          <div>
            <Wordmark />
            <p className="pretty mt-4 max-w-xs text-[14px] leading-relaxed text-muted">{t.footer.tagline}</p>
            <a href={telLink} className="font-display mt-6 inline-block text-[32px] text-paper transition-colors hover:text-lime sm:text-[40px]">
              +48 789 888 174
            </a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="label text-faint">{col.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={l.label + l.to}>
                      <Link to={l.to} className="text-[14px] text-muted transition-colors hover:text-lime">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-faint sm:flex-row sm:items-start sm:justify-between">
          <p>© {new Date().getFullYear()} Lime Index. {t.footer.rights}</p>
          <p className="max-w-md sm:text-right">{t.footer.legal}</p>
        </div>
      </Container>
    </footer>
  )
}
