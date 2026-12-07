import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { all, run, dialect } from './db.js';
import { initialize } from './seed.js';
const app=express(), here=path.dirname(fileURLToPath(import.meta.url));
app.use(cors()); app.use(express.json({limit:'32kb'}));
app.get('/api/health',(_req,res)=>res.json({status:'ok',database:dialect}));
app.get('/api/cards',async(req,res)=>{try{const p=[];let q='SELECT * FROM cards WHERE 1=1';if(req.query.dialect){q+=' AND dialect=?';p.push(req.query.dialect)}if(req.query.category){q+=' AND category=?';p.push(req.query.category)}res.json(await all(q+' ORDER BY id',p))}catch{res.status(500).json({error:'讀取練習卡失敗'})}});
app.get('/api/favorites',async(_req,res)=>{try{res.json(await all('SELECT card_id FROM favorites ORDER BY created_at DESC'))}catch{res.status(500).json({error:'讀取收藏失敗'})}});
app.post('/api/favorites/:id',async(req,res)=>{try{const e=await all('SELECT card_id FROM favorites WHERE card_id=?',[req.params.id]);if(e.length)await run('DELETE FROM favorites WHERE card_id=?',[req.params.id]);else await run('INSERT INTO favorites (card_id,created_at) VALUES (?,?)',[req.params.id,new Date().toISOString()]);res.json({favorited:!e.length})}catch{res.status(404).json({error:'找不到這張練習卡'})}});
app.get('/api/checkins',async(_req,res)=>{try{res.json(await all('SELECT day FROM checkins ORDER BY day DESC LIMIT 90'))}catch{res.status(500).json({error:'讀取打卡失敗'})}});
app.post('/api/checkins',async(_req,res)=>{try{const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());await run('INSERT INTO checkins (day,count) VALUES (?,1) ON CONFLICT(day) DO UPDATE SET count=count+1',[day]);res.json({day})}catch{res.status(500).json({error:'打卡失敗'})}});
if(process.env.NODE_ENV==='production'){const dist=path.resolve(here,'../dist');app.use(express.static(dist));app.get('*path',(_req,res)=>res.sendFile(path.join(dist,'index.html')))}
const port=Number(process.env.PORT)||3000;
initialize().then(()=>app.listen(port,'0.0.0.0',()=>console.log(`HakkaSprint listening on ${port} (${dialect})`))).catch(e=>{console.error('Database initialization failed',e);process.exit(1)});
