import { useFinance } from "../context/FinanceContext";
import Confetti from "react-confetti";
import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import NavigationButtons from "./NavigationButtons";
import jsPDF from "jspdf";
import * as XLSX from "xlsx";

const Insights = () => {
  const { transactions, currency, formatAmount } = useFinance();

  const [showConfetti, setShowConfetti] = useState(false);

  const [customMonth, setCustomMonth] = useState("");
  const [customIncome, setCustomIncome] = useState("");
  const [customExpense, setCustomExpense] = useState("");
  const [comparisonResult, setComparisonResult] = useState(null);

  const rates = { INR: 1, USD: 0.012, EUR: 0.011 };
  const convert = (val) => Number(val) * rates[currency];

  // =========================
  // 💰 BASIC CALCULATIONS
  // =========================
  const incomeRaw = transactions.filter(t => t.type === "income")
    .reduce((a, b) => a + Number(b.amount), 0);

  const expenseRaw = transactions.filter(t => t.type === "expense")
    .reduce((a, b) => a + Number(b.amount), 0);

  const income = convert(incomeRaw);
  const expense = convert(expenseRaw);
  const savings = income - expense;

  // =========================
  // 📊 CATEGORY
  // =========================
  const categoryTotals = {};
  transactions.filter(t => t.type === "expense").forEach(t => {
    const cat = t.category || "Others";
    categoryTotals[cat] = (categoryTotals[cat] || 0) + Number(t.amount);
  });

  let topCategory = "None", topAmount = 0;
  let lowCategory = "None", lowAmount = Infinity;

  Object.entries(categoryTotals).forEach(([cat, amt]) => {
    if (amt > topAmount) { topAmount = amt; topCategory = cat; }
    if (amt < lowAmount) { lowAmount = amt; lowCategory = cat; }
  });

  if (lowAmount === Infinity) lowAmount = 0;

  const totalExpenseAmount = Object.values(categoryTotals).reduce((a, b) => a + b, 0);

  const topCategoryPercent = totalExpenseAmount > 0
    ? ((topAmount / totalExpenseAmount) * 100).toFixed(1)
    : 0;

  let dominance = "Balanced";
  if (topCategoryPercent > 50) dominance = "Highly Dominant ⚠️";
  else if (topCategoryPercent > 30) dominance = "Moderate";

  // =========================
  // 📅 MONTHLY
  // =========================
  const monthlyData = {};
  transactions.forEach(t => {
    if (!t.date) return;
    const date = new Date(t.date);
    const month = date.toLocaleString("default", { month: "short", year: "numeric" });

    if (!monthlyData[month]) {
      monthlyData[month] = { income: 0, expense: 0 };
    }

    if (t.type === "income") monthlyData[month].income += Number(t.amount);
    else monthlyData[month].expense += Number(t.amount);
  });

  let bestMonth = "";
  let bestSavings = -Infinity;

  Object.entries(monthlyData).forEach(([m, data]) => {
    const save = data.income - data.expense;
    if (save > bestSavings) {
      bestSavings = save;
      bestMonth = m;
    }
  });

  // =========================
  // 🔥 MANUAL COMPARISON
  // =========================
  const handleCompare = () => {
    if (!customMonth || !customIncome || !customExpense) return;

    const customSavings = customIncome - customExpense;

    setComparisonResult({
      incomeDiff: convert(customIncome - incomeRaw),
      expenseDiff: convert(customExpense - expenseRaw),
      savingsDiff: convert(customSavings - (incomeRaw - expenseRaw)),
      customSavings: convert(customSavings)
    });
  };

  // =========================
  // 📦 PREPARE EXPORT DATA
  // =========================
  const prepareExportData = () => {
    return [
      { Metric: "Income", Value: incomeRaw },
      { Metric: "Expense", Value: expenseRaw },
      { Metric: "Savings", Value: incomeRaw - expenseRaw },
      { Metric: "Top Category", Value: topCategory },
      { Metric: "Top Amount", Value: topAmount },
      { Metric: "Lowest Category", Value: lowCategory },
      { Metric: "Lowest Amount", Value: lowAmount },
      { Metric: "Dominance", Value: dominance },
      { Metric: "Best Month", Value: bestMonth },
      { Metric: "Best Savings", Value: bestSavings },
      ...(comparisonResult ? [
        { Metric: "Income Diff", Value: comparisonResult.incomeDiff },
        { Metric: "Expense Diff", Value: comparisonResult.expenseDiff },
        { Metric: "Savings Diff", Value: comparisonResult.savingsDiff }
      ] : [])
    ];
  };

  // =========================
  // 📥 EXPORT FUNCTIONS
  // =========================

  const exportCSV = () => {
    const ws = XLSX.utils.json_to_sheet(prepareExportData());
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Insights");
    XLSX.writeFile(wb, "Insights.csv");
  };

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(prepareExportData());
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Insights");
    XLSX.writeFile(wb, "Insights.xlsx");
  };

  const exportJSON = () => {
    const data = JSON.stringify(prepareExportData(), null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Insights.json";
    link.click();
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    let y = 20;

    doc.text("Insights Report", 20, y);
    y += 10;

    prepareExportData().forEach(item => {
      doc.text(`${item.Metric}: ${item.Value}`, 20, y);
      y += 10;
    });

    doc.save("Insights.pdf");
  };

  // =========================
  // 🎉 CONFETTI
  // =========================
  useEffect(() => {
    if (incomeRaw > 0 && (incomeRaw - expenseRaw) / incomeRaw > 0.6) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2500);
    }
  }, [incomeRaw, expenseRaw]);

  const pieData = [
    { name: "Spent", value: expense },
    { name: "Saved", value: savings }
  ];

  return (
    <div style={wrapper}>
      {showConfetti && <Confetti />}

      <div style={card}>
        <h1 style={heading}>Insights</h1>

        {/* 🔥 EXPORT BUTTONS */}
        <div style={exportRow}>
          <button onClick={exportCSV} style={btn}>CSV</button>
          <button onClick={exportExcel} style={btn}>Excel</button>
          <button onClick={exportJSON} style={btn}>JSON</button>
          <button onClick={exportToPDF} style={btn}>PDF</button>
        </div>

        {/* STATS */}
        <div style={grid}>
          <Stat label="Income" value={incomeRaw} color="#22c55e" />
          <Stat label="Expense" value={expenseRaw} color="#ef4444" />
          <Stat label="Savings" value={incomeRaw - expenseRaw} color="#3b82f6" />
        </div>

        {/* CATEGORY */}
        <div style={cardBox}>
          <h3>📊 Category Insights</h3>
          <p>🔥 Highest: {topCategory} {formatAmount(topAmount)}</p>
          <p>📉 Lowest: {lowCategory} {formatAmount(lowAmount)}</p>
          <p>📊 Dominance: {dominance}</p>
        </div>

        {/* PIE */}
        <PieChart width={260} height={260}>
          <Pie data={pieData} dataKey="value" outerRadius={100}>
            {pieData.map((_, i) => (
              <Cell key={i} fill={["#ef4444", "#22c55e"][i]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => formatAmount(value)} />
        </PieChart>

        {/* MONTHLY */}
        <div style={cardBox}>
          <h3>📅 Monthly Comparison</h3>

          <input placeholder="Month" value={customMonth} onChange={e => setCustomMonth(e.target.value)} style={input}/>
          <input type="number" placeholder="Income" onChange={e => setCustomIncome(Number(e.target.value))} style={input}/>
          <input type="number" placeholder="Expense" onChange={e => setCustomExpense(Number(e.target.value))} style={input}/>

          <button onClick={handleCompare} style={btnCompare}>Compare</button>

          {comparisonResult && (
            <>
              <p>Income Diff: {formatAmount(comparisonResult.incomeDiff)}</p>
              <p>Expense Diff: {formatAmount(comparisonResult.expenseDiff)}</p>
              <p>Savings Diff: {formatAmount(comparisonResult.savingsDiff)}</p>
            </>
          )}

          <p>🏆 Best Month: {bestMonth} {formatAmount(bestSavings)}</p>
        </div>

        <NavigationButtons />
      </div>
    </div>
  );
};

const Stat = ({ label, value, color }) => {
  const { formatAmount } = useFinance();
  return (
    <div style={{ background: "#1e293b", padding: 20, borderRadius: 15 }}>
      <p>{label}</p>
      <h2 style={{ color }}>{formatAmount(value)}</h2>
    </div>
  );
};

/* styles */
const input = { padding: 10, marginTop: 8, borderRadius: 8, width: "100%" };
const btnCompare = { marginTop: 10, padding: 10, background: "#f59e0b", border: "none", borderRadius: 8 };
const wrapper = { padding: "30px 20px", marginTop: "40px" };
const card = { background: "#0f172a", padding: 30, borderRadius: 20 };
const heading = { fontSize: 34, color: "#e2e8f0" };
const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 20 };
const cardBox = { marginTop: 20, padding: 20, borderRadius: 15, background: "rgba(255,255,255,0.05)" };
const exportRow = { display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" };
const btn = { padding: "8px 14px", borderRadius: 8, border: "none", background: "#3b82f6", color: "#fff" };

export default Insights;