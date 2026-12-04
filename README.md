# SAMANBOY · ثمن‌بوی

A demonstration storefront for fictional sport motorcycles, parts and rider gear.
Bilingual (English / Persian), dark-first, with an interactive 3D bike and a live
accent-colour theme.

Everything in the store is invented: the brands, the models, the specifications and the
prices. No real manufacturer, product, trademark or photograph is represented — all
product artwork is original inline SVG. The checkout is a simulation and never takes a
payment.

## Stack

| Part     | What it is                                        |
| -------- | ------------------------------------------------- |
| `client` | React 18 + React Router + Vite (dev server on 5173) |
| `server` | Node 22 + Express REST API on port 4000            |
| database | PostgreSQL 16                                      |

The browser only ever talks to the Vite dev server, which proxies `/api` to the API
service, so there is a single origin for the storefront and its API.

## Running it

The Docker Compose stack lives in this app's environment configuration (outside this
repository). From the sandbox:

```sh
docker compose --project-name app --project-directory "$BASE44_PROJECT_ROOT" \
  -f "$BASE44_CONFIG_ROOT/docker-compose.base44.yml" up -d
```

- Storefront: <http://localhost:3000>
- API: <http://localhost:4000/api/products>

Each service bind-mounts the source and runs its own live-reload dev server
(`vite` and `node --watch`), so edits apply without a rebuild. Dependencies install on
container start into named volumes, keeping `node_modules` out of the bind mount.

## Language, theme and 3D

- `client/src/i18n.jsx` holds the English/Persian dictionary, the `LanguageProvider`
  (sets `lang`/`dir`, remembers the choice in `samanboy.lang.v1`, updates the page title)
  and the localized currency formatter.
- `client/src/theme.jsx` holds the accent colour: 7 presets plus a custom picker in the
  header, persisted in `samanboy.accent.v1`, applied as the `--accent` / `--accent-rgb` /
  `--accent-ink` CSS variables. Every surface, glow, SVG illustration and the 3D bike read
  those variables.
- `client/src/components/HeroBike3D.jsx` builds the hero motorcycle from Three.js
  primitives (torus wheels with spokes and brake discs, sphere fairing/tank/tail,
  cylinder forks and exhaust, glowing headlight). It auto-rotates, can be dragged with a
  mouse or a horizontal touch gesture (vertical page scroll is preserved), spins its
  wheels, floats gently, and reflects accent changes live. Without WebGL it falls back to
  the flat SVG illustration.
- Product cards tilt in 3D under a fine pointer; touch devices are left alone.
- Light mode follows `prefers-color-scheme`; the 3D stage stays dark by design.

## Data

Tables are created on API start and seeded with 6 bikes and 3 accessories the first time
the `products` table is empty (`server/db.js`, data in `server/seed-data.js`). Existing
rows are backfilled with the bilingual fields on every boot.

- `products` — name_en, name_fa, brand, type (`bike`/`accessory`), category, price, hp,
  cc, weight, description_en, description_fa, image (artwork key or photo URL), is_featured
- `orders` — customer name, email, address, items (JSON), total, status
- `subscribers` — newsletter email
- `wishlists` — anonymous per-browser `user_key` + `product_id`

The `image` field may hold a photo URL instead of an artwork key, so an admin can point a
product at their own licensed photo; until then every product uses the original
illustration.

## API

| Method | Path                          | Purpose                                    |
| ------ | ----------------------------- | ------------------------------------------ |
| GET    | `/api/health`                 | Liveness + database check                  |
| GET    | `/api/products`               | List, filter by `type`, `category`, `q`; `sort`, `featured`, `limit` |
| GET    | `/api/products/:id`           | One product                                |
| GET    | `/api/products/:id/related`   | Three related products                     |
| GET    | `/api/wishlist?user=`         | Saved product ids for a browser key        |
| POST   | `/api/wishlist`               | Save a product (`user`, `productId`)       |
| DELETE | `/api/wishlist?user=&productId=` | Remove a saved product                  |
| POST   | `/api/orders`                 | Create a demo order (prices recomputed server-side) |
| GET    | `/api/orders/:id`             | Read a demo order                          |
| POST   | `/api/subscribers`            | Newsletter signup                          |

## Client state

Cart and wishlist live in `localStorage` (`samanboy.cart.v1`, `samanboy.wishlist.v1`), so
they survive reloads and navigation; the wishlist also syncs to the API under an anonymous
browser key. There is no account system, so "per user" means per browser in this demo.

## Not real

Brands, models and products shown are fictional and for demonstration only.
Specifications are indicative. Riding is dangerous: always wear protective gear and
follow local laws.
