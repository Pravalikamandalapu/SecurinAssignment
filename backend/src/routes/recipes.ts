ts
import { Router } from 'express';
import { query } from '../db.js';
import { paginateSchema, searchSchema } from './validate.js';
import { parseOp } from '../utils/parse-ops.js';

const router = Router();

// GET /api/recipes?page=&limit=
router.get('/', async (req, res) => {
  const { page, limit } = paginateSchema.parse(req.query);
  const offset = (page - 1) * limit;

  const data = await query(
    `SELECT id, cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves
     FROM recipes
     ORDER BY rating DESC NULLS LAST, id ASC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );

  const totalRows = await query<{ count: string }>(`SELECT COUNT(*)::text AS count FROM recipes`);
  const total = Number(totalRows[0].count);
  res.json({ page, limit, total, data });
});

// GET /api/recipes/search?calories=<=400&title=pie&cuisine=American&total_time=<=120&rating=>=4.5
router.get('/search', async (req, res) => {
  const q = searchSchema.parse(req.query);

  const where: string[] = [];
  const params: any[] = [];

  if (q.title) {
    params.push(`%${q.title}%`);
    where.push(`title ILIKE $${params.length}`);
  }
  if (q.cuisine) {
    params.push(q.cuisine);
    where.push(`cuisine = $${params.length}`);
  }

  const cal = parseOp(q.calories);
  if (cal) {
    params.push(cal.value);
    where.push(`(nutrients->>'calories')::numeric ${cal.op} $${params.length}`);
  }

  const tot = parseOp(q.total_time);
  if (tot) {
    params.push(tot.value);
    where.push(`total_time ${tot.op} $${params.length}`);
  }

  const rat = parseOp(q.rating);
  if (rat) {
    params.push(rat.value);
    where.push(`rating ${rat.op} $${params.length}`);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const sql = `SELECT id, cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves
               FROM recipes ${whereSql}
               ORDER BY rating DESC NULLS LAST, id ASC
               LIMIT 200`;

  const data = await query(sql, params);
  res.json({ data });
});

export default router;

