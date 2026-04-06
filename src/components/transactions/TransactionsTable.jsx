import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Trash2,
} from "lucide-react";
import { useFinanceStore } from "../../store/useFinanceStore";
import AddTransactionModal from "./AddTransactionModal";

export default function TransactionsTable() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("latest");

  const { role, transactions, deleteTransaction } = useFinanceStore();
  const [showModal, setShowModal] = useState(false);

  const filteredData = transactions
    .filter((t) => {
      const matchesSearch =
        t.category.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ? true : t.type === filter;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sort === "latest") return new Date(b.date) - new Date(a.date);
      if (sort === "oldest") return new Date(a.date) - new Date(b.date);
      if (sort === "amount") return b.amount - a.amount;
      return 0;
    });

  return (
    <div className="bg-white dark:text-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Transactions
        </h2>

        {role === "admin" && (
          <button
            onClick={() => setShowModal(true)}
            className="bg-indigo-500 text-white px-4 py-2 rounded-xl hover:bg-indigo-600 transition-all duration-200"
          >
            + Add Transaction
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between mb-4">
        {/* Search */}
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-3 py-2 w-full border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Selects */}
        <div className="flex gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-300 dark:border-gray-700 rounded-xl px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 dark:border-gray-700 rounded-xl px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="amount">Amount</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 dark:text-gray-400 border-b">
              <th className="py-2">Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
              {role === "admin" && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {filteredData.map((t) => (
              <tr
                key={t.id}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <td className="py-3 text-gray-900 dark:text-gray-100">
                  {t.date}
                </td>

                <td className="font-medium flex py-3 items-center gap-2 text-gray-900 dark:text-gray-100">
                  {t.type === "income" ? (
                    <ArrowUpRight className="text-green-500 w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="text-red-500 w-4 h-4" />
                  )}
                  ₹{t.amount.toLocaleString()}
                </td>

                <td>{t.category}</td>

                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      t.type === "income"
                        ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                        : "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
                    }`}
                  >
                    {t.type}
                  </span>
                </td>

                {role === "admin" && (
                  <td>
                    <button
                      onClick={() => deleteTransaction(t.id)}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <AddTransactionModal close={() => setShowModal(false)} />
      )}

      {/* Empty */}
      {filteredData.length === 0 && (
        <p className="text-center text-gray-400 mt-4">
          No transactions found
        </p>
      )}
    </div>
  );
}