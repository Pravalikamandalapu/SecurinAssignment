import 'dotenv/config';
import pg from 'pg';

export const pool = new pg.Pool({ connectionString: process.env.PGURI });

export async function query<T = any>(text: string, params: any[] = []) {
  const res = await pool.query<T>(text, params);
  return res.rows;
}
