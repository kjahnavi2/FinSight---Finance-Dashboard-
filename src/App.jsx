import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import "./styles/responsive.css";
import "./index.css";

import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import TransactionsPage from "./pages/TransactionsPage";
import Settings from "./pages/Settings";
import Sidebar from "./components/Sidebar";
import Insights from "./components/Insights";
import AuthPage from "./pages/AuthPage";

import { FinanceProvider } from "./context/FinanceContext";
import { AuthProvider, useAuth } from "./context/AuthContext";

// 🔐 Protected Route
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

// 🚀 App Content (NO Router here)
const AppContent = () => {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    document.body.classList.remove("light", "dark");
    document.body.classList.add(savedTheme);
  }, []);

  return (
    <Routes>

      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<AuthPage />} />

      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <div style={{ display: "flex" }}>
              <Sidebar />
              <div style={{ flex: 1 }}>
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/insights" element={<Insights />} />
                  <Route path="/transactions" element={<TransactionsPage />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="*" element={<Navigate to="/dashboard" />} />
                </Routes>
              </div>
            </div>
          </ProtectedRoute>
        }
      />

    </Routes>
  );
};

// 🌍 Root App
function App() {
  return (
    <AuthProvider>
      <FinanceProvider>
        <AppContent />
      </FinanceProvider>
    </AuthProvider>
  );
}

export default App;