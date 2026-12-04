import pg from 'pg';
import { products } from './seed-data.js';

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
});

const SCHEMA = `
CREATE TABLE IF NOT EXISTS products (
  id             text PRIMARY KEY,
  name           text NOT NULL,
  name_en        text,
  name_fa        text,
  brand          text NOT NULL,
  type           text NOT NULL,
  category       text NOT NULL,
  price          integer NOT NULL,
  hp             integer,
  cc             integer,
  weight         integer,
  description    text NOT NULL,
  description_en text,
  description_fa text,
  image          text NOT NULL,
  is_featured    boolean NOT NULL DEFAULT false,
  sort_order     integer NOT NULL DEFAULT 0
);

ALTER TABLE products ADD COLUMN IF NOT EXISTS name_en text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS name_fa text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS description_en text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS description_fa text;

CREATE TABLE IF NOT EXISTS orders (
  id             text PRIMARY KEY,
  customer_name  text NOT NULL,
  email          text NOT NULL,
  address        text NOT NULL,
  items          jsonb NOT NULL,
  total          integer NOT NULL,
  status         text NOT NULL DEFAULT 'demo-pending',
  created_at     timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS subscribers (
  id          text PRIMARY KEY,
  email       text NOT NULL UNIQUE,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS wishlists (
  user_key    text NOT NULL,
  product_id  text NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_key, product_id)
);
`;

export async function initDb() {
  await pool.query(SCHEMA);

  // Keep rows seeded by earlier versions of the demo in sync with the
  // bilingual catalogue, including the brand rename.
  for (const [i, p] of products.entries()) {
    await pool.query(
      `UPDATE products
          SET name_en = $2, name_fa = $3, description_en = $4, description_fa = $5,
              brand = $6, sort_order = $7
        WHERE id = $1`,
      [p.id, p.nameEn, p.nameFa, p.descriptionEn, p.descriptionFa, p.brand, i],
    );
  }
  await pool.query(`UPDATE products SET brand = 'SAMANBOY' WHERE brand = 'RIDEX'`);

  const { rows } = await pool.query('SELECT count(*)::int AS n FROM products');
  if (rows[0].n > 0) return;

  for (const [i, p] of products.entries()) {
    await pool.query(
      `INSERT INTO products
         (id, name, name_en, name_fa, brand, type, category, price, hp, cc, weight,
          description, description_en, description_fa, image, is_featured, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
       ON CONFLICT (id) DO NOTHING`,
      [
        p.id,
        p.nameEn,
        p.nameEn,
        p.nameFa,
        p.brand,
        p.type,
        p.category,
        p.price,
        p.hp,
        p.cc,
        p.weight,
        p.descriptionEn,
        p.descriptionEn,
        p.descriptionFa,
        p.image,
        p.isFeatured,
        i,
      ],
    );
  }
  console.log(`[samanboy] seeded ${products.length} products`);
}

export function toProduct(row) {
  return {
    id: row.id,
    name: row.name_en || row.name,
    name_en: row.name_en || row.name,
    name_fa: row.name_fa || row.name_en || row.name,
    brand: row.brand,
    type: row.type,
    category: row.category,
    price: row.price,
    hp: row.hp,
    cc: row.cc,
    weight: row.weight,
    description: row.description_en || row.description,
    description_en: row.description_en || row.description,
    description_fa: row.description_fa || row.description_en || row.description,
    image: row.image,
    isFeatured: row.is_featured,
  };
}

export function toOrder(row) {
  return {
    id: row.id,
    customerName: row.customer_name,
    email: row.email,
    address: row.address,
    items: row.items,
    total: row.total,
    status: row.status,
    createdAt: row.created_at,
  };
}
