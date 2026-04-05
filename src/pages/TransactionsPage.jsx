import { useState } from "react";
import Transactions from "../components/Transactions";
import AddTransaction from "../components/AddTransaction";
import Sidebar from "../components/Sidebar";
import NavigationButtons from "../components/NavigationButtons";
import { useFinance } from "../context/FinanceContext";

const TransactionsPage = () => {
  const { transactions } = useFinance();

  const [role, setRole] = useState(null);
  const [step, setStep] = useState("select"); // select | login | done

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // 🔥 EXPORT FUNCTION (UNCHANGED)
  const handleExport = () => {
    const csv = [
      ["Title", "Amount", "Type", "Date"],
      ...transactions.map((t) => [
        t.title,
        t.amount,
        t.type,
        t.date,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };

  // 🔥 ADMIN LOGIN
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (!username || !password) return;

    setRole("admin");
    setStep("done");
  };

  // 🔥 VIEWER ACCESS
  const handleViewer = () => {
    setRole("viewer");
    setStep("done");
  };

  // ===========================
  // 🟡 STEP 1: ROLE SELECTION
  // ===========================
  if (step === "select") {
    return (
      <div style={center}>
        <h2 style={{ color: "#fff" }}>
          Select Your Role to check Transactions
        </h2>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <button style={adminBtn} onClick={() => setStep("login")}>
            🔥 Admin
          </button>

          <button style={viewerBtn} onClick={handleViewer}>
            👀 Viewer
          </button>
        </div>
      </div>
    );
  }

  // ===========================
  // 🔐 STEP 2: ADMIN LOGIN
  // ===========================
  if (step === "login") {
    return (
      <div style={center}>
        <h2 style={{ color: "#fff" }}>Admin Login</h2>

        <form onSubmit={handleAdminLogin} style={{ marginTop: "20px" }}>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={input}
          />

          <button type="submit" style={loginBtn}>
            Enter Dashboard
          </button>
        </form>
      </div>
    );
  }

  // ===========================
  // ✅ STEP 3: MAIN PAGE
  // ===========================
  return (
    <div style={layout}>
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div style={main}>
        <h1 style={heading}>💰 Transactions</h1>

        {/* EXPORT */}
        <button onClick={handleExport} style={exportBtn}>
          ⬇ Export CSV
        </button>

        {/* 🔥 ONLY ADMIN */}
        <AddTransaction role={role} />

        {/* 🔥 BOTH */}
        <Transactions transactions={transactions} role={role} />

        <NavigationButtons />
      </div>
    </div>
  );
};

/* STYLES */

const center = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #0f172a, #1e293b)",
};

const adminBtn = {
  padding: "12px 25px",
  background: "#3b82f6",
  color: "#fff",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
};

const viewerBtn = {
  ...adminBtn,
  background: "#64748b",
};

const input = {
  display: "block",
  marginBottom: "10px",
  padding: "10px",
  borderRadius: "6px",
  border: "none",
};

const loginBtn = {
  padding: "10px 20px",
  background: "#22c55e",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const layout = {
  display: "flex",
};

const main = {
  flex: 1,
  padding: "80px 20px 20px 20px",
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0f172a, #1e293b)",
  color: "#fff",
};

const heading = {
  marginBottom: "20px",
};

const exportBtn = {
  marginBottom: "15px",
  padding: "8px 14px",
  background: "#22c55e",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default TransactionsPage;