import pg from 'pg';
import { products } from './seed-data.js';

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
});

const SCHEMA = `
CREATE TABLE IF NOT EXISTS products (
  id           text PRIMARY KEY,
  name         text NOT NULL,
  brand        text NOT NULL,
  type         text NOT NULL,
  category     text NOT NULL,
  price        integer NOT NULL,
  hp           integer,
  cc           integer,
  weight       integer,
  description  text NOT NULL,
  image        text NOT NULL,
  is_featured  boolean NOT NULL DEFAULT false,
  sort_order   integer NOT NULL DEFAULT 0
);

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
`;

export async function initDb() {
  await pool.query(SCHEMA);

  const { rows } = await pool.query('SELECT count(*)::int AS n FROM products');
  if (rows[0].n > 0) return;

  for (const [i, p] of products.entries()) {
    await pool.query(
      `INSERT INTO products
         (id, name, brand, type, category, price, hp, cc, weight, description, image, is_featured, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
       ON CONFLICT (id) DO NOTHING`,
      [
        p.id,
        p.name,
        p.brand,
        p.type,
        p.category,
        p.price,
        p.hp,
        p.cc,
        p.weight,
        p.description,
        p.image,
        p.isFeatured,
        i,
      ],
    );
  }
  console.log(`[ridex] seeded ${products.length} products`);
}

export function toProduct(row) {
  return {
    id: row.id,
    name: row.name,
    brand: row.brand,
    type: row.type,
    category: row.category,
    price: row.price,
    hp: row.hp,
    cc: row.cc,
    weight: row.weight,
    description: row.description,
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
