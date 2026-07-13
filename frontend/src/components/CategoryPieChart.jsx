import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { CATEGORY_COLORS } from "../constants.js";
import { aggregateByCategory } from "../utils/aggregate.js";

ChartJS.register(ArcElement, Tooltip, Legend);

// カテゴリ別の支出割合を表示する円グラフ
export default function CategoryPieChart({ expenses }) {
  const totals = aggregateByCategory(expenses);
  const labels = Object.keys(totals);

  if (labels.length === 0) {
    return (
      <section className="card">
        <h2>カテゴリ別集計</h2>
        <p className="empty">データがありません。</p>
      </section>
    );
  }

  const data = {
    labels,
    datasets: [
      {
        data: labels.map((label) => totals[label]),
        backgroundColor: labels.map((label) => CATEGORY_COLORS[label] || "#898781"),
        borderColor: "#fcfcfb",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        position: "right",
        labels: {
          color: "#52514e",
          boxWidth: 12,
          boxHeight: 12,
          padding: 12,
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.parsed;
            const total = context.dataset.data.reduce((sum, v) => sum + v, 0);
            const percent = total > 0 ? Math.round((value / total) * 100) : 0;
            return `${context.label}: ¥${value.toLocaleString()} (${percent}%)`;
          },
        },
      },
    },
  };

  return (
    <section className="card">
      <h2>カテゴリ別集計</h2>
      <div className="chart-wrapper">
        <Pie data={data} options={options} />
      </div>
    </section>
  );
}
