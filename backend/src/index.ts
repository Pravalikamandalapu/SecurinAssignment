import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import recipesRouter from './routes/recipes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/recipes', recipesRouter);

const port = Number(process.env.PORT || 5173);
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));


### backend/src/loaders/load-json.ts

ts
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool, query } from '../db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.resolve(__dirname, '../../..', 'data', 'US_recipes.json');

function toNull(n: any) {
  return Number.isFinite(n) ? n : null;
}

async function ensureExtensions() {
  try { await query(`CREATE EXTENSION IF NOT EXISTS pg_trgm`); } catch {}
}

async function main() {
  await ensureExtensions();
  const raw = fs.readFileSync(dataPath, 'utf8');
  const parsed = JSON.parse(raw);
  const list: any[] = Array.isArray(parsed) ? parsed : Object.values(parsed);

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    for (const r of list) {
      const rating = toNull(Number(r.rating));
      const prep = toNull(Number(r.prep_time));
      const cook = toNull(Number(r.cook_time));
      const total = toNull(Number(r.total_time));

      await client.query(
        `INSERT INTO recipes (cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [
          r.cuisine ?? null,
          r.title ?? null,
          rating,
          prep,
          cook,
          total,
          r.description ?? null,
          r.nutrients ?? null,
          r.serves ?? null
        ]
      );
    }

    await client.query('COMMIT');
    console.log(`Inserted ${list.length} recipes.`);
  } catch (e) {
    await client.query('ROLLBACK');
    console.error(e);
    process.exit(1);
  } finally {
    client.release();
  }
}

main();
