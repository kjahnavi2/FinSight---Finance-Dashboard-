import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const Charts = ({ transactions, currency, formatAmount }) => {
  // =========================
  // 💱 CONVERSION
  // =========================
  const rates = {
    INR: 1,
    USD: 0.012,
    EUR: 0.011,
  };

  const convert = (value) => Number(value) * rates[currency];

  // =========================
  // 📊 DATA PREP
  // =========================
  const incomeRaw = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const expenseRaw = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  // 🔥 CONVERTED VALUES
  const income = convert(incomeRaw);
  const expense = convert(expenseRaw);

  const barData = [
    { name: "Income", amount: income },
    { name: "Expense", amount: expense },
  ];

  const pieData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  return (
    <div style={{ marginTop: "30px" }}>
      <h3 style={{ color: "#fff" }}>Analytics</h3>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >
        {/* BAR CHART */}
        <div
          style={{
            flex: 1,
            minWidth: "300px",
            height: "300px",
            background: "#1e293b",
            borderRadius: "12px",
            padding: "15px",
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              {/* 🔥 FIXED TOOLTIP */}
              <Tooltip formatter={(value) => formatAmount(value)} />
              <Bar dataKey="amount" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div
          style={{
            flex: 1,
            minWidth: "300px",
            height: "300px",
            background: "#1e293b",
            borderRadius: "12px",
            padding: "15px",
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={100}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              {/* 🔥 FIXED TOOLTIP */}
              <Tooltip formatter={(value) => formatAmount(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Charts;