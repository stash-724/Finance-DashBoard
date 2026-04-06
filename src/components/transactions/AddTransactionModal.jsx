import { useState, useEffect } from "react";
import { useFinanceStore } from "../../store/useFinanceStore";
import { motion } from "framer-motion";

export default function AddTransactionModal({ close }) {
    const { addTransaction } = useFinanceStore();

    const [form, setForm] = useState({
        amount: "",
        category: "",
        type: "expense",
        date: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        addTransaction({
            ...form,
            amount: Number(form.amount),
        });

        close();
    };

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") close();
        };

        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center" onClick={close}>

            <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }} 
            exit={{ scale: 0.8, opacity: 0 }} 
        transition={{ duration: 0.3 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl w-[350px] shadow-lg" 
            onClick={(e) => e.stopPropagation()}>
                <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Add Transaction
                </h2>

                <form onSubmit={handleSubmit} className="space-y-3">

                    <input
                        type="number"
                        placeholder="Amount"
                        required
                        className="w-full border rounded-xl px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        onChange={(e) =>
                            setForm({ ...form, amount: e.target.value })
                        }
                    />

                    <input
                        type="text"
                        placeholder="Category"
                        required
                        className="w-full border rounded-xl px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        onChange={(e) =>
                            setForm({ ...form, category: e.target.value })
                        }
                    />

                    <input
                        type="date"
                        required
                        className="w-full border rounded-xl px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        onChange={(e) =>
                            setForm({ ...form, date: e.target.value })
                        }
                    />

                    <select
                        className="w-full border rounded-xl px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        onChange={(e) =>
                            setForm({ ...form, type: e.target.value })
                        }
                    >
                        <option value="expense">Expense</option>
                        <option value="income">Income</option>
                    </select>

                    <div className="flex justify-end gap-2 mt-4">
                        <button
                            type="button"
                            onClick={close}
                            className="px-4 py-2 rounded-xl border"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="px-4 py-2 rounded-xl bg-indigo-500 text-white"
                        >
                            Add
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}