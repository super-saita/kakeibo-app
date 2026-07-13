import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
} from "chart.js";
import { aggregateByMonth } from "../utils/aggregate.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

// 月別の支出合計を表示する棒グラフ（単一系列なので凡例は不要）
export default function MonthlyBarChart({ expenses }) {
  const totals = aggregateByMonth(expenses);
  const labels = Object.keys(totals);

  if (labels.length === 0) {
    return (
      <section className="card">
        <h2>月別集計</h2>
        <p className="empty">データがありません。</p>
      </section>
    );
  }

  const data = {
    labels,
    datasets: [
      {
        label: "支出合計",
        data: labels.map((label) => totals[label]),
        backgroundColor: "#2a78d6",
        borderRadius: 4,
        maxBarThickness: 48,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `¥${context.parsed.y.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#898781" },
      },
      y: {
        beginAtZero: true,
        grid: { color: "#e1e0d9" },
        ticks: {
          color: "#898781",
          callback: (value) => `¥${value.toLocaleString()}`,
        },
      },
    },
  };

  return (
    <section className="card">
      <h2>月別集計</h2>
      <div className="chart-wrapper">
        <Bar data={data} options={options} />
      </div>
    </section>
  );
}
