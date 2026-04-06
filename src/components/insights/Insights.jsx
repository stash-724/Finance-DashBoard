import { useFinanceStore } from "../../store/useFinanceStore";
import { getInsights } from "../../utils/helpers";

export default function Insights() {
  const { transactions } = useFinanceStore();

  const {
    totalIncome,
    totalExpense,
    highestCategory,
    totalTransactions,
    weeklyChange,
    monthlyChange,
  } = getInsights(transactions);

  const net = totalIncome - totalExpense;

  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm">
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Insights
      </h2>

      <div className="space-y-3 text-sm">

        <p className="text-gray-600 dark:text-gray-300">
          💰 Total Income:{" "}
          <span className="font-semibold text-green-500">
            ₹{totalIncome.toLocaleString()}
          </span>
        </p>

        <p className="text-gray-600 dark:text-gray-300">
          💸 Total Expense:{" "}
          <span className="font-semibold text-red-500">
            ₹{totalExpense.toLocaleString()}
          </span>
        </p>

        <p className="text-gray-600 dark:text-gray-300">
          📊 Highest Category:{" "}
          <span className="font-semibold">
            {highestCategory || "N/A"}
          </span>
        </p>

        <p className="text-gray-600 dark:text-gray-300">
          🧾 Total Transactions:{" "}
          <span className="font-semibold">
            {totalTransactions}
          </span>
        </p>

        <p className="text-gray-600 dark:text-gray-300">
          📈 Net Balance:{" "}
          <span className="font-semibold text-indigo-500">
            ₹{net.toLocaleString()}
          </span>
        </p>

        {/* 🔥 NEW INSIGHTS */}
        <p className="text-gray-600 dark:text-gray-300">
          📅 Weekly Change:{" "}
          <span className="font-semibold">
            {weeklyChange}% vs last week
          </span>
        </p>

        <p className="text-gray-600 dark:text-gray-300">
          📆 Monthly Change:{" "}
          <span className="font-semibold">
            {monthlyChange}% vs last month
          </span>
        </p>

      </div>
    </div>
  );
}