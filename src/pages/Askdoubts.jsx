import React, { useState } from "react";

const AskDoubts = () => {
  const [doubt, setDoubt] = useState("");
  const [doubtsList, setDoubtsList] = useState([]);

  const handleSend = () => {
    if (!doubt) {
      alert("Enter your doubt");
      return;
    }

    const newDoubt = {
      text: doubt,
      status: "Pending",
    };

    setDoubtsList([...doubtsList, newDoubt]);
    setDoubt("");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Ask Doubts</h2>

      <textarea
        placeholder="Type your doubt..."
        value={doubt}
        onChange={(e) => setDoubt(e.target.value)}
        style={styles.textarea}
      />

      <button onClick={handleSend} style={styles.button}>
        Send
      </button>

      <h3 style={styles.subtitle}>Your Doubts</h3>

      {doubtsList.length === 0 && (
        <p style={{ color: "#777" }}>No doubts yet</p>
      )}

      {doubtsList.map((d, i) => (
        <div key={i} style={styles.card}>
          <p>
            <b>Doubt:</b> {d.text}
          </p>
          <p style={styles.status}>Status: {d.status}</p>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    background: "linear-gradient(135deg, #eef2f7, #ffffff)",
    minHeight: "100vh",
    fontFamily: "Segoe UI, sans-serif",
  },

  title: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#333",
  },

  subtitle: {
    marginTop: "25px",
    fontSize: "20px",
  },

  textarea: {
    width: "350px",
    height: "120px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
    transition: "0.3s",
  },

  button: {
    marginTop: "12px",
    padding: "10px 18px",
    background: "linear-gradient(135deg, #007bff, #0056b3)",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "15px",
    cursor: "pointer",
    transition: "0.3s",
  },

  card: {
    marginTop: "15px",
    padding: "15px",
    borderRadius: "10px",
    background: "white",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "0.3s",
  },

  status: {
    fontSize: "13px",
    marginTop: "5px",
    color: "#777",
  },
};

export default AskDoubts;