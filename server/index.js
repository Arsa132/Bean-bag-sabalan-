import crypto from 'node:crypto';
import express from 'express';
import { pool, initDb, toProduct, toOrder } from './db.js';

const PORT = Number(process.env.PORT || 4000);
const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

// The catalog API is public and holds no cookies or sessions, so it answers
// cross-origin reads (useful when the storefront is served from another host).
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const USER_KEY_RE = /^[A-Za-z0-9-]{8,64}$/;

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true });
  } catch (err) {
    res.status(503).json({ ok: false, error: 'database unavailable' });
  }
});

/* ---------------------------------------------------------------- products */

app.get('/api/products', async (req, res, next) => {
  try {
    const { type, category, q, sort, featured, limit } = req.query;
    const where = [];
    const params = [];

    if (type) {
      params.push(String(type));
      where.push(`type = $${params.length}`);
    }
    if (category && category !== 'All') {
      params.push(String(category));
      where.push(`category = $${params.length}`);
    }
    if (featured === 'true') where.push('is_featured = true');
    if (q) {
      params.push(`%${String(q).trim()}%`);
      where.push(
        `(name_en ILIKE $${params.length} OR name_fa ILIKE $${params.length}
          OR brand ILIKE $${params.length} OR category ILIKE $${params.length})`,
      );
    }

    const orderBy =
      sort === 'price-asc'
        ? 'price ASC'
        : sort === 'price-desc'
          ? 'price DESC'
          : sort === 'name'
            ? 'brand ASC, name_en ASC'
            : 'sort_order ASC';

    let sql = `SELECT * FROM products${where.length ? ` WHERE ${where.join(' AND ')}` : ''} ORDER BY ${orderBy}`;
    if (limit) {
      params.push(Number(limit) || 10);
      sql += ` LIMIT $${params.length}`;
    }

    const { rows } = await pool.query(sql, params);
    res.json(rows.map(toProduct));
  } catch (err) {
    next(err);
  }
});

app.get('/api/products/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM products WHERE id = $1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Product not found' });
    res.json(toProduct(rows[0]));
  } catch (err) {
    next(err);
  }
});

app.get('/api/products/:id/related', async (req, res, next) => {
  try {
    const { rows: current } = await pool.query('SELECT * FROM products WHERE id = $1', [req.params.id]);
    if (!current.length) return res.status(404).json({ error: 'Product not found' });
    const product = current[0];

    const { rows } = await pool.query(
      `SELECT * FROM products
        WHERE id <> $1 AND type = $2
        ORDER BY (category = $3) DESC, sort_order ASC
        LIMIT 3`,
      [product.id, product.type, product.category],
    );
    res.json(rows.map(toProduct));
  } catch (err) {
    next(err);
  }
});

/* ---------------------------------------------------------------- wishlist */

app.get('/api/wishlist', async (req, res, next) => {
  try {
    const userKey = String(req.query.user || '');
    if (!USER_KEY_RE.test(userKey)) return res.json({ productIds: [] });
    const { rows } = await pool.query(
      'SELECT product_id FROM wishlists WHERE user_key = $1 ORDER BY created_at ASC',
      [userKey],
    );
    res.json({ productIds: rows.map((r) => r.product_id) });
  } catch (err) {
    next(err);
  }
});

app.post('/api/wishlist', async (req, res, next) => {
  try {
    const userKey = String((req.body || {}).user || '');
    const productId = String((req.body || {}).productId || '');
    if (!USER_KEY_RE.test(userKey) || !productId) return res.status(400).json({ error: 'Invalid wishlist entry' });

    const { rowCount: known } = await pool.query('SELECT 1 FROM products WHERE id = $1', [productId]);
    if (!known) return res.status(404).json({ error: 'Product not found' });

    await pool.query(
      `INSERT INTO wishlists (user_key, product_id) VALUES ($1,$2) ON CONFLICT DO NOTHING`,
      [userKey, productId],
    );
    res.status(201).json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.delete('/api/wishlist', async (req, res, next) => {
  try {
    const userKey = String(req.query.user || '');
    const productId = String(req.query.productId || '');
    if (!USER_KEY_RE.test(userKey) || !productId) return res.status(400).json({ error: 'Invalid wishlist entry' });
    await pool.query('DELETE FROM wishlists WHERE user_key = $1 AND product_id = $2', [userKey, productId]);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

/* ------------------------------------------------------------------ orders */

app.post('/api/orders', async (req, res, next) => {
  try {
    const body = req.body || {};
    const name = String(body.customerName || '').trim();
    const email = String(body.email || '').trim();
    const address = String(body.address || '').trim();
    const items = Array.isArray(body.items) ? body.items : [];

    const errors = {};
    if (name.length < 2) errors.customerName = 'Enter your full name.';
    if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.';
    if (address.length < 8) errors.address = 'Enter a complete delivery address.';
    if (!items.length) errors.items = 'Your cart is empty.';

    if (Object.keys(errors).length) return res.status(400).json({ errors });

    // Prices always come from the database, never from the client.
    const ids = [...new Set(items.map((i) => String(i.id)))];
    const { rows } = await pool.query(
      'SELECT id, name_en, name_fa, brand, price, image FROM products WHERE id = ANY($1)',
      [ids],
    );
    const byId = new Map(rows.map((r) => [r.id, r]));

    const lines = [];
    for (const item of items) {
      const product = byId.get(String(item.id));
      if (!product) return res.status(400).json({ errors: { items: `Unknown product: ${item.id}` } });
      const qty = Math.min(20, Math.max(1, Math.trunc(Number(item.qty) || 1)));
      lines.push({
        id: product.id,
        name: product.name_en,
        name_en: product.name_en,
        name_fa: product.name_fa,
        brand: product.brand,
        image: product.image,
        price: product.price,
        qty,
        lineTotal: product.price * qty,
      });
    }

    const total = lines.reduce((sum, l) => sum + l.lineTotal, 0);
    const id = `SB-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

    const inserted = await pool.query(
      `INSERT INTO orders (id, customer_name, email, address, items, total)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [id, name, email, address, JSON.stringify(lines), total],
    );

    res.status(201).json(toOrder(inserted.rows[0]));
  } catch (err) {
    next(err);
  }
});

app.get('/api/orders/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM orders WHERE id = $1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Order not found' });
    res.json(toOrder(rows[0]));
  } catch (err) {
    next(err);
  }
});

/* -------------------------------------------------------------- newsletter */

app.post('/api/subscribers', async (req, res, next) => {
  try {
    const email = String((req.body || {}).email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ errors: { email: 'Enter a valid email address.' } });
    }

    const id = crypto.randomUUID();
    const { rowCount } = await pool.query(
      `INSERT INTO subscribers (id, email) VALUES ($1,$2) ON CONFLICT (email) DO NOTHING`,
      [id, email],
    );

    res.status(201).json({ ok: true, alreadySubscribed: rowCount === 0 });
  } catch (err) {
    next(err);
  }
});

/* ------------------------------------------------------------------ errors */

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err, _req, res, _next) => {
  console.error('[samanboy] api error:', err);
  res.status(500).json({ error: 'Something went wrong. Please try again.' });
});

async function start() {
  for (let attempt = 1; attempt <= 30; attempt += 1) {
    try {
      await initDb();
      break;
    } catch (err) {
      if (attempt === 30) throw err;
      console.log(`[samanboy] database not ready (${err.code || err.message}), retry ${attempt}/30`);
      await new Promise((r) => setTimeout(r, 2000));
    }
  }

  app.listen(PORT, '0.0.0.0', () => console.log(`[samanboy] api listening on :${PORT}`));
}

start().catch((err) => {
  console.error('[samanboy] failed to start', err);
  process.exit(1);
});
