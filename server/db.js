import fs from 'node:fs';
import path from 'node:path';

export const dialect = process.env.DATABASE_URL ? 'postgres' : 'sqlite';
let sqlite;
let pool;

if (dialect === 'postgres') {
  const { Pool } = await import('pg');
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
  });
} else {
  const Database = (await import('better-sqlite3')).default;
  const dbPath = path.resolve(process.env.SQLITE_PATH || 'server/data/hakkasprint.db');
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  sqlite = new Database(dbPath);
  sqlite.pragma('journal_mode = WAL');
  sqlite.pragma('foreign_keys = ON');
}

function compile(sql) {
  let index = 0;
  return sql.replace(/\?/g, () => '$' + (++index));
}

export async function exec(sql) {
  if (sqlite) sqlite.exec(sql);
  else await pool.query(sql);
}

export async function all(sql, params = []) {
  if (sqlite) return sqlite.prepare(sql).all(...params);
  return (await pool.query(compile(sql), params)).rows;
}

export async function run(sql, params = []) {
  if (sqlite) return sqlite.prepare(sql).run(...params);
  return pool.query(compile(sql), params);
}
