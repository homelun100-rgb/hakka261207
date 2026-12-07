# 客語微練 HakkaSprint

每天用幾分鐘練習客語的響應式 Web / PWA MVP。前端使用 React + Vite，API 使用 Express；本機預設 SQLite，設定 `DATABASE_URL` 可切換 PostgreSQL。種子句型是示範內容，實際使用前建議由客語母語者校訂各腔調用字與拼音。

## 功能

- 四縣腔、海陸腔切換；資料欄位可擴充大埔、饒平、詔安腔。
- 職場、親子家庭、通勤三種情境篩選。
- 瀏覽例句、瀏覽器語音播放、0.8x / 1.0x 語速、MediaRecorder 錄音。
- 可替換的模擬評測回饋、收藏、每日打卡、家庭共學卡。
- 手機友善版面與 PWA manifest。

錄音只留在瀏覽器記憶體中，頁面關閉後即消失，不上傳伺服器。模擬評測不代表真實語音辨識結果。播放使用瀏覽器語音合成，客語音色視裝置而定。

## 本機開發

需求：Node.js 20 或更新版本、npm。

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

Vite 開發頁面預設 `http://localhost:5173`，Express API 預設 `http://localhost:3000`。健康檢查：`http://localhost:3000/api/health`。SQLite 資料庫會在首次啟動時初始化於 `server/data/hakkasprint.db` 並寫入種子句型。

Production build 與本機整合預覽：

```powershell
npm run build
$env:NODE_ENV="production"
npm start
```

開啟 `http://localhost:3000`。清除本機資料時，先停止伺服器，再刪除 `server/data/hakkasprint.db`；下次啟動會重新建立種子資料。

## 環境變數

| 變數 | 用途 | 預設 |
|---|---|---|
| `PORT` | HTTP 連接埠（Render 自動提供） | `3000` |
| `NODE_ENV` | production 時提供 `dist/` 靜態檔 | `development` |
| `DATABASE_URL` | 有值時連 PostgreSQL，空白時 SQLite | 空白 |
| `DATABASE_SSL` | PostgreSQL SSL；供應商需要時設 `true` | `false` |
| `SQLITE_PATH` | SQLite 檔案位置 | `server/data/hakkasprint.db` |

SQLite 適合本機試用。Render Web Service 的本機磁碟可能在重新部署時重置；正式長期保存請用 Render PostgreSQL，並附加持久磁碟或 PostgreSQL。`render.yaml` 會建立 PostgreSQL 資料庫。

## GitHub 推送

先在 GitHub 建立空白 Repository，將下方 `<你的帳號>`、`<Repository名稱>` 換成實際值：

```powershell
git init
git add .
git commit -m "Build HakkaSprint learning MVP"
git branch -M main
git remote add origin https://github.com/<你的帳號>/<Repository名稱>.git
git push -u origin main
```

`.gitignore` 排除依賴、建置輸出、環境檔、本機 SQLite 與錄音檔。不要提交 `.env` 或資料庫密碼。

## Render 部署

1. 將程式推送至 GitHub。
2. 在 Render Dashboard 選 **New → Blueprint**，連結該 Repository，Render 讀取根目錄的 `render.yaml`。
3. 確認建立 `hakkasprint` Web Service 和 `hakkasprint-db` PostgreSQL；首次部署等待 build 完成。
4. Web Service 環境設定包含 `NODE_ENV=production`、`DATABASE_URL`（Blueprint 連結的 Internal Database URL）、`DATABASE_SSL=false`。Render 自動注入 `PORT`，無須自行固定。
5. 開啟 Render 提供的網址；健康檢查 `https://<服務網址>/api/health` 預期回傳 `{"status":"ok","database":"postgres"}`。

若採手動建立 Web Service：Root Directory 留空，Build Command 設 `npm ci && npm run build`，Start Command 設 `npm start`，Health Check Path 設 `/api/health`；新增上述環境變數並連結 PostgreSQL 的 Internal URL。

## 專案目錄

```text
客語APP/
├── client/
│   ├── public/manifest.webmanifest
│   ├── public/sw.js
│   ├── src/App.jsx
│   ├── src/main.jsx
│   ├── src/pwa.js
│   ├── src/style.css
│   └── index.html
├── server/
│   ├── data/.gitkeep
│   ├── db.js
│   ├── index.js
│   └── seed.js
├── .env.example
├── .gitignore
├── package.json
├── render.yaml
└── vite.config.js
```

資料表 `cards` 的 `dialect` 為一般文字欄位，所以可直接新增大埔腔、饒平腔、詔安腔資料；前端腔調選單目前先標示為擴充中。
