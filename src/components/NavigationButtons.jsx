import { useNavigate, useLocation } from "react-router-dom";

const NavigationButtons = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ FIXED ROUTES (NO "/")
  const routes = [
    "/dashboard",
    "/analytics",
    "/insights",
    "/transactions",
    "/settings",
  ];

  const currentIndex = routes.indexOf(location.pathname);

  const handleNext = () => {
    if (currentIndex < routes.length - 1) {
      navigate(routes[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      navigate(routes[currentIndex - 1]);
    }
  };

  return (
    <div style={wrapper}>
      {/* 🔙 BACK */}
      <button
        onClick={handleBack}
        style={{
          ...btn,
          opacity: currentIndex === 0 ? 0.5 : 1,
          cursor: currentIndex === 0 ? "not-allowed" : "pointer",
        }}
        disabled={currentIndex === 0}
      >
        ⬅ Back
      </button>

      {/* ➡ NEXT */}
      <button
        onClick={handleNext}
        style={{
          ...btn,
          opacity: currentIndex === routes.length - 1 ? 0.5 : 1,
          cursor:
            currentIndex === routes.length - 1
              ? "not-allowed"
              : "pointer",
        }}
        disabled={currentIndex === routes.length - 1}
      >
        Next ➡
      </button>
    </div>
  );
};

/* STYLES */
const wrapper = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "30px",
};

const btn = {
  padding: "10px 16px",
  background: "#3b82f6",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
};

export default NavigationButtons;