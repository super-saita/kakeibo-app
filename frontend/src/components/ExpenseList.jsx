import { CATEGORY_COLORS } from "../constants.js";

// 登録済みの支出（商品名・金額・日付）を一覧表示するコンポーネント
export default function ExpenseList({ expenses, onRemove }) {
  if (expenses.length === 0) {
    return (
      <section className="card">
        <h2>支出一覧</h2>
        <p className="empty">まだ登録された支出がありません。レシートを読み込んでください。</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>支出一覧</h2>
      <table className="expense-table">
        <thead>
          <tr>
            <th>日付</th>
            <th>店舗</th>
            <th>商品名</th>
            <th>金額</th>
            <th>カテゴリ</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{expense.date}</td>
              <td>{expense.storeName}</td>
              <td>{expense.name}</td>
              <td className="price">¥{expense.price.toLocaleString()}</td>
              <td>
                <span
                  className="category-tag"
                  style={{ backgroundColor: CATEGORY_COLORS[expense.category] || "#8c98a8" }}
                >
                  {expense.category}
                </span>
              </td>
              <td>
                <button className="remove-button" onClick={() => onRemove(expense.id)}>
                  削除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
