import { useState } from "react";
import { useFinance } from "../context/FinanceContext";

const AddTransaction = ({ role }) => {
  const { addTransaction } = useFinance();

  // ❌ BLOCK VIEWER
  if (role !== "admin") return null;

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("General");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !amount) return;

    const newTransaction = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
      category,
      date: new Date().toISOString().split("T")[0],
    };

    addTransaction(newTransaction);

    setMessage("Transaction added!");
    setTimeout(() => setMessage(""), 2000);

    setTitle("");
    setAmount("");
    setType("income");
    setCategory("General");
  };

  return (
    <div style={container}>
      <h3 style={{ color: "#fff" }}>Add Transaction</h3>

      <form onSubmit={handleSubmit} style={form}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={inputStyle}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={inputStyle}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={inputStyle}
        >
          <option>General</option>
          <option>Food</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Salary</option>
          <option>Entertainment</option>
        </select>

        <button type="submit" style={buttonStyle}>
          Add
        </button>
      </form>

      {message && <div style={toast}>{message}</div>}
    </div>
  );
};

/* STYLES */

const container = {
  marginTop: "30px",
  padding: "20px",
  background: "#1e293b",
  borderRadius: "12px",
};

const form = {
  display: "flex",
  gap: "10px",
  marginTop: "15px",
  flexWrap: "wrap",
};

const inputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "none",
  outline: "none",
};

const buttonStyle = {
  padding: "10px 16px",
  background: "#3b82f6",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const toast = {
  position: "fixed",
  bottom: "20px",
  right: "20px",
  background: "#22c55e",
  color: "#fff",
  padding: "10px 15px",
  borderRadius: "6px",
};

export default AddTransaction;