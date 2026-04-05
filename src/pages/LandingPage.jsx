import { useNavigate } from "react-router-dom";
import { useState } from "react";

const LandingPage = () => {
  const navigate = useNavigate();

  const [btnPos, setBtnPos] = useState({ top: "60%", left: "55%" });
  const [btnMoved, setBtnMoved] = useState(false); // NEW

  const moveButton = () => {
    setBtnMoved(true); // switch to floating mode

    const randomTop = Math.floor(Math.random() * 80);
    const randomLeft = Math.floor(Math.random() * 80);

    setBtnPos({
      top: `${randomTop}%`,
      left: `${randomLeft}%`,
    });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>💸 Checkout My Finance Dashboard</h1>

      <p style={styles.subtext}>
        Track your money. Control your future. 🚀
      </p>

      {/* BUTTON ROW */}
      <div style={styles.buttonRow}>
        <button style={styles.startBtn} onClick={() => navigate("/login")}>
          Let's Begin
        </button>

        <button
          style={
            btnMoved
              ? {
                  ...styles.closeBtn,
                  top: btnPos.top,
                  left: btnPos.left,
                }
              : styles.closeBtnInline
          }
          onMouseEnter={moveButton}
        >
          Close 😶‍🌫️
        </button>
      </div>

      <p style={styles.note}>
        Close feels a bit shy, try to open it 😉
      </p>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #1e3c72, #2a5298)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    textAlign: "center",
    position: "relative",
  },
  heading: {
    fontSize: "2.5rem",
    marginBottom: "10px",
  },
  subtext: {
    fontSize: "1.2rem",
    marginBottom: "30px",
  },

  /* NEW: BUTTON ROW */
  buttonRow: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "20px",
  },

  startBtn: {
    padding: "12px 30px",
    fontSize: "18px",
    background: "#00ffcc",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  /* INITIAL CLOSE BUTTON (INLINE) */
  closeBtnInline: {
    padding: "10px 20px",
    fontSize: "16px",
    background: "#ff4d4d",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  /* MOVING CLOSE BUTTON */
  closeBtn: {
    position: "absolute",
    padding: "10px 20px",
    fontSize: "16px",
    background: "#ff4d4d",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
  },

  note: {
    position: "absolute",
    bottom: "20px",
    fontSize: "14px",
    opacity: 0.8,
  },
};

export default LandingPage;