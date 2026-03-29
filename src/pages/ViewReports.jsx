import React from "react";

const ViewReports = () => {

  // Dummy Data (later DB nundi fetch cheyachu)
  const students = [
    { name: "Ravi", attendance: 85, assignments: "Completed" },
    { name: "Sita", attendance: 72, assignments: "Pending" },
    { name: "Kiran", attendance: 90, assignments: "Completed" },
  ];

  const faculty = [
    { name: "Dr. Rao", subject: "Java", classesTaken: 40 },
    { name: "Ms. Priya", subject: "DBMS", classesTaken: 35 },
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Reports Dashboard</h2>

      {/* Student Report */}
      <div style={styles.section}>
        <h3 style={styles.heading}>Student Reports</h3>

        {students.map((s, index) => (
          <div key={index} style={styles.card}>
            <p><b>Name:</b> {s.name}</p>
            <p><b>Attendance:</b> {s.attendance}%</p>
            <p>
              <b>Status:</b>{" "}
              <span
                style={{
                  color: s.assignments === "Completed" ? "green" : "orange",
                  fontWeight: "bold",
                }}
              >
                {s.assignments}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* Faculty Report */}
      <div style={styles.section}>
        <h3 style={styles.heading}>Faculty Reports</h3>

        {faculty.map((f, index) => (
          <div key={index} style={styles.card}>
            <p><b>Name:</b> {f.name}</p>
            <p><b>Subject:</b> {f.subject}</p>
            <p><b>Classes Taken:</b> {f.classesTaken}</p>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div style={styles.summary}>
        <h3>Overall Summary</h3>
        <p>Total Students: {students.length}</p>
        <p>Total Faculty: {faculty.length}</p>

        <p>
          Avg Attendance:{" "}
          {(
            students.reduce((acc, s) => acc + s.attendance, 0) /
            students.length
          ).toFixed(1)}
          %
        </p>
      </div>
    </div>
  );
};

// CSS
const styles = {
  container: {
    padding: "25px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f9f9fb",
    minHeight: "100vh",
  },

  title: {
    textAlign: "center",
    color: "#6f42c1",
    marginBottom: "20px",
  },

  heading: {
    color: "#333",
    marginBottom: "10px",
  },

  section: {
    marginTop: "25px",
    padding: "15px",
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },

  card: {
    border: "1px solid #e0e0e0",
    padding: "12px",
    marginTop: "10px",
    borderRadius: "8px",
    backgroundColor: "#fafafa",
    transition: "0.3s",
    cursor: "pointer",
  },

  summary: {
    marginTop: "35px",
    padding: "18px",
    background: "linear-gradient(135deg, #6f42c1, #8e6adf)",
    color: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  },
};

export default ViewReports;