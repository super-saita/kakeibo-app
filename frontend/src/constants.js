// カテゴリと表示色の対応表（円グラフ・タグ表示で共通利用）
// 色はCVD(色覚多様性)安全性を検証済みのカテゴリカルパレットから、
// 隣接ペアの弁別性が最大になる順序で割り当てている
export const CATEGORY_COLORS = {
  食費: "#2a78d6",
  外食: "#1baf7a",
  日用品: "#eda100",
  交通費: "#008300",
  医療: "#4a3aa7",
  娯楽: "#e34948",
  その他: "#e87ba4",
};

export const CATEGORIES = Object.keys(CATEGORY_COLORS);

export const LOCAL_STORAGE_KEY = "kakeibo-expenses";
