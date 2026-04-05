import { motion } from "framer-motion";

const KPICards = ({ totalIncome, totalExpense, formatAmount }) => {
  const balance = totalIncome - totalExpense;
  const savings = balance;

  return (
    <div style={wrapper}>
      <Card
        title="Total Income"
        value={totalIncome}
        color="#22c55e"
        delay={0}
        formatAmount={formatAmount}
      />

      <Card
        title="Total Expense"
        value={totalExpense}
        color="#ef4444"
        delay={0.2}
        formatAmount={formatAmount}
      />

      <Card
        title="Net Balance"
        value={balance}
        color="#3b82f6"
        delay={0.4}
        formatAmount={formatAmount}
      />

      {/* ✅ SAVINGS CARD */}
      <Card
        title="Savings"
        value={savings}
        color={savings < 0 ? "#ef4444" : "#22c55e"}
        delay={0.6}
        isSavings={true}
        formatAmount={formatAmount}
      />
    </div>
  );
};

const Card = ({ title, value, color, delay, isSavings, formatAmount }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ scale: 1.05 }}
    style={{
      ...card,
      borderLeft: `5px solid ${color}`,
    }}
  >
    <h4 style={{ margin: 0, color: "#94a3b8" }}>{title}</h4>

    <p
      style={{
        marginTop: "10px",
        fontSize: "22px",
        fontWeight: "bold",
        color: isSavings
          ? value < 0
            ? "#ef4444"
            : "#22c55e"
          : "white",
      }}
    >
      {/* 🔥 FIXED HERE */}
      {formatAmount(value)}
    </p>
  </motion.div>
);

const wrapper = {
  display: "flex",
  gap: "20px",
  marginBottom: "30px",
  flexWrap: "wrap",
};

const card = {
  flex: 1,
  minWidth: "220px",
  padding: "20px",
  borderRadius: "16px",
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(10px)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
};

export default KPICards;