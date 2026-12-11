import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

import { cards, type Group } from '../data/cards'
import { useLang } from '../lib/i18n'
import { CardTile } from '../components/CardTile'
import { Container, Eyebrow, Button } from '../components/ui'
import { cx } from '../lib/cx'

const groups: (Group | 'all')[] = ['all', 'vintage', 'modern', 'promo', 'energy']

export function Catalogue() {
  const { t } = useLang()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const group = (params.get('group') ?? 'all') as Group | 'all'

  function setGroup(next: Group | 'all') {
    const merged = new URLSearchParams(params)
    if (next === 'all') merged.delete('group')
    else merged.set('group', next)
    setParams(merged, { replace: true })
  }

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return cards.filter((card) => {
      if (group !== 'all' && card.group !== group) return false
      if (!q) return true
      return [card.name, card.nameRu, card.set, card.setRu, card.number].some((value) => value.toLowerCase().includes(q))
    })
  }, [group, query])

  return (
    <Container className="pt-10 sm:pt-14">
      <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-end">
        <div>
          <Eyebrow>{t.catalogue.eyebrow}</Eyebrow>
          <h1 className="font-display mt-3 text-[56px] leading-none text-paper sm:text-[80px]">
            {t.catalogue.title}
            <span aria-hidden className="ml-4 align-top text-[18px] tracking-normal text-lime">
              {cards.length}
            </span>
          </h1>
        </div>
        <label className="relative block">
          <span className="sr-only">{t.catalogue.search}</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.catalogue.search}
            className="h-12 w-full border border-line2 bg-panel pl-4 pr-10 text-[14px] text-paper placeholder:text-faint focus:border-lime focus:outline-none"
          />
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-faint" aria-hidden>
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" strokeLinecap="square" />
          </svg>
        </label>
      </div>

      <p className="pretty mt-5 max-w-xl text-[14.5px] leading-relaxed text-muted">{t.catalogue.lead}</p>

      <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-line py-3">
        {groups.map((g) => {
          const active = group === g
          const count = g === 'all' ? cards.length : cards.filter((c) => c.group === g).length
          return (
            <button
              key={g}
              type="button"
              onClick={() => setGroup(g)}
              aria-pressed={active}
              className={cx(
                'label h-8 px-3 transition-colors',
                active ? 'bg-lime text-ink' : 'border border-line2 text-muted hover:border-lime hover:text-lime',
              )}
            >
              {t.catalogue.filters[g]}
              <span className={cx('ml-2 tabular-nums', active ? 'text-ink/60' : 'text-faint')}>{count}</span>
            </button>
          )
        })}
        <span className="label ml-auto hidden text-faint sm:block">
          {list.length} {t.catalogue.results}
        </span>
      </div>

      {list.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4">
          {list.map((card, i) => (
            <CardTile key={card.slug} card={card} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="mt-16 border border-line bg-panel p-10 text-center">
          <p className="font-display text-[32px] text-paper">{t.catalogue.empty}</p>
          <p className="mx-auto mt-2 max-w-sm text-[14px] text-muted">{t.catalogue.emptyHint}</p>
          <Button
            variant="outline"
            className="mt-6"
            onClick={() => {
              setQuery('')
              setGroup('all')
            }}
          >
            {t.catalogue.filters.all}
          </Button>
        </div>
      )}
    </Container>
  )
}
