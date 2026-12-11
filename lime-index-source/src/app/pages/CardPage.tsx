import { Link, useParams } from 'react-router'

import { bySlug, cards } from '../data/cards'
import { questionMessage, telLink, waLink } from '../lib/contact'
import { useInventory } from '../lib/inventory'
import { useLang } from '../lib/i18n'
import { CardTile } from '../components/CardTile'
import { Arrow, ButtonLink, Container, Eyebrow, Reveal } from '../components/ui'

export function CardPage() {
  const { slug } = useParams()
  const card = slug ? bySlug(slug) : undefined
  const { t, lang, cardName, cardSet } = useLang()
  const { status, photo } = useInventory()

  if (!card) {
    return (
      <Container className="py-24 text-center">
        <p className="font-display text-[40px] text-paper">{t.detail.notFound}</p>
        <ButtonLink to="/catalogue" variant="outline" className="mt-6">
          {t.common.back}
        </ButtonLink>
      </Container>
    )
  }

  const state = status(card.slug)
  const related = cards.filter((c) => c.slug !== card.slug && c.group === card.group).slice(0, 4)
  const specs: { label: string; value: string }[] = [
    { label: t.common.set, value: cardSet(card) },
    { label: t.common.cardNumber, value: card.number || '—' },
    { label: t.common.year, value: String(card.year) },
    { label: t.common.language, value: card.lang === 'fr' ? t.common.french : t.common.english },
    ...(card.variant === 'new' ? [{ label: t.common.print, value: t.common.newerPrint }] : []),
  ]

  return (
    <Container className="pt-6 sm:pt-10">
      <Link to="/catalogue" className="label inline-flex items-center gap-2 text-muted transition-colors hover:text-lime">
        <Arrow className="size-3.5 rotate-180" />
        {t.common.back}
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="ticks card-shadow relative border border-line bg-panel p-6 sm:p-10">
            <img src={photo(card.slug, card.image)} alt={`${cardName(card)} — ${cardSet(card)} ${card.number}`} className="mx-auto w-full max-w-[420px]" fetchPriority="high" />
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 text-[12px] text-faint">
            <span className="label">{cardSet(card)}</span>
            <span className="label text-lime">{card.number || t.common.newerPrint}</span>
          </div>
        </div>

        <div>
          <Eyebrow>{cardSet(card)}</Eyebrow>
          <h1 className="font-display mt-3 text-[52px] leading-[0.94] text-paper sm:text-[72px]">{cardName(card)}</h1>
          <div className="mt-6 border-y border-line py-4">
            <p className="flex items-baseline justify-between gap-4">
              <span className={`font-display text-[26px] italic ${state === 'available' ? 'text-lime' : 'text-paper'}`}>
                {state === 'available' ? t.common.priceOnRequest : t.status[state]}
              </span>
              <span className="label flex items-center gap-2 text-muted">
                <span className={`size-1.5 ${state === 'available' ? 'bg-lime' : 'bg-line2'}`} aria-hidden />
                {state === 'available' ? t.common.inStock : t.status[state]}
              </span>
            </p>
          </div>
          <p className="pretty mt-5 text-[15px] leading-relaxed text-muted">
            {state === 'sold' ? t.detail.soldNote : state === 'reserved' ? t.detail.reserveNote : t.common.priceNote}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {state === 'available' ? (
              <ButtonLink to={`/order?card=${card.slug}`} size="lg" className="w-full sm:w-auto">
                {t.detail.order}
              </ButtonLink>
            ) : (
              <span className="inline-flex h-13 w-full items-center justify-center border border-line2 px-7 text-[12px] font-medium uppercase tracking-[0.12em] text-muted sm:w-auto">
                {state === 'sold' ? t.detail.soldLead : t.status.reserved}
              </span>
            )}
            <a
              href={waLink(questionMessage(card, lang))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2.5 border border-line2 px-7 text-[12px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:border-lime hover:text-lime"
            >
              {t.detail.ask}
              <Arrow className="size-3.5" />
            </a>
          </div>
          <p className="mt-4 text-[12.5px] text-faint">
            <a href={telLink} className="text-paper underline decoration-line2 underline-offset-4 transition-colors hover:text-lime">
              +48 789 888 174
            </a>
          </p>

          <section className="mt-12">
            <h2 className="label text-faint">{t.detail.specs}</h2>
            <dl className="mt-4 border-t border-line">
              {specs.map((spec, i) => (
                <div key={spec.label + i} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
                  <dt className="text-[13.5px] text-muted">{spec.label}</dt>
                  <dd className="text-right text-[14px] text-paper">{spec.value}</dd>
                </div>
              ))}
            </dl>
            {card.verify && <p className="mt-3 text-[13px] text-lime">{t.common.verify}</p>}
          </section>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <CardNote title={t.detail.conditionTitle} body={t.detail.conditionBody} />
            <CardNote title={t.detail.deliveryTitle} body={t.detail.deliveryBody} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="pt-20 sm:pt-28">
          <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
            <h2 className="font-display text-[36px] text-paper sm:text-[44px]">{t.detail.related}</h2>
            <Link to="/catalogue" className="label shrink-0 text-muted transition-colors hover:text-lime">
              {t.common.allCards}
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {related.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.05}>
                <CardTile card={c} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </Container>
  )
}

function CardNote({ title, body }: { title: string; body: string }) {
  return (
    <div className="border-l border-lime/40 pl-4">
      <p className="label text-paper">{title}</p>
      <p className="pretty mt-2 text-[13.5px] leading-relaxed text-muted">{body}</p>
    </div>
  )
}
