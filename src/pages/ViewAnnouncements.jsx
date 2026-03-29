import React, { useState } from "react";

const ViewAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([
    "Exam on Monday",
    "Assignment submission last date Friday",
  ]);

  const [newAnnouncement, setNewAnnouncement] = useState("");
  const [notification, setNotification] = useState(false);

  // ADD ANNOUNCEMENT
  const handleAdd = () => {
    if (!newAnnouncement) {
      alert("Enter announcement");
      return;
    }

    setAnnouncements([...announcements, newAnnouncement]);

    // 🔔 Notification trigger
    setNotification(true);
    setTimeout(() => setNotification(false), 3000);

    setNewAnnouncement("");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>
        📢 Announcements{" "}
        {notification && <span style={styles.badge}>New 🔔</span>}
      </h2>

      {/* INPUT */}
      <div style={styles.inputBox}>
        <input
          type="text"
          placeholder="Write announcement..."
          value={newAnnouncement}
          onChange={(e) => setNewAnnouncement(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleAdd} style={styles.button}>
          Add
        </button>
      </div>

      {/* LIST */}
      {announcements.map((a, i) => (
        <div key={i} style={styles.card}>
          {a}
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    background: "#f4f6f9",
    minHeight: "100vh",
    fontFamily: "Segoe UI, sans-serif",
  },

  title: {
    fontSize: "26px",
    marginBottom: "20px",
  },

  badge: {
    marginLeft: "10px",
    background: "red",
    color: "white",
    padding: "3px 8px",
    borderRadius: "10px",
    fontSize: "12px",
  },

  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  button: {
    padding: "10px 15px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  card: {
    padding: "15px",
    marginTop: "12px",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 3px 8px rgba(0,0,0,0.08)",
  },
};

export default ViewAnnouncements;