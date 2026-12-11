# Lime Index

A bilingual (EN / RU) shop for Pokémon singles, with a private editor for the
owner. Black, white and lime. Prices are sent on request; orders open WhatsApp
with a ready message to +48 789 888 174.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/store/index.js (Worker)
```

## The shop

- `src/app/data/cards.ts` — the catalogue: names (EN/RU), set, number, year,
  group and image path. Images live in `public/images/cards/`.
- `src/app/pages/*` — home, catalogue, card page, order form, contact.
- `src/app/lib/i18n.tsx` — every string in both languages.
- `src/app/lib/contact.ts` — the phone number, Polish phone check and the
  WhatsApp message.
- `src/worker/index.ts` — serves assets and the small API.

## The private editor

Open `/admin`. It is not linked from the shop.

- Sign in with the password from the server secret `ADMIN_PASSWORD`.
- Set each card to **For sale**, **Reserved** or **Sold**. Sold cards keep
  their page, but the order button closes.
- Change a card photo. The browser shrinks the photo to 700 px and stores it
  in the database. "Reset" brings back the original image.

Changes are saved in D1 (`env.DB`) and show on the shop at once. The editor
needs the database binding; without it the page says the database is not
connected.

### Local development

`.dev.vars` holds a local-only password (`lime-local-dev-4821`). The local D1
database is created on the first request.

```sh
npx wrangler d1 execute lime-index --local --command "SELECT slug, status FROM card_state"
```

### Deployed site

1. Add the secret `ADMIN_PASSWORD` in Sites → Secrets. Use a long password.
2. Deploy. The editor is at `https://<your-site>/admin`.

The password is never in the code or the build output.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with
the `sites_deploy` tool from this directory.
