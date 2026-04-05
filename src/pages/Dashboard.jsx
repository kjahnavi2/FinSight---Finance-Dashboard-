import KPICards from "../components/KPICards";
import { useFinance } from "../context/FinanceContext";
import NavigationButtons from "../components/NavigationButtons";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

const Dashboard = () => {
  // 🔥 ADD formatAmount
  const { totalIncome, totalExpense, transactions, currency, formatAmount } = useFinance();

  const balance = totalIncome - totalExpense;

  // 🔥 conversion helper for charts
  const convert = (value) => {
    const rates = { INR: 1, USD: 0.012, EUR: 0.011 };
    return value * rates[currency];
  };

  const groupedByDate = {};

  transactions.forEach((t) => {
    const date = new Date(t.date).toLocaleDateString();

    if (!groupedByDate[date]) {
      groupedByDate[date] = { date, income: 0, expense: 0 };
    }

    if (t.type === "income") {
      groupedByDate[date].income += Number(t.amount);
    } else {
      groupedByDate[date].expense += Number(t.amount);
    }
  });

  let runningBalance = 0;

  const timeData = Object.values(groupedByDate).map((d) => {
    runningBalance += d.income - d.expense;

    return {
      date: d.date,
      income: convert(d.income),
      expense: convert(d.expense),
      balance: convert(runningBalance),
    };
  });

  const expenseCategory = {};
  const incomeCategory = {};

  transactions.forEach((t) => {
    const cat = t.category || "Other";

    if (t.type === "expense") {
      expenseCategory[cat] =
        (expenseCategory[cat] || 0) + Number(t.amount);
    } else {
      incomeCategory[cat] =
        (incomeCategory[cat] || 0) + Number(t.amount);
    }
  });

  const expenseData = Object.keys(expenseCategory).map((key) => ({
    name: key,
    value: convert(expenseCategory[key]), // 🔥 converted
  }));

  const incomeData = Object.keys(incomeCategory).map((key) => ({
    name: key,
    value: convert(incomeCategory[key]), // 🔥 converted
  }));

  const COLORS = ["#22c55e", "#ef4444", "#3b82f6", "#facc15", "#a855f7"];

  return (
    <div style={main}>
      <div style={header}>
        <h1 style={heading}>💳 FinTech Dashboard</h1>
        <p style={subtext}>
          Track your finances, analyze spending, and make smarter decisions.
        </p>
      </div>

      {/* 🔥 PASS formatAmount */}
      <KPICards
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        currency={currency}
        formatAmount={formatAmount}
      />

      <div style={statusBox}>
        {balance > 0 ? (
          <p style={{ color: "#22c55e" }}>
            🎉 You are in a positive balance. Keep saving!
          </p>
        ) : balance === 0 ? (
          <p style={{ color: "#facc15" }}>
            ⚖️ You are breaking even. Try to increase savings.
          </p>
        ) : (
          <p style={{ color: "#ef4444" }}>
            ⚠️ You are overspending. Control your expenses.
          </p>
        )}
      </div>

      <h2 style={sectionTitle}>📈 Financial Trends</h2>

      <div style={grid}>
        <div style={card}>
          <h3>Balance Trend ({currency})</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={timeData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => formatAmount(value)} />
              <Line type="monotone" dataKey="balance" stroke="#22c55e" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={card}>
          <h3>Income vs Expense ({currency})</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={timeData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => formatAmount(value)} />
              <Line dataKey="income" stroke="#3b82f6" />
              <Line dataKey="expense" stroke="#ef4444" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <h2 style={sectionTitle}>📊 Category Analysis</h2>

      <div style={grid}>
        <div style={card}>
          <h3>Expense Breakdown ({currency})</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={expenseData} dataKey="value" outerRadius={90}>
                {expenseData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatAmount(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={card}>
          <h3>Income Breakdown ({currency})</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={incomeData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => formatAmount(value)} />
              <Legend />
              <Bar dataKey="value" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <NavigationButtons />
    </div>
  );
};

/* STYLES */

const main = {
  flex: 1,
  padding: "90px 20px",
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0f172a, #1e293b)",
  color: "#fff",
};

const header = { marginBottom: "20px" };
const heading = { fontSize: "28px", marginBottom: "6px" };
const subtext = { fontSize: "14px", color: "#94a3b8" };

const statusBox = {
  marginTop: "20px",
  padding: "15px",
  borderRadius: "10px",
  background: "rgba(255,255,255,0.05)",
};

const sectionTitle = { marginTop: "30px", marginBottom: "10px" };

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "20px",
};

const card = {
  padding: "15px",
  borderRadius: "12px",
  background: "rgba(255,255,255,0.05)",
};

export default Dashboard;