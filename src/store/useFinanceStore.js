import { create } from "zustand";
import { transactions as mockData } from "../data/mockData";

export const useFinanceStore = create((set) => {
  const saved = localStorage.getItem("finance-data");

  return {
    role: "viewer",

    transactions: saved ? JSON.parse(saved) : mockData,

    setRole: (role) => set({ role }),
    deleteTransaction: (id) =>
      set((state) => {
        const updated = state.transactions.filter((t) => t.id !== id);

        localStorage.setItem("finance-data", JSON.stringify(updated));

        return { transactions: updated };
      }),
    addTransaction: (newTransaction) =>
      set((state) => {
        const updated = [
          { id: Date.now(), ...newTransaction },
          ...state.transactions,
        ];

        localStorage.setItem("finance-data", JSON.stringify(updated));

        return { transactions: updated };
      }),
  };
});
