import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type CardStatus = 'available' | 'reserved' | 'sold'

type Entry = { status: CardStatus; photoVersion: number; hasPhoto: boolean }

interface InventoryValue {
  ready: boolean
  status: (slug: string) => CardStatus
  photoVersion: (slug: string) => number
  photo: (slug: string, fallback: string) => string
  refresh: () => void
}

const InventoryContext = createContext<InventoryValue | null>(null)

export const inventoryEvent = 'lime-inventory-changed'

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<Record<string, Entry>>({})
  const [ready, setReady] = useState(false)
  const [nonce, setNonce] = useState(0)

  const refresh = useCallback(() => setNonce((n) => n + 1), [])

  useEffect(() => {
    let alive = true
    fetch('/api/inventory', { cache: 'no-store', credentials: 'same-origin' })
      .then((response) => (response.ok ? response.json() : { items: [] }))
      .then((body: unknown) => {
        if (!alive) return
        const next: Record<string, Entry> = {}
        const items = (body as { items?: { slug: string; status: CardStatus; photoVersion: number; hasPhoto: boolean }[] }).items ?? []
        for (const item of items) next[item.slug] = { status: item.status, photoVersion: item.photoVersion, hasPhoto: item.hasPhoto }
        setEntries(next)
        setReady(true)
      })
      .catch(() => {
        if (alive) setReady(true)
      })
    return () => {
      alive = false
    }
  }, [nonce])

  useEffect(() => {
    const onChange = () => refresh()
    window.addEventListener(inventoryEvent, onChange)
    return () => window.removeEventListener(inventoryEvent, onChange)
  }, [refresh])

  const value = useMemo<InventoryValue>(
    () => ({
      ready,
      status: (slug) => entries[slug]?.status ?? 'available',
      photoVersion: (slug) => entries[slug]?.photoVersion ?? 0,
      photo: (slug, fallback) =>
        entries[slug]?.hasPhoto ? `/api/photos/${slug}?v=${entries[slug].photoVersion}` : fallback,
      refresh,
    }),
    [entries, ready, refresh],
  )

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>
}

export function useInventory() {
  const value = useContext(InventoryContext)
  if (!value) throw new Error('useInventory must be used inside InventoryProvider')
  return value
}
