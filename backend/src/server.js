import "dotenv/config";
import express from "express";
import cors from "cors";
import analyzeReceiptRouter from "./routes/analyzeReceipt.js";

const app = express();
const PORT = process.env.PORT || 3001;

if (!process.env.ANTHROPIC_API_KEY) {
  console.warn("警告: ANTHROPIC_API_KEYが設定されていません。.envファイルを確認してください。");
}

app.use(cors());
app.use(express.json());

app.use("/api", analyzeReceiptRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`家計簿バックエンドサーバーが起動しました: http://localhost:${PORT}`);
});
