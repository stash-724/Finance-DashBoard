import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { motion } from "framer-motion";
import { useFinanceStore } from "../../store/useFinanceStore";

export default function SummaryCards() {
  const { transactions } = useFinanceStore();

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <Card
          title="Total Balance"
          value={balance}
          icon={<Wallet />}
          color="text-indigo-500"
          hover:shadow-lg transition-all duration-200
        />
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <Card
          title="Income"
          value={totalIncome}
          icon={<TrendingUp />}
          color="text-green-500"
          hover:shadow-lg transition-all duration-200
        />
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <Card
          title="Expenses"
          value={totalExpense}
          icon={<TrendingDown />}
          color="text-red-500"
          hover:shadow-lg transition-all duration-200
        />
      </motion.div>
    </div>
  );
}

function Card({ title, value, icon, color }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200">

      <div className="flex items-center justify-between">
        <p className="text-gray-500 text-sm">{title}</p>
        <div className={`p-2 rounded-xl bg-gray-100 ${color}`}>
          {icon}
        </div>
      </div>

      <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
        ₹{value.toLocaleString()}
      </h2>
    </div>
  );
}