# 感恩名畫日曆

每天一句感恩的話，配一幅世界名畫與它的故事。這是一個可以加到手機主畫面的網頁 App（PWA），裝好之後會全螢幕開啟，沒有網路也能看。

## 裝到手機

**iPhone（Safari）**：打開網址 → 下方「分享」按鈕 → 「加入主畫面」→「加入」。

**Android（Chrome）**：打開網址 → 右上角「⋮」→「安裝應用程式」或「加到主畫面」。

## 內容

- **感恩話**：366 句，依日期（月／日）對應，同一天每年都是同一句，2 月 29 日也有自己的一句。
- **名畫**：61 幅公有領域作品（含台北故宮的〈谿山行旅圖〉〈早春圖〉），依日期輪流出現。圖片取自 Wikimedia Commons。

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 畫面 |
| `data.js` | 名畫（`PAINTINGS`）與感恩話（`THANKS`） |
| `img/` | 名畫圖片（檔名＝`PAINTINGS` 的 `id`） |
| `icons/` | App 圖示 |
| `manifest.webmanifest` | App 名稱、圖示、顏色 |
| `sw.js` | 離線快取 |

## 怎麼改

- **改感恩話**：改 `data.js` 的 `THANKS`（第 1 句＝1 月 1 日，第 60 句＝2 月 29 日，第 366 句＝12 月 31 日）。
- **加一幅畫**：圖片放進 `img/<id>.jpg`（寬 800 左右），在 `PAINTINGS` 加一筆，再把 `sw.js` 的 `FILES` 加上那張圖。
- ⚠️ 改了任何檔案，都要把 `sw.js` 的 `VERSION` 加一（例如 `v1` → `v2`），手機上已經裝好的 App 才會換成新版。

## 上線

用 GitHub Pages：repo 的 Settings → Pages → Source 選「Deploy from a branch」、分支選 `main`、資料夾選 `/ (root)`。
