import { all, run, exec } from './db.js';
export const seedCards = [
['s4-work-hello','四縣腔','職場日常互動','早安，大家好。','𠊎摎大家問早。','ngaiˇ gauˊ taiˊ gaˊ munˇ zoˋ','我跟大家問早。','進辦公室時，先用一句問候開啟新的一天。'],
['s4-work-thanks','四縣腔','職場日常互動','謝謝你幫忙。','承蒙你鬥相共。','shinˇ mungˇ ngiˇ deuˋ xiong kioˊ','謝謝你幫忙。','完成合作後，用這句表達感謝。'],
['s4-family','四縣腔','親子與家庭生活','食飽吂？','食飽吂？','siidˋ bauˋ mangˇ','吃飽了嗎？','和家人一起吃飯時的貼心問候。'],
['s4-commute','四縣腔','通勤 3 分鐘快速句','慢慢行，注意安全。','慢慢仔行，細義喔。','man man erˋ hangˇ, se ngi oˊ','慢慢走，注意安全喔。','出門前用一句客語互道平安。'],
['hl-work-hello','海陸腔','職場日常互動','早安，大家好。','𠊎摎大家問朝。','ngaiˇ gauˋ taiˊ gaˋ munˇ zhau','我跟大家問早。','職場見面時的日常問候。'],
['hl-work-thanks','海陸腔','職場日常互動','謝謝你幫忙。','承蒙你鬥相共。','shinˇ mungˋ ngiˇ deuˇ siong kiung','謝謝你幫忙。','完成合作後，用這句表達感謝。'],
['hl-family','海陸腔','親子與家庭生活','食飽吂？','食飽吂？','shid bauˋ mangˋ','吃飽了嗎？','和家人一起吃飯時的貼心問候。'],
['hl-commute','海陸腔','通勤 3 分鐘快速句','慢慢行，注意安全。','慢慢行，細義喔。','man man hang, se ngi oˋ','慢慢走，注意安全喔。','出門前用一句客語互道平安。']
].map(([id,dialect,category,title,hakka,romanization,translation,note])=>({id,dialect,category,title,hakka,romanization,translation,note}));
export async function initialize() {
 await exec(`CREATE TABLE IF NOT EXISTS cards (id TEXT PRIMARY KEY, dialect TEXT NOT NULL, category TEXT NOT NULL, title TEXT NOT NULL, hakka TEXT NOT NULL, romanization TEXT NOT NULL, translation TEXT NOT NULL, note TEXT NOT NULL); CREATE TABLE IF NOT EXISTS favorites (card_id TEXT PRIMARY KEY REFERENCES cards(id), created_at TEXT NOT NULL); CREATE TABLE IF NOT EXISTS checkins (day TEXT PRIMARY KEY, count INTEGER NOT NULL DEFAULT 1);`);
 if (!(await all('SELECT id FROM cards LIMIT 1')).length) for (const c of seedCards) await run('INSERT INTO cards (id,dialect,category,title,hakka,romanization,translation,note) VALUES (?,?,?,?,?,?,?,?)',[c.id,c.dialect,c.category,c.title,c.hakka,c.romanization,c.translation,c.note]);
}
