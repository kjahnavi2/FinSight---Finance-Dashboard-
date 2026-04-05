import { createContext, useContext, useState, useEffect } from "react";
import { mockTransactions } from "../data/mockData";

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const API = "http://localhost:5000/transactions";

  // 💰 TRANSACTIONS
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : mockTransactions;
  });

  // 💱 CURRENCY
  const [currency, setCurrency] = useState(
    localStorage.getItem("currency") || "INR"
  );

  // =========================
  // 💱 CURRENCY CONVERSION (🔥 ADDED)
  // =========================
  const conversionRates = {
    INR: 1,
    USD: 0.012, // approx
    EUR: 0.011,
  };

  const formatAmount = (amount) => {
    const converted = Number(amount) * conversionRates[currency];

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency,
    }).format(converted);
  };

  // 🔥 LOAD FROM API
  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        setTransactions(data);
        localStorage.setItem("transactions", JSON.stringify(data));
      })
      .catch(() => {
        console.log("⚠️ API failed → using localStorage");
      });
  }, []);

  // 🔥 SAVE TRANSACTIONS
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // 🔥 SAVE CURRENCY
  useEffect(() => {
    localStorage.setItem("currency", currency);
  }, [currency]);

  // ➕ ADD TRANSACTION
  const addTransaction = async (newTransaction) => {
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTransaction),
      });

      const data = await res.json();
      setTransactions((prev) => [data, ...prev]);
    } catch {
      const offlineTx = { ...newTransaction, id: Date.now() };
      setTransactions((prev) => [offlineTx, ...prev]);
    }
  };

  // ❌ DELETE TRANSACTION
  const deleteTransaction = async (id) => {
    try {
      await fetch(`${API}/${id}`, {
        method: "DELETE",
      });
    } catch {
      console.log("⚠️ Delete failed on API, removing locally");
    }

    setTransactions((prev) =>
      prev.filter((txn) => txn.id !== id)
    );
  };

  // =========================
  // 💰 TOTALS (RAW - INR BASE)
  // =========================
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        setTransactions,
        addTransaction,
        deleteTransaction,
        totalIncome,
        totalExpense,
        currency,
        setCurrency,
        formatAmount, // 🔥 IMPORTANT ADDITION
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);