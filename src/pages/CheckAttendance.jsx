import React, { useState, useEffect } from "react";

const CheckAttendance = () => {
  const [attendance] = useState(65);
  const [showNotification, setShowNotification] = useState(false);

  // Show notification when attendance is low
  useEffect(() => {
    if (attendance < 75) {
      setShowNotification(true);
    }
  }, [attendance]);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📊 Attendance</h2>

      {/* 🔔 Notification */}
      {showNotification && (
        <div style={styles.notification}>
          ⚠️ Your attendance is below 75%! Please improve.
        </div>
      )}

      <p style={styles.text}>
        Your Attendance: <b>{attendance}%</b>
      </p>

      <div style={styles.bar}>
        <div
          style={{
            ...styles.fill,
            width: `${attendance}%`,
            background: attendance < 75 ? "red" : "green",
          }}
        ></div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    background: "#f4f6f9",
    minHeight: "100vh",
    fontFamily: "Segoe UI",
  },

  title: {
    fontSize: "26px",
    marginBottom: "20px",
  },

  text: {
    fontSize: "18px",
    marginBottom: "10px",
  },

  notification: {
    background: "#fff3cd",
    color: "#856404",
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ffeeba",
    marginBottom: "15px",
    fontWeight: "bold",
  },

  bar: {
    width: "300px",
    height: "20px",
    background: "#ddd",
    borderRadius: "10px",
    overflow: "hidden",
  },

  fill: {
    height: "100%",
    transition: "width 0.5s",
  },
};

export default CheckAttendance;