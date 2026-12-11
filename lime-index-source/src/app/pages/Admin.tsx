import { useCallback, useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router'

import { cards, type Card } from '../data/cards'
import { inventoryEvent, useInventory, type CardStatus } from '../lib/inventory'
import { Arrow, Button, Container, inputClass } from '../components/ui'
import { cx } from '../lib/cx'

type LoadState = 'checking' | 'guest' | 'ready' | 'offline'

const statusLabels: Record<CardStatus, string> = { available: 'For sale', reserved: 'Reserved', sold: 'Sold' }
const statusOrder: CardStatus[] = ['available', 'reserved', 'sold']

export function Admin() {
  const inventory = useInventory()
  const [state, setState] = useState<LoadState>('checking')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [signingIn, setSigningIn] = useState(false)
  const [statuses, setStatuses] = useState<Record<string, CardStatus>>({})
  const [versions, setVersions] = useState<Record<string, number>>({})
  const [hasPhoto, setHasPhoto] = useState<Record<string, boolean>>({})
  const [busy, setBusy] = useState<Record<string, boolean>>({})
  const [notice, setNotice] = useState<Record<string, string>>({})
  const [banner, setBanner] = useState('')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'all' | CardStatus>('all')

  const loadCards = useCallback(async () => {
    const response = await fetch('/api/admin/cards', { cache: 'no-store', credentials: 'same-origin' })
    if (response.status === 401) {
      setState('guest')
      return
    }
    if (!response.ok) {
      setState('offline')
      setBanner('The editor database is not connected yet. Deploy the site after adding the DB binding.')
      return
    }
    const body = (await response.json()) as { items?: { slug: string; status: CardStatus; photo_version: number; has_photo: boolean }[] }
    const nextStatus: Record<string, CardStatus> = {}
    const nextVersion: Record<string, number> = {}
    const nextHasPhoto: Record<string, boolean> = {}
    for (const item of body.items ?? []) {
      nextStatus[item.slug] = item.status
      nextVersion[item.slug] = item.photo_version
      nextHasPhoto[item.slug] = item.has_photo
    }
    setStatuses(nextStatus)
    setVersions(nextVersion)
    setHasPhoto(nextHasPhoto)
    setState('ready')
    inventory.refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    fetch('/api/admin/session', { cache: 'no-store', credentials: 'same-origin' })
      .then((response) => {
        if (response.ok) loadCards()
        else setState('guest')
      })
      .catch(() => setState('offline'))
  }, [loadCards])

  async function signIn(e: FormEvent) {
    e.preventDefault()
    setSigningIn(true)
    setLoginError('')
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password }),
      })
      const body = (await response.json().catch(() => ({}))) as { error?: string }
      if (!response.ok) {
        setLoginError(
          response.status === 503
            ? 'The editor password is not set on the server. Add ADMIN_PASSWORD in Sites, then try again.'
            : (body.error ?? 'Could not sign in.'),
        )
        return
      }
      setPassword('')
      await loadCards()
    } catch {
      setLoginError('Network error. Try again.')
    } finally {
      setSigningIn(false)
    }
  }

  async function signOut() {
    await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' }).catch(() => null)
    setState('guest')
  }

  async function setStatus(card: Card, status: CardStatus) {
    const previous = statuses[card.slug] ?? 'available'
    setStatuses((s) => ({ ...s, [card.slug]: status }))
    setBusy((b) => ({ ...b, [card.slug]: true }))
    setNotice((n) => ({ ...n, [card.slug]: '' }))
    try {
      const response = await fetch(`/api/admin/cards/${card.slug}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ status }),
      })
      if (!response.ok) throw new Error('save')
      setNotice((n) => ({ ...n, [card.slug]: `Saved: ${statusLabels[status].toLowerCase()}` }))
      inventory.refresh()
    } catch {
      setStatuses((s) => ({ ...s, [card.slug]: previous }))
      setNotice((n) => ({ ...n, [card.slug]: 'Could not save. Try again.' }))
    } finally {
      setBusy((b) => ({ ...b, [card.slug]: false }))
    }
  }

  async function uploadPhoto(card: Card, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
      setNotice((n) => ({ ...n, [card.slug]: 'Use a JPEG, PNG or WebP photo.' }))
      return
    }
    setBusy((b) => ({ ...b, [card.slug]: true }))
    setNotice((n) => ({ ...n, [card.slug]: '' }))
    try {
      const blob = await shrink(file)
      if (blob.size > 600 * 1024) throw new Error('too-large')
      const response = await fetch(`/api/admin/cards/${card.slug}/photo`, {
        method: 'PUT',
        headers: { 'content-type': 'image/jpeg' },
        credentials: 'same-origin',
        body: blob,
      })
      if (!response.ok) throw new Error('upload')
      setVersions((v) => ({ ...v, [card.slug]: (v[card.slug] ?? 0) + 1 }))
      setHasPhoto((h) => ({ ...h, [card.slug]: true }))
      setNotice((n) => ({ ...n, [card.slug]: 'Photo updated.' }))
      window.dispatchEvent(new Event(inventoryEvent))
    } catch (error) {
      setNotice((n) => ({
        ...n,
        [card.slug]: error instanceof Error && error.message === 'too-large' ? 'The photo is still too large after resizing.' : 'Could not upload the photo.',
      }))
    } finally {
      setBusy((b) => ({ ...b, [card.slug]: false }))
    }
  }

  async function resetPhoto(card: Card) {
    setBusy((b) => ({ ...b, [card.slug]: true }))
    setNotice((n) => ({ ...n, [card.slug]: '' }))
    try {
      const response = await fetch(`/api/admin/cards/${card.slug}/photo`, { method: 'DELETE', credentials: 'same-origin' })
      if (!response.ok) throw new Error('reset')
      setVersions((v) => ({ ...v, [card.slug]: 0 }))
      setHasPhoto((h) => ({ ...h, [card.slug]: false }))
      setNotice((n) => ({ ...n, [card.slug]: 'Original photo restored.' }))
      window.dispatchEvent(new Event(inventoryEvent))
    } catch {
      setNotice((n) => ({ ...n, [card.slug]: 'Could not restore the photo.' }))
    } finally {
      setBusy((b) => ({ ...b, [card.slug]: false }))
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return cards.filter((card) => {
      const status = statuses[card.slug] ?? 'available'
      if (filter !== 'all' && status !== filter) return false
      if (!q) return true
      return `${card.name} ${card.set} ${card.number}`.toLowerCase().includes(q)
    })
  }, [query, filter, statuses])

  const counts = useMemo(() => {
    const result = { available: 0, reserved: 0, sold: 0 }
    for (const card of cards) result[statuses[card.slug] ?? 'available'] += 1
    return result
  }, [statuses])

  if (state === 'checking') {
    return (
      <Container className="py-24">
        <p className="label text-muted">Checking your session…</p>
      </Container>
    )
  }

  if (state === 'guest' || state === 'offline') {
    return (
      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-md border border-line bg-panel p-7 sm:p-9">
          <p className="label text-lime">Private editor</p>
          <h1 className="font-display mt-3 text-[44px] leading-none text-paper">Sign in</h1>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Change card status and photos. Only you have the password.
          </p>
          <form onSubmit={signIn} className="mt-7">
            <label htmlFor="password" className="label mb-2.5 block text-muted">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              className={inputClass}
              autoFocus
            />
            {loginError && <p className="mt-2 text-[13px] leading-relaxed text-lime">{loginError}</p>}
            <Button type="submit" size="lg" className="mt-5 w-full" disabled={signingIn}>
              {signingIn ? 'Signing in…' : 'Open the editor'}
              <Arrow />
            </Button>
          </form>
          <p className="mt-6 text-[12px] leading-relaxed text-faint">
            The password is a server secret. This page is not linked from the shop.
          </p>
          <Link to="/" className="label mt-6 inline-flex items-center gap-2 text-muted hover:text-lime">
            Back to the shop
          </Link>
        </div>
      </Container>
    )
  }

  return (
    <Container className="pt-8 pb-4">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="label text-lime">Private editor</p>
          <h1 className="font-display mt-2 text-[40px] leading-none text-paper sm:text-[52px]">Cards</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/catalogue" className="inline-flex h-9 items-center border border-line2 px-3.5 text-[12px] uppercase tracking-[0.12em] text-paper transition-colors hover:border-lime hover:text-lime">
            View shop
          </Link>
          <button type="button" onClick={signOut} className="label h-9 px-2 text-muted transition-colors hover:text-lime">
            Sign out
          </button>
        </div>
      </div>

      {banner && <p className="mt-4 border border-lime bg-lime/10 px-4 py-3 text-[13px] text-lime">{banner}</p>}

      <dl className="mt-6 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
        {[
          { label: 'All cards', value: cards.length },
          { label: 'For sale', value: counts.available },
          { label: 'Reserved', value: counts.reserved },
          { label: 'Sold', value: counts.sold },
        ].map((item) => (
          <div key={item.label} className="bg-panel px-4 py-3">
            <dt className="label text-faint">{item.label}</dt>
            <dd className="font-display mt-1 text-[30px] leading-none text-paper">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a card"
          className="h-10 w-full border border-line2 bg-panel px-3 text-[14px] text-paper placeholder:text-faint focus:border-lime focus:outline-none sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-1.5">
          {(['all', ...statusOrder] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={cx(
                'label h-8 px-3 transition-colors',
                filter === key ? 'bg-lime text-ink' : 'border border-line2 text-muted hover:border-lime hover:text-lime',
              )}
            >
              {key === 'all' ? 'All' : statusLabels[key]}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-6 border-t border-line">
        {filtered.map((card) => {
          const status = statuses[card.slug] ?? 'available'
          const version = versions[card.slug] ?? 0
          const image = hasPhoto[card.slug] ? `/api/photos/${card.slug}?v=${version}` : card.image
          return (
            <li key={card.slug} className="grid gap-4 border-b border-line py-4 sm:grid-cols-[56px_1fr_auto] sm:items-center">
              <div className="h-[78px] w-[56px] shrink-0 border border-line bg-ink p-1">
                <img src={image} alt="" className="size-full object-contain" loading="lazy" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[15px] text-paper">{card.name}</p>
                <p className="truncate text-[12.5px] text-muted">
                  {card.set} · {card.number || 'newer print'} · {card.year}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {statusOrder.map((option) => (
                    <button
                      key={option}
                      type="button"
                      disabled={busy[card.slug]}
                      onClick={() => setStatus(card, option)}
                      aria-pressed={status === option}
                      className={cx(
                        'label h-7 px-2.5 transition-colors disabled:opacity-60',
                        status === option
                          ? option === 'sold'
                            ? 'bg-paper text-ink'
                            : option === 'reserved'
                              ? 'bg-line2 text-paper'
                              : 'bg-lime text-ink'
                          : 'border border-line2 text-muted hover:border-lime hover:text-lime',
                      )}
                    >
                      {statusLabels[option]}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 sm:justify-end">
                <label className="inline-flex h-9 cursor-pointer items-center border border-line2 px-3 text-[11px] uppercase tracking-[0.12em] text-paper transition-colors hover:border-lime hover:text-lime">
                  {busy[card.slug] ? 'Working…' : 'Change photo'}
                  <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => uploadPhoto(card, e)} disabled={busy[card.slug]} />
                </label>
                {hasPhoto[card.slug] && (
                  <button type="button" onClick={() => resetPhoto(card)} className="label h-9 px-2 text-muted transition-colors hover:text-lime">
                    Reset
                  </button>
                )}
              </div>
              {notice[card.slug] && (
                <p className={cx('text-[12px] sm:col-start-2', notice[card.slug].startsWith('Could not') || notice[card.slug].startsWith('Use a') ? 'text-lime' : 'text-muted')}>
                  {notice[card.slug]}
                </p>
              )}
            </li>
          )
        })}
      </ul>

      {filtered.length === 0 && <p className="py-10 text-center text-[14px] text-muted">No card matches this search.</p>}

      <p className="mt-8 text-[12px] leading-relaxed text-faint">
        Changes show on the shop right away. Sold cards keep their page and photo, but the order button is closed.
      </p>
    </Container>
  )
}

async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, 700 / bitmap.width)
  const width = Math.round(bitmap.width * scale)
  const height = Math.round(bitmap.height * scale)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) throw new Error('canvas')
  context.fillStyle = '#101010'
  context.fillRect(0, 0, width, height)
  context.drawImage(bitmap, 0, 0, width, height)
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85))
  if (!blob) throw new Error('canvas')
  return blob
}
