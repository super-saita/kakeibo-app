import { useEffect, useState } from "react";
import { LOCAL_STORAGE_KEY } from "../constants.js";

// 支出データをlocalStorageに永続化するフック。
// リロードしてもデータが消えないようにする。
export function useExpenses() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  // レシート解析結果(商品配列)をまとめて追加する
  function addExpensesFromReceipt(receipt) {
    const createdAt = Date.now();
    const newExpenses = receipt.items.map((item, index) => ({
      id: `${createdAt}-${index}`,
      date: receipt.date || "",
      storeName: receipt.storeName || "",
      name: item.name,
      price: item.price,
      category: item.category,
      createdAt,
    }));
    setExpenses((prev) => [...newExpenses, ...prev]);
  }

  function removeExpense(id) {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  }

  return { expenses, addExpensesFromReceipt, removeExpense };
}
