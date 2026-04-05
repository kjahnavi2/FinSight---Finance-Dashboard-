import { useState, useEffect } from "react";
import { useFinance } from "../context/FinanceContext";
import NavigationButtons from "../components/NavigationButtons";

const Settings = () => {
  const { transactions, currency, setCurrency } = useFinance();

  const [username, setUsername] = useState(
    localStorage.getItem("username") || "User"
  );

  // 🔥 REMOVE duplicate currency state issue
  const [localCurrency, setLocalCurrency] = useState(currency);

  useEffect(() => {
    localStorage.setItem("username", username);
  }, [username]);

  // ✅ Sync local → global
  useEffect(() => {
    setCurrency(localCurrency);
    localStorage.setItem("currency", localCurrency);
  }, [localCurrency, setCurrency]);

  const handleExport = () => {
    const dataStr = JSON.stringify(transactions, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.json";
    a.click();
  };

  const handleReset = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div style={page}>
      <h1 style={{ marginBottom: "20px" }}>⚙️ Currency and Settings</h1>

      {/* USERNAME */}
      <div style={card}>
        <h3>👤 Username</h3>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={input}
        />
      </div>

      {/* CURRENCY */}
      <div style={card}>
        <h3>💱 Currency</h3>
        <select
          value={localCurrency}
          onChange={(e) => setLocalCurrency(e.target.value)}
          style={input}
        >
          <option value="INR">₹ INR</option>
          <option value="USD">$ USD</option>
          <option value="EUR">€ EUR</option>
        </select>
      </div>

      {/* EXPORT */}
      <div style={card}>
        <h3>📤 Export Data</h3>
        <button onClick={handleExport} style={btn}>
          Download Transactions
        </button>
      </div>

      {/* RESET */}
      <div style={card}>
        <h3>🗑️ Reset App</h3>
        <button onClick={handleReset} style={dangerBtn}>
          Restart app
        </button>
      </div>

      <NavigationButtons />
    </div>
  );
};

/* styles */
const page = {
  padding: "80px 20px",
  minHeight: "100vh",
};

const card = {
  marginBottom: "20px",
  padding: "20px",
  borderRadius: "12px",
  background: "var(--card-bg)",
};

const input = {
  marginTop: "10px",
  padding: "8px",
  borderRadius: "6px",
  width: "100%",
  marginBottom: "10px",
};

const btn = {
  padding: "10px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
};

const dangerBtn = {
  padding: "10px",
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Settings;