# kakeibo-app

レシート画像をアップロードすると、Claude APIが商品名・金額・日付を自動で読み取り、カテゴリ別・月別に集計する家計簿Webアプリです。

## 構成

- `backend/` — Node.js (Express) サーバー。Claude API (`claude-haiku-4-5`) を呼び出し、レシート画像を解析する。APIキーはサーバー側の環境変数でのみ管理し、ブラウザには渡さない。
- `frontend/` — React (Vite) フロントエンド。アップロード・一覧表示・Chart.jsによる円グラフ/棒グラフ表示を行う。登録データはブラウザのlocalStorageに保存され、リロードしても消えない。

## セットアップ

### バックエンド

```bash
cd backend
npm install
cp .env.example .env   # .envにANTHROPIC_API_KEYを設定する
npm run dev             # http://localhost:3001 で起動
```

### フロントエンド

```bash
cd frontend
npm install
npm run dev              # http://localhost:5173 で起動 (開発時は/apiをbackendへプロキシ)
```

ブラウザで `http://localhost:5173` を開き、レシート画像をアップロードして「解析する」を押すと、Claude APIによる解析結果が一覧・グラフに反映されます。
