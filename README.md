# RIDEX

A demonstration storefront for fictional sport motorcycles, parts and rider gear.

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

## Data

Tables are created on API start and seeded with 6 bikes and 3 accessories the first time
the `products` table is empty (`server/db.js`, data in `server/seed-data.js`).

- `products` — name, brand, type (`bike`/`accessory`), category, price, hp, cc, weight,
  description, image (artwork key), is_featured
- `orders` — customer name, email, address, items (JSON), total, status
- `subscribers` — newsletter email

## API

| Method | Path                          | Purpose                                    |
| ------ | ----------------------------- | ------------------------------------------ |
| GET    | `/api/health`                 | Liveness + database check                  |
| GET    | `/api/products`               | List, filter by `type`, `category`, `q`; `sort`, `featured`, `limit` |
| GET    | `/api/products/:id`           | One product                                |
| GET    | `/api/products/:id/related`   | Three related products                     |
| POST   | `/api/orders`                 | Create a demo order (prices recomputed server-side) |
| GET    | `/api/orders/:id`             | Read a demo order                          |
| POST   | `/api/subscribers`            | Newsletter signup                          |

## Client state

Cart and wishlist live in `localStorage` (`ridex.cart.v1`, `ridex.wishlist.v1`), so they
survive reloads and navigation. There is no account system, so "per user" means per
browser in this demo.

## Not real

Brands, models and products shown are fictional and for demonstration only.
Specifications are indicative. Riding is dangerous: always wear protective gear and
follow local laws.
