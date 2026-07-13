import { useExpenses } from "./hooks/useExpenses.js";
import ReceiptUploader from "./components/ReceiptUploader.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import CategoryPieChart from "./components/CategoryPieChart.jsx";
import MonthlyBarChart from "./components/MonthlyBarChart.jsx";

export default function App() {
  const { expenses, addExpensesFromReceipt, removeExpense } = useExpenses();

  return (
    <div className="app">
      <header className="app-header">
        <h1>レシート家計簿</h1>
        <p>レシート画像をアップロードすると、Claudeが自動で内容を読み取ります。</p>
      </header>

      <main>
        <ReceiptUploader onAnalyzed={addExpensesFromReceipt} />

        <div className="chart-row">
          <CategoryPieChart expenses={expenses} />
          <MonthlyBarChart expenses={expenses} />
        </div>

        <ExpenseList expenses={expenses} onRemove={removeExpense} />
      </main>
    </div>
  );
}
