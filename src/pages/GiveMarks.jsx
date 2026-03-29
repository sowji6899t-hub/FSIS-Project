import React, { useState } from "react";

const GiveMarks = () => {
  const students = ["Ram", "Sita"];

  const [subjects, setSubjects] = useState(["Math"]);
  const [newSubject, setNewSubject] = useState("");
  const [marks, setMarks] = useState({});
  const [results, setResults] = useState([]);

  // Add subject
  const handleAddSubject = () => {
    if (!newSubject) return;
    setSubjects([...subjects, newSubject]);
    setNewSubject("");
  };

  // Save results
  const handleSave = () => {
    let res = students.map((student) => {
      let total = 0;

      subjects.forEach((sub) => {
        const mark = Number(marks[student]?.[sub] || 0);
        total += mark;
      });

      const percentage = (total / (subjects.length * 100)) * 100;

      return {
        name: student,
        total,
        percentage: percentage.toFixed(2),
      };
    });

    // Rank calculation
    res.sort((a, b) => b.total - a.total);
    res = res.map((r, i) => ({ ...r, rank: i + 1 }));

    setResults(res);
  };

  const getGrade = (per) => {
    if (per >= 90) return "A";
    if (per >= 75) return "B";
    if (per >= 50) return "C";
    return "Fail";
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🏆 Report Card System</h2>

      {/* ADD SUBJECT */}
      <div style={styles.box}>
        <input
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
          placeholder="Add Subject"
          style={styles.input}
        />
        <button onClick={handleAddSubject} style={styles.button}>
          Add
        </button>
      </div>

      {/* MARKS ENTRY */}
      {students.map((student, i) => (
        <div key={i} style={styles.studentBox}>
          <h4>{student}</h4>

          {subjects.map((sub, j) => (
            <input
              key={j}
              type="number"
              placeholder={sub}
              style={styles.input}
              onChange={(e) => {
                setMarks({
                  ...marks,
                  [student]: {
                    ...marks[student],
                    [sub]: e.target.value,
                  },
                });
              }}
            />
          ))}
        </div>
      ))}

      <button onClick={handleSave} style={styles.saveBtn}>
        Generate Report
      </button>

      {/* RESULTS */}
      {results.length > 0 && (
        <div style={styles.resultBox}>
          <h3>📄 Report Card</h3>

          {results.map((r, i) => (
            <div key={i} style={styles.card}>
              <span>{r.name}</span>
              <span>Total: {r.total}</span>
              <span>%: {r.percentage}</span>
              <span>Grade: {getGrade(r.percentage)}</span>
              <span>Rank: #{r.rank}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eef2ff, #e0e7ff)",
    fontFamily: "Segoe UI, sans-serif",
  },

  heading: {
    marginBottom: "20px",
    fontWeight: "700",
    color: "#3730a3",
  },

  box: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  },

  studentBox: {
    background: "#fff",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "10px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
  },

  input: {
    padding: "8px",
    margin: "5px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  button: {
    padding: "10px",
    background: "#22c55e",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
  },

  saveBtn: {
    padding: "10px 20px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  resultBox: {
    marginTop: "20px",
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
  },

  card: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    borderBottom: "1px solid #eee",
  },
};

export default GiveMarks;