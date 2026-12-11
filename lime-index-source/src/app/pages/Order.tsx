import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'

import { bySlug, cards, type Card } from '../data/cards'
import { normalizePolish, orderMessage, orderReference, telLink, waLink } from '../lib/contact'
import { useInventory } from '../lib/inventory'
import { useLang } from '../lib/i18n'
import { Arrow, Button, Container, Eyebrow, Field, inputClass } from '../components/ui'
import { cx } from '../lib/cx'

interface Sent {
  reference: string
  message: string
  name: string
  card: Card
  phone: string
}

type Errors = Partial<Record<'name' | 'card' | 'phone', string>>

export function Order() {
  const { t, lang, cardName, cardSet } = useLang()
  const { status, photo } = useInventory()
  const [params] = useSearchParams()
  const [name, setName] = useState('')
  const [cardSlug, setCardSlug] = useState(params.get('card') ?? '')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<Sent | null>(null)

  const selected = bySlug(cardSlug)
  const selectedSold = Boolean(selected && status(selected.slug) === 'sold')
  const availableCards = cards.filter((card) => status(card.slug) !== 'sold')

  function submit(e: FormEvent) {
    e.preventDefault()
    const next: Errors = {}
    if (name.trim().length < 2) next.name = t.order.errors.name
    if (!selected) next.card = t.order.errors.card
    else if (status(selected.slug) === 'sold') next.card = t.order.errors.sold
    const digits = normalizePolish(phone)
    if (!digits) next.phone = t.order.errors.phone
    setErrors(next)
    if (Object.keys(next).length > 0 || !selected || !digits || status(selected.slug) === 'sold') return

    const message = orderMessage({ name: name.trim(), card: selected, phone: digits, lang })
    const reference = orderReference()
    setSent({ reference, message, name: name.trim(), card: selected, phone: digits })
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <Container className="pt-10 sm:pt-14">
      <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-end">
        <div>
          <Eyebrow>{t.order.eyebrow}</Eyebrow>
          <h1 className="font-display mt-3 max-w-xl text-[48px] leading-[0.94] text-paper sm:text-[68px]">{t.order.title}</h1>
        </div>
        <p className="pretty text-[14.5px] leading-relaxed text-muted lg:pb-2">{t.order.lead}</p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-16">
        <div>
          {sent ? (
            <SuccessCard sent={sent} onReset={() => setSent(null)} />
          ) : (
            <form onSubmit={submit} noValidate className="border border-line bg-panel p-6 sm:p-8">
              <div className="flex flex-col gap-6">
                <Field label={t.order.name} htmlFor="name" error={errors.name}>
                  <input
                    id="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                    }}
                    placeholder={t.order.namePlaceholder}
                    autoComplete="name"
                    className={cx(inputClass, errors.name && 'border-lime')}
                    aria-invalid={Boolean(errors.name)}
                  />
                </Field>

                <Field label={t.order.card} htmlFor="card" error={errors.card} hint={selectedSold ? t.order.errors.sold : undefined}>
                  <div className="relative">
                    <select
                      id="card"
                      value={cardSlug}
                      onChange={(e) => {
                        setCardSlug(e.target.value)
                        if (errors.card) setErrors((prev) => ({ ...prev, card: undefined }))
                      }}
                      className={cx(inputClass, 'appearance-none pr-10', !cardSlug && 'text-faint', errors.card && 'border-lime')}
                      aria-invalid={Boolean(errors.card)}
                    >
                      <option value="">{t.order.cardPlaceholder}</option>
                      {availableCards.map((card) => (
                        <option key={card.slug} value={card.slug} className="text-paper">
                          {cardName(card)} — {cardSet(card)} {card.number || `(${t.common.newerPrint})`}
                        </option>
                      ))}
                    </select>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-faint" aria-hidden>
                      <path d="m6 9 6 6 6-6" strokeLinecap="square" />
                    </svg>
                  </div>
                </Field>

                <Field label={t.order.phone} htmlFor="phone" hint={t.order.phoneHint} error={errors.phone}>
                  <div className={cx('flex h-12 items-stretch border border-line2 bg-panel transition-colors focus-within:border-lime', errors.phone && 'border-lime')}>
                    <span className="label flex w-14 shrink-0 items-center justify-center border-r border-line2 text-muted">+48</span>
                    <input
                      id="phone"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value)
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }))
                      }}
                      placeholder={t.order.phonePlaceholder}
                      autoComplete="tel-national"
                      aria-invalid={Boolean(errors.phone)}
                      className="min-w-0 flex-1 bg-transparent px-4 text-[15px] tabular-nums text-paper placeholder:text-faint focus:outline-none"
                    />
                  </div>
                </Field>
              </div>

              <Button type="submit" size="lg" className="mt-8 w-full sm:w-auto">
                {t.order.submit}
                <Arrow />
              </Button>
              <p className="mt-4 max-w-md text-[12.5px] leading-relaxed text-faint">{t.order.note}</p>
            </form>
          )}
        </div>

        <aside className="lg:sticky lg:top-36 lg:self-start">
          <div className="border border-line bg-panel p-5">
            <p className="label text-faint">{t.order.summary}</p>
            {selected ? (
              <div className="mt-4 flex gap-4">
                <div className="w-24 shrink-0 border border-line bg-ink p-2">
                  <img src={photo(selected.slug, selected.image)} alt="" className="w-full" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-[24px] leading-tight text-paper">{cardName(selected)}</p>
                  <p className="mt-1 truncate text-[13px] text-muted">
                    {cardSet(selected)} · {selected.number || t.common.newerPrint}
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-lime">
                    <span className="size-1 bg-lime" aria-hidden />
                    {t.common.priceOnRequest}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-4 border border-dashed border-line2 px-4 py-8 text-center">
                <p className="text-[13px] text-faint">{t.order.cardPlaceholder}</p>
              </div>
            )}
            {selectedSold && <p className="mt-3 text-[13px] leading-relaxed text-lime">{t.order.errors.sold}</p>}
            <div className="mt-5 border-t border-line pt-4">
              <p className="pretty text-[13px] leading-relaxed text-muted">{t.common.priceNote}</p>
            </div>
          </div>

          <div className="mt-4 border border-line bg-panel p-5">
            <p className="label text-faint">{t.common.phone}</p>
            <a href={telLink} className="font-display mt-2 block text-[26px] text-paper transition-colors hover:text-lime">
              +48 789 888 174
            </a>
            <p className="mt-2 text-[12.5px] leading-relaxed text-faint">{t.contact.phoneNote}</p>
          </div>
        </aside>
      </div>
    </Container>
  )
}

function SuccessCard({ sent, onReset }: { sent: Sent; onReset: () => void }) {
  const { t, cardName, cardSet } = useLang()
  return (
    <div className="border border-lime bg-panel">
      <div className="flex flex-col gap-4 border-b border-line p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="label flex items-center gap-2 text-lime">
            <span className="grid size-5 place-items-center bg-lime text-ink">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="size-3.5" aria-hidden>
                <path d="m5 13 4 4L19 7" strokeLinecap="square" />
              </svg>
            </span>
            {t.order.reference}: {sent.reference}
          </p>
          <h2 className="font-display mt-3 text-[38px] leading-none text-paper">{t.order.successTitle}</h2>
          <p className="pretty mt-3 max-w-md text-[14px] leading-relaxed text-muted">{t.order.successLead}</p>
        </div>
      </div>

      <dl className="border-b border-line px-6 py-5">
        <div className="flex justify-between gap-4 py-1.5">
          <dt className="text-[13px] text-muted">{t.order.name}</dt>
          <dd className="text-right text-[14px] text-paper">{sent.name}</dd>
        </div>
        <div className="flex justify-between gap-4 py-1.5">
          <dt className="text-[13px] text-muted">{t.order.card}</dt>
          <dd className="text-right text-[14px] text-paper">
            {cardName(sent.card)} · {cardSet(sent.card)} {sent.card.number}
          </dd>
        </div>
        <div className="flex justify-between gap-4 py-1.5">
          <dt className="text-[13px] text-muted">{t.common.phone}</dt>
          <dd className="text-right text-[14px] tabular-nums text-paper">+48 {sent.phone}</dd>
        </div>
      </dl>

      <pre className="no-scrollbar m-6 overflow-x-auto whitespace-pre-wrap border border-line2 bg-ink p-4 text-[12.5px] leading-relaxed text-muted">{sent.message}</pre>

      <div className="px-6 pb-6">
        <p className="text-[12.5px] text-faint">{t.order.successFallback}</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          <a
            href={waLink(sent.message)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2.5 bg-lime px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-paper"
          >
            {t.order.send}
            <Arrow className="size-3.5" />
          </a>
          <a href={telLink} className="inline-flex h-11 items-center border border-line2 px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:border-lime hover:text-lime">
            {t.order.callInstead}
          </a>
          <button type="button" onClick={onReset} className="inline-flex h-11 items-center px-3 text-[12px] font-medium uppercase tracking-[0.12em] text-muted transition-colors hover:text-lime">
            {t.order.again}
          </button>
        </div>
      </div>
    </div>
  )
}
