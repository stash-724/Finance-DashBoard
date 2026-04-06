import { useFinanceStore } from "../../store/useFinanceStore";
import { useState, useEffect } from "react";
export default function Navbar() {
  const { role, setRole } = useFinanceStore();
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };
  return (
    <div className="h-16 px-6 flex items-center justify-between 
    bg-white dark:bg-gray-800 shadow-sm">

      <h1 className="font-semibold text-lg text-gray-900 dark:text-white">
        Finance Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="px-3 py-1 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white"
        >
          {theme === "light"?  "🌙" : "☀️"}
        </button>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border border-gray-300 dark:border-gray-700 
          rounded-xl px-3 py-1 
          bg-white dark:bg-gray-700 
          text-gray-900 dark:text-white"  
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </div>
  );
}