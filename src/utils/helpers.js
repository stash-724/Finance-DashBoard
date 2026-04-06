// utils/helpers.js

// 📅 Filter transactions by time range
export function filterTransactionsByRange(transactions, range) {
  const now = new Date();

  let daysMap = {
    "7D": 7,
    "30D": 30,
    "3M": 90,
    "1Y": 365,
  };

  if (range === "ALL") return transactions;

  const days = daysMap[range];
  const pastDate = new Date();
  pastDate.setDate(now.getDate() - days);

  return transactions.filter(
    (t) => new Date(t.date) >= pastDate
  );
}

// 📈 Balance trend with missing dates filled
export function generateBalanceTrend(transactions) {
  if (!transactions.length) return [];

  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  let balance = 0;
  const map = new Map();

  sorted.forEach((t) => {
    const dateKey = new Date(t.date).toDateString();

    balance += t.type === "income" ? t.amount : -t.amount;

    map.set(dateKey, balance);
  });

  const result = [];
  let currentDate = new Date(sorted[0].date);
  const lastDate = new Date(sorted[sorted.length - 1].date);

  let lastBalance = 0;

  while (currentDate <= lastDate) {
    const key = currentDate.toDateString();

    if (map.has(key)) {
      lastBalance = map.get(key);
    }

    result.push({
      timestamp: currentDate.getTime(),
      balance: lastBalance,
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return result;
}

// 📊 Category breakdown
export function getCategoryData(transactions) {
  const map = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      map[t.category] = (map[t.category] || 0) + t.amount;
    }
  });

  return Object.keys(map).map((key) => ({
    name: key,
    value: map[key],
  }));
}

// 🔥 ADVANCED INSIGHTS
export function getInsights(transactions) {
  let totalIncome = 0;
  let totalExpense = 0;
  let categoryMap = {};

  const now = new Date();

  let thisWeek = 0;
  let lastWeek = 0;
  let thisMonth = 0;
  let lastMonth = 0;

  transactions.forEach((t) => {
    const date = new Date(t.date);

    if (t.type === "income") {
      totalIncome += t.amount;
    } else {
      totalExpense += t.amount;

      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;

      // Weekly comparison
      const diffDays = (now - date) / (1000 * 60 * 60 * 24);

      if (diffDays <= 7) thisWeek += t.amount;
      else if (diffDays <= 14) lastWeek += t.amount;

      // Monthly comparison
      if (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      ) {
        thisMonth += t.amount;
      } else if (
        date.getMonth() === now.getMonth() - 1 &&
        date.getFullYear() === now.getFullYear()
      ) {
        lastMonth += t.amount;
      }
    }
  });

  const highestCategory = Object.keys(categoryMap).reduce(
    (a, b) => (categoryMap[a] > categoryMap[b] ? a : b),
    Object.keys(categoryMap)[0]
  );

  const weeklyChange =
    lastWeek === 0
      ? 0
      : (((thisWeek - lastWeek) / lastWeek) * 100).toFixed(1);

  const monthlyChange =
    lastMonth === 0
      ? 0
      : (((thisMonth - lastMonth) / lastMonth) * 100).toFixed(1);

  return {
    totalIncome,
    totalExpense,
    highestCategory,
    totalTransactions: transactions.length,
    weeklyChange,
    monthlyChange,
  };
}