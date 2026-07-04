# 🌿 Green Depot 回收預約平台

齊齊減廢回收 · 手機版 PWA 預約抽籤系統

## 📦 檔案說明

| 檔案 | 說明 |
|---|---|
| `green_depot_final.html` | 主平台頁面 |
| `manifest.json` | PWA 設定 |
| `sw.js` | Service Worker 離線快取 |
| `icon-192.png` | App Icon 192×192 |
| `icon-512.png` | App Icon 512×512 |
| `google_apps_script.gs` | Google Sheets 同步後台 |

## 🚀 快速部署

### GitHub Pages（推薦）
1. 將所有檔案上傳到 GitHub 倉庫
2. Settings → Pages → Source 選 `main` branch
3. 存取 URL：`https://你的用戶名.github.io/倉庫名/green_depot_final.html`

### 本地測試
直接用 Chrome 開 `green_depot_final.html` 即可。

## ⚙️ 功能特點

- ✅ 動態權重抽籤（首次均等 → 成功後降權 → 連續未中升權）
- ✅ 6 種結果彈窗訊息
- ✅ 管理後台（密碼：`admin2025`）
- ✅ 設定名額、禮券數量、時段
- ✅ 一鍵抽籤 + 2 秒旋轉動畫
- ✅ 確認 / 撤回 / 取消預約
- ✅ 匯出 CSV
- ✅ 清除全部數據
- ✅ PWA 支援「加到主畫面」
- ✅ 離線快取

## 🔗 Google Sheets 同步設定

1. 前往 [Google Apps Script](https://script.google.com)
2. 新增專案 → 貼入 `google_apps_script.gs`
3. 部署 → 網頁應用程式
4. 執行身分：自己 / 存取權：任何人
5. 複製 Web App URL，回填到 HTML 中對應位置

## 🎨 界面設計

- 深綠色漸變頂部橫幅 + 回收三角 SVG logo
- 420px 手機比例設計
- 先生 / 女士 大按鈕切換
- 圓角輸入框 + 聚焦綠色效果
- 深綠漸變主按鈕 + 箭嘴圖標

## 📱 PWA 安裝

Chrome 開啟頁面後：
- 地址欄右側點擊「安裝」
- 或 Menu → 「加到主畫面」

## 🔒 管理後台

- 密碼：`admin2025`
- 可設定本期名額、禮券數量、各時段人數
- 支援一鍵抽籤、完成、撤回、取消、匯出 CSV、清除數據

---

Made with 🌿 for Green Depot