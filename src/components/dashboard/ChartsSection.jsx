import { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { useFinanceStore } from "../../store/useFinanceStore";
import {
  filterTransactionsByRange,
  generateBalanceTrend,
  getCategoryData,
} from "../../utils/helpers";

const COLORS = ["#6366F1", "#22C55E", "#EF4444", "#F59E0B"];
const PERIODS = ["7D", "30D", "3M", "1Y", "ALL"];

export default function ChartsSection() {
  const { transactions } = useFinanceStore();
  const [range, setRange] = useState("30D");

  const filteredTransactions = useMemo(
    () => filterTransactionsByRange(transactions, range),
    [transactions, range]
  );

  const trendData = useMemo(
    () => generateBalanceTrend(filteredTransactions),
    [filteredTransactions]
  );

  const categoryData = useMemo(
    () => getCategoryData(filteredTransactions),
    [filteredTransactions]
  );

  if (!transactions.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl text-center text-gray-400">
        No data to display 📊
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

      {/* AREA CHART */}
      <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm">

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            Balance Trend
          </h2>

          <div className="flex gap-2">
            {PERIODS.map((p) => (
              <button
                key={p}
                onClick={() => setRange(p)}
                className={`px-3 py-1 text-sm rounded-full ${
                  range === p
                    ? "bg-indigo-500 text-white"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="w-full h-[280px]">
          <ResponsiveContainer>
            <AreaChart data={trendData}>

              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                </linearGradient>
              </defs>

              <XAxis
                dataKey="timestamp"
                type="number"
                domain={["dataMin", "dataMax"]}
                tickFormatter={(ts) =>
                  new Date(ts).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                  })
                }
              />

              <YAxis tickFormatter={(val) => `₹${val}`} />

              <Tooltip
                formatter={(value, name, props) => {
                  const prev = props.payload?.prev || 0;
                  const change = value - prev;

                  return [
                    `₹${value} (${change >= 0 ? "+" : ""}${change})`,
                    "Balance",
                  ];
                }}
                labelFormatter={(label) =>
                  new Date(label).toLocaleDateString("en-IN")
                }
              />

              <Area
                type="monotone"
                dataKey="balance"
                stroke="#6366F1"
                strokeWidth={3}
                fill="url(#colorBalance)"
              />

            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* PIE */}
      <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
          Spending Breakdown
        </h2>

        <div className="w-full h-[250px]">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={categoryData} dataKey="value" outerRadius={90}>
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip formatter={(value) => `₹${value}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}