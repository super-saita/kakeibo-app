// 支出データの集計ロジック（カテゴリ別・月別）

export function aggregateByCategory(expenses) {
  const totals = {};
  for (const expense of expenses) {
    totals[expense.category] = (totals[expense.category] || 0) + expense.price;
  }
  return totals;
}

export function aggregateByMonth(expenses) {
  const totals = {};
  for (const expense of expenses) {
    const month = (expense.date || "").slice(0, 7); // "YYYY-MM"
    if (!month) continue;
    totals[month] = (totals[month] || 0) + expense.price;
  }
  // 月の昇順に並び替え
  return Object.fromEntries(Object.entries(totals).sort(([a], [b]) => a.localeCompare(b)));
}
