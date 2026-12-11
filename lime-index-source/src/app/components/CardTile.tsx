import { Link } from 'react-router'

import type { Card } from '../data/cards'
import { useInventory } from '../lib/inventory'
import { useLang } from '../lib/i18n'
import { cx } from '../lib/cx'
import { Arrow } from './ui'

export function CardTile({ card, priority }: { card: Card; priority?: boolean }) {
  const { t, cardName, cardSet } = useLang()
  const { status, photo } = useInventory()
  const state = status(card.slug)

  return (
    <Link to={`/card/${card.slug}`} className="group block">
      <div className="ticks relative border border-line bg-panel transition-colors duration-300 group-hover:border-line2">
        <div className="aspect-[5/7] p-3.5">
          <img
            src={photo(card.slug, card.image)}
            alt={`${cardName(card)} — ${cardSet(card)} ${card.number}`}
            loading={priority ? 'eager' : 'lazy'}
            className={cx(
              'size-full object-contain transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]',
              state === 'sold' && 'opacity-55',
            )}
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between gap-2 border-t border-line bg-ink/85 px-3.5 py-2.5 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="label text-paper">{state === 'available' ? t.common.askPrice : t.common.view}</span>
          <Arrow className="size-3.5 text-lime" />
        </div>
        {card.verify && state === 'available' && (
          <span className="label absolute left-3.5 top-3.5 bg-ink/80 px-2 py-1 text-lime">{t.common.verify}</span>
        )}
        {state !== 'available' && (
          <span
            className={cx(
              'label absolute right-3.5 top-3.5 px-2 py-1',
              state === 'sold' ? 'bg-paper text-ink' : 'border border-line2 bg-ink/85 text-paper backdrop-blur',
            )}
          >
            {t.status[state]}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="font-display truncate text-[23px] leading-none text-paper">{cardName(card)}</h3>
        <span className="label mt-1 shrink-0 text-faint">{card.number || t.common.newerPrint}</span>
      </div>
      <p className="mt-2 truncate text-[13px] text-muted">
        {cardSet(card)} · {card.year}
      </p>
      <p className="mt-2.5 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted">
        <span className={cx('size-1', state === 'sold' ? 'bg-line2' : 'bg-lime')} aria-hidden />
        {state === 'available' ? t.common.priceOnRequest : t.status[state]}
      </p>
    </Link>
  )
}
