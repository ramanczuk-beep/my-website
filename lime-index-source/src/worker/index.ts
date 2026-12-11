import { Hono, type Context } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'

import { cards } from '../app/data/cards'

// The shop is static; this Worker serves assets, the public card status list
// and the private editor API. Card changes live in D1 (env.DB).

type Env = { ASSETS: Fetcher; DB?: D1Database; ADMIN_PASSWORD?: string }

type Bindings = { Bindings: Env }

const app = new Hono<Bindings>()

const COOKIE = 'li_admin'
const SESSION_DAYS = 30
const MAX_PHOTO_BYTES = 600 * 1024
const STATUSES = new Set(['available', 'reserved', 'sold'])
const KNOWN_SLUGS = new Set(cards.map((card) => card.slug))

app.use('/api/*', bodyLimit({ maxSize: MAX_PHOTO_BYTES + 64 * 1024, onError: (c) => c.json({ error: 'Request is too large.' }, 413) }))

let schemaReady: Promise<void> | null = null
let schemaDb: D1Database | null = null

function ensureSchema(db: D1Database) {
  if (schemaReady && schemaDb === db) return schemaReady
  schemaDb = db
  schemaReady = db
    .batch([
      db.prepare(
        `CREATE TABLE IF NOT EXISTS card_state (
          slug TEXT PRIMARY KEY,
          status TEXT NOT NULL DEFAULT 'available',
          photo BLOB,
          photo_type TEXT,
          photo_version INTEGER NOT NULL DEFAULT 0,
          updated_at TEXT NOT NULL
        )`,
      ),
      db.prepare(`CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, expires_at INTEGER NOT NULL)`),
    ])
    .then(() => undefined)
    .catch((error) => {
      schemaReady = null
      throw error
    })
  return schemaReady
}

async function hash(value: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

async function signedIn(c: Context<Bindings>) {
  const db = c.env.DB
  if (!db) return false
  const token = getCookie(c, COOKIE)
  if (!token) return false
  const row = await db
    .prepare('SELECT expires_at FROM sessions WHERE token_hash = ?')
    .bind(await hash(token))
    .first<{ expires_at: number }>()
  return Boolean(row && row.expires_at > Date.now())
}

app.get('/api/health', (c) => c.json({ ok: true }))

// Public: which cards are sold or reserved, and whether a custom photo exists.
app.get('/api/inventory', async (c) => {
  const db = c.env.DB
  if (!db) return c.json({ items: [] })
  try {
    await ensureSchema(db)
    const { results } = await db
      .prepare('SELECT slug, status, photo_version, (photo IS NOT NULL) AS has_photo FROM card_state')
      .all<{ slug: string; status: string; photo_version: number; has_photo: number }>()
    return c.json(
      {
        items: results.map((row) => ({
          slug: row.slug,
          status: row.status,
          photoVersion: row.photo_version,
          hasPhoto: Boolean(row.has_photo),
        })),
      },
      { headers: { 'cache-control': 'no-store' } },
    )
  } catch {
    return c.json({ items: [] })
  }
})

app.get('/api/photos/:slug', async (c) => {
  const db = c.env.DB
  const slug = c.req.param('slug')
  if (!db || !KNOWN_SLUGS.has(slug)) return c.json({ error: 'Not found.' }, 404)
  try {
    await ensureSchema(db)
    const row = await db
      .prepare('SELECT photo, photo_type FROM card_state WHERE slug = ?')
      .bind(slug)
      .first<{ photo: ArrayBuffer | null; photo_type: string | null }>()
    if (!row?.photo) return c.json({ error: 'Not found.' }, 404)
    // D1 can hand a BLOB back as an ArrayBuffer or as a plain number array.
    const raw = row.photo as unknown
    const bytes = raw instanceof ArrayBuffer ? new Uint8Array(raw) : Array.isArray(raw) ? Uint8Array.from(raw as number[]) : (raw as Uint8Array)
    const copy = new Uint8Array(bytes.byteLength)
    copy.set(bytes)
    return new Response(copy.buffer, {
      headers: {
        'content-type': row.photo_type ?? 'image/jpeg',
        'cache-control': 'public, max-age=31536000, immutable',
      },
    })
  } catch {
    return c.json({ error: 'Not found.' }, 404)
  }
})

app.post('/api/admin/login', async (c) => {
  const db = c.env.DB
  if (!db) return c.json({ error: 'The editor database is not connected yet.' }, 503)
  const password = c.env.ADMIN_PASSWORD
  if (!password) return c.json({ error: 'The editor password is not set on the server.' }, 503)
  const body = await c.req.json<{ password?: unknown }>().catch(() => null)
  const candidate = typeof body?.password === 'string' ? body.password : ''
  const [expected, given] = await Promise.all([hash(password), hash(candidate)])
  if (expected !== given) {
    await new Promise((resolve) => setTimeout(resolve, 400))
    return c.json({ error: 'Wrong password.' }, 401)
  }
  await ensureSchema(db)
  const token = crypto.randomUUID().replace(/-/g, '') + crypto.randomUUID().replace(/-/g, '')
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000
  await db.batch([
    db.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(Date.now()),
    db.prepare('INSERT INTO sessions (token_hash, expires_at) VALUES (?, ?)').bind(await hash(token), expires),
  ])
  setCookie(c, COOKIE, token, {
    httpOnly: true,
    sameSite: 'Strict',
    path: '/',
    secure: new URL(c.req.url).protocol === 'https:',
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  })
  return c.json({ ok: true }, { headers: { 'cache-control': 'no-store' } })
})

app.post('/api/admin/logout', async (c) => {
  const db = c.env.DB
  const token = getCookie(c, COOKIE)
  if (db && token) {
    await ensureSchema(db)
    await db.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await hash(token)).run()
  }
  deleteCookie(c, COOKIE, { path: '/' })
  return c.json({ ok: true })
})

app.get('/api/admin/session', async (c) => {
  const ok = await signedIn(c)
  return c.json({ ok }, ok ? { headers: { 'cache-control': 'no-store' } } : { status: 401 })
})

app.get('/api/admin/cards', async (c) => {
  if (!(await signedIn(c))) return c.json({ error: 'Sign in first.' }, 401)
  const db = c.env.DB!
  await ensureSchema(db)
  const { results } = await db
    .prepare('SELECT slug, status, photo_version, (photo IS NOT NULL) AS has_photo, updated_at FROM card_state')
    .all<{ slug: string; status: string; photo_version: number; has_photo: number; updated_at: string }>()
  return c.json(
    { items: results.map((row) => ({ ...row, has_photo: Boolean(row.has_photo) })) },
    { headers: { 'cache-control': 'no-store' } },
  )
})

app.patch('/api/admin/cards/:slug', async (c) => {
  if (!(await signedIn(c))) return c.json({ error: 'Sign in first.' }, 401)
  const db = c.env.DB!
  const slug = c.req.param('slug')
  if (!KNOWN_SLUGS.has(slug)) return c.json({ error: 'Unknown card.' }, 404)
  const body = await c.req.json<{ status?: unknown }>().catch(() => null)
  const status = typeof body?.status === 'string' ? body.status : ''
  if (!STATUSES.has(status)) return c.json({ error: 'Use available, reserved or sold.' }, 400)
  await ensureSchema(db)
  await db
    .prepare(
      `INSERT INTO card_state (slug, status, updated_at) VALUES (?, ?, ?)
       ON CONFLICT(slug) DO UPDATE SET status = excluded.status, updated_at = excluded.updated_at`,
    )
    .bind(slug, status, new Date().toISOString())
    .run()
  return c.json({ ok: true, status })
})

app.put('/api/admin/cards/:slug/photo', async (c) => {
  if (!(await signedIn(c))) return c.json({ error: 'Sign in first.' }, 401)
  const db = c.env.DB!
  const slug = c.req.param('slug')
  if (!KNOWN_SLUGS.has(slug)) return c.json({ error: 'Unknown card.' }, 404)
  const type = c.req.header('content-type') ?? ''
  if (!/^image\/(jpeg|png|webp)$/.test(type)) return c.json({ error: 'Use a JPEG, PNG or WebP photo.' }, 415)
  const photo = await c.req.arrayBuffer()
  if (photo.byteLength === 0) return c.json({ error: 'The photo is empty.' }, 400)
  if (photo.byteLength > MAX_PHOTO_BYTES) return c.json({ error: 'The photo is too large.' }, 413)
  await ensureSchema(db)
  await db
    .prepare(
      `INSERT INTO card_state (slug, status, photo, photo_type, photo_version, updated_at)
       VALUES (?, 'available', ?, ?, 1, ?)
       ON CONFLICT(slug) DO UPDATE SET
         photo = excluded.photo,
         photo_type = excluded.photo_type,
         photo_version = card_state.photo_version + 1,
         updated_at = excluded.updated_at`,
    )
    .bind(slug, photo, type, new Date().toISOString())
    .run()
  return c.json({ ok: true })
})

app.delete('/api/admin/cards/:slug/photo', async (c) => {
  if (!(await signedIn(c))) return c.json({ error: 'Sign in first.' }, 401)
  const db = c.env.DB!
  const slug = c.req.param('slug')
  if (!KNOWN_SLUGS.has(slug)) return c.json({ error: 'Unknown card.' }, 404)
  await ensureSchema(db)
  await db
    .prepare('UPDATE card_state SET photo = NULL, photo_type = NULL, photo_version = photo_version + 1 WHERE slug = ?')
    .bind(slug)
    .run()
  return c.json({ ok: true })
})

app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
