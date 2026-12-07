import { dialect } from './db.js';
let sqlite, pool;
if(dialect==='postgres'){
 const {Pool}=await import('pg');
 pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==='true'?{rejectUnauthorized:false}:undefined});
}else{
 const Database=(await import('better-sqlite3')).default;
 sqlite=new Database(process.env.SQLITE_PATH||'server/data/hakkasprint.db');
 sqlite.pragma('journal_mode = WAL');sqlite.pragma('foreign_keys = ON');
}
export async function exec(sql){if(sqlite)sqlite.exec(sql);else await pool.query(sql)}
function compile(sql){let i=0;return sql.replace(/\?/g,()=>`$${++i}`)}
export async function all(sql,params=[]){if(sqlite)return sqlite.prepare(sql).all(...params);return (await pool.query(compile(sql),params)).rows}
export async function run(sql,params=[]){if(sqlite)return sqlite.prepare(sql).run(...params);return pool.query(compile(sql),params)}
