import { Router } from "express";
import multer from "multer";
import Anthropic from "@anthropic-ai/sdk";
import { receiptJsonSchema, CATEGORIES } from "../receiptSchema.js";

const router = Router();

// アップロードされた画像はディスクに保存せずメモリ上でのみ扱う
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

// APIキーはサーバー側の環境変数からのみ読み込む（ブラウザには一切渡さない）
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

router.post("/analyze-receipt", upload.single("receipt"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "画像ファイルが送信されていません。" });
    }

    if (!ALLOWED_MIME_TYPES.has(req.file.mimetype)) {
      return res.status(400).json({ error: "対応していない画像形式です。JPEG/PNG/WebP/GIFを利用してください。" });
    }

    const base64Image = req.file.buffer.toString("base64");

    const response = await anthropic.messages.create({
      model: "claude-haiku-4-5",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: req.file.mimetype,
                data: base64Image,
              },
            },
            {
              type: "text",
              text:
                "このレシート画像を読み取り、購入日・店舗名・商品ごとの名称と金額・カテゴリ・合計金額を抽出してください。" +
                `カテゴリは次の中から最も適切なものを選んでください: ${CATEGORIES.join("、")}。` +
                "金額は税込みの数値のみとし、通貨記号やカンマは含めないでください。",
            },
          ],
        },
      ],
      output_config: {
        format: {
          type: "json_schema",
          schema: receiptJsonSchema,
        },
      },
    });

    const textBlock = response.content.find((block) => block.type === "text");
    if (!textBlock) {
      return res.status(502).json({ error: "Claude APIから解析結果を取得できませんでした。" });
    }

    const parsed = JSON.parse(textBlock.text);
    return res.json(parsed);
  } catch (error) {
    console.error("レシート解析エラー:", error);
    return res.status(500).json({ error: "レシートの解析中にエラーが発生しました。" });
  }
});

export default router;
