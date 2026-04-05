import Charts from "../components/Charts";
import Sidebar from "../components/Sidebar";
import NavigationButtons from "../components/NavigationButtons";
import { useFinance } from "../context/FinanceContext";

const Analytics = () => {
  // 🔥 ADD formatAmount
  const { transactions, currency, formatAmount } = useFinance();

  return (
    <div style={layout}>
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div style={main}>
        <h1 style={heading}>📊 Analytics ({currency})</h1>

        {/* 🔥 PASS formatAmount ALSO */}
        <Charts 
          transactions={transactions} 
          currency={currency} 
          formatAmount={formatAmount} 
        />

        {/* NAVIGATION */}
        <NavigationButtons />
      </div>
    </div>
  );
};

/* 🔥 LAYOUT */
const layout = {
  display: "flex",
};

/* 🔥 MAIN AREA */
const main = {
  flex: 1,
  padding: "80px 20px 20px 20px",
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0f172a, #1e293b)",
  color: "#fff",
};

/* 🔥 HEADING */
const heading = {
  marginBottom: "20px",
};

export default Analytics;