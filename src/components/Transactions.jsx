import { useState } from "react";
import { useFinance } from "../context/FinanceContext";
import { motion } from "framer-motion";

const Transactions = ({ transactions, role }) => {
  const { deleteTransaction, formatAmount } = useFinance();

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("latest");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [groupBy, setGroupBy] = useState("none");

  // 🔥 FILTER LOGIC (REMOVED DATE + MIN/MAX)
  let filtered = transactions
    .filter((t) => (filter === "all" ? true : t.type === filter))
    .filter((t) =>
      categoryFilter === "all"
        ? true
        : (t.category || "Others") === categoryFilter
    )
    .filter((t) =>
      t.title.toLowerCase().includes(search.toLowerCase())
    );

  // 🔥 SORT (KEEPED HIGH / LOW)
  if (sort === "high") {
    filtered.sort((a, b) => b.amount - a.amount);
  } else if (sort === "low") {
    filtered.sort((a, b) => a.amount - b.amount);
  } else {
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  // 🔥 GROUPING FUNCTION
  const groupTransactions = (data) => {
    if (groupBy === "none") return { All: data };

    return data.reduce((acc, txn) => {
      let key = "Others";

      if (groupBy === "category") {
        key = txn.category || "Others";
      } else if (groupBy === "type") {
        key = txn.type === "income" ? "Income" : "Expense";
      }

      if (!acc[key]) acc[key] = [];
      acc[key].push(txn);
      return acc;
    }, {});
  };

  const groupedData = groupTransactions(filtered);

  return (
    <div style={{ marginTop: "30px" }}>
      <h3 style={{ color: "#fff" }}>Recent Transactions</h3>

      {role === "viewer" && (
        <p style={{ color: "#94a3b8", fontSize: "13px" }}>
          👀 Viewer Mode: Read-only access
        </p>
      )}

      {role === "admin" && (
        <div style={controls}>
          {/* SEARCH */}
          <input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={inputStyle}
          />

          {/* SORT */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={inputStyle}
          >
            <option value="latest">Latest</option>
            <option value="high">High Amount</option>
            <option value="low">Low Amount</option>
          </select>

          {/* CATEGORY */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={inputStyle}
          >
            <option value="all">All Categories</option>
            <option value="Food">🍔 Food</option>
            <option value="Bills">💡 Bills</option>
            <option value="Travel">✈️ Travel</option>
            <option value="Shopping">🛍️ Shopping</option>
            <option value="Entertainment">🎬 Entertainment</option>
            <option value="Others">📦 Others</option>
          </select>

          {/* GROUPING */}
          <select
            value={groupBy}
            onChange={(e) => setGroupBy(e.target.value)}
            style={inputStyle}
          >
            <option value="none">Normal View</option>
            <option value="category">Group by Category</option>
            <option value="type">Group by Type</option>
          </select>

          {/* TYPE FILTER */}
          <button onClick={() => setFilter("all")} style={btn(filter === "all")}>
            All
          </button>
          <button
            onClick={() => setFilter("income")}
            style={btn(filter === "income")}
          >
            Income
          </button>
          <button
            onClick={() => setFilter("expense")}
            style={btn(filter === "expense")}
          >
            Expense
          </button>
        </div>
      )}

      {/* DISPLAY */}
      {Object.keys(groupedData).length === 0 ? (
        <p style={{ color: "#ccc" }}>No transactions found</p>
      ) : (
        Object.entries(groupedData).map(([group, txns]) => {
          const total = txns.reduce((sum, t) => sum + t.amount, 0);

          return (
            <div key={group}>
              <h4 style={{ color: "#38bdf8", marginTop: "20px" }}>
                {group} — Total: {formatAmount(total)}
              </h4>

              {txns.map((txn) => (
                <motion.div
                  key={txn.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  style={card}
                >
                  <div>
                    <p style={title}>{txn.title}</p>
                    <small style={date}>{formatDate(txn.date)}</small>

                    <div style={type(txn.type)}>
                      {txn.type === "income" ? "Income" : "Expense"}
                    </div>

                    <div style={categoryStyle}>
                      {txn.category || "Others"}
                    </div>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <p style={amount(txn.type)}>
                      {formatAmount(txn.amount)}
                    </p>

                    {role === "admin" && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => deleteTransaction(txn.id)}
                        style={deleteBtn}
                      >
                        Delete
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          );
        })
      )}
    </div>
  );
};

// DATE FORMAT
const formatDate = (dateStr) => {
  if (!dateStr) return "No date";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/* STYLES */

const controls = {
  display: "flex",
  gap: "10px",
  margin: "15px 0",
  flexWrap: "wrap",
};

const inputStyle = {
  padding: "8px",
  borderRadius: "6px",
  border: "none",
};

const btn = (active) => ({
  padding: "6px 12px",
  background: active ? "#3b82f6" : "#334155",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
});

const card = {
  display: "flex",
  justifyContent: "space-between",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "12px",
  background: "rgba(255,255,255,0.05)",
};

const title = { color: "#fff", fontWeight: "600", margin: 0 };
const date = { color: "#94a3b8" };

const type = (t) => ({
  fontSize: "12px",
  color: t === "income" ? "#22c55e" : "#ef4444",
});

const categoryStyle = {
  fontSize: "11px",
  color: "#94a3b8",
};

const amount = (t) => ({
  color: t === "income" ? "#22c55e" : "#ef4444",
  fontWeight: "bold",
});

const deleteBtn = {
  marginTop: "5px",
  padding: "4px 8px",
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Transactions;