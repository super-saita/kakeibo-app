// レシート解析結果のJSONスキーマ定義
// Claude APIのoutput_config.formatに渡し、構造化された出力を保証する

export const CATEGORIES = ["食費", "日用品", "外食", "交通費", "医療", "娯楽", "その他"];

export const receiptJsonSchema = {
  type: "object",
  properties: {
    date: {
      type: "string",
      description: "レシートに記載された購入日。YYYY-MM-DD形式。読み取れない場合は空文字。",
    },
    storeName: {
      type: "string",
      description: "店舗名。読み取れない場合は空文字。",
    },
    items: {
      type: "array",
      description: "レシートに記載されている商品の一覧",
      items: {
        type: "object",
        properties: {
          name: { type: "string", description: "商品名" },
          price: { type: "integer", description: "商品の金額（円、整数）" },
          category: {
            type: "string",
            enum: CATEGORIES,
            description: "商品の分類カテゴリ",
          },
        },
        required: ["name", "price", "category"],
        additionalProperties: false,
      },
    },
    total: {
      type: "integer",
      description: "レシートの合計金額（円、整数）",
    },
  },
  required: ["date", "storeName", "items", "total"],
  additionalProperties: false,
};
