import React, { useState } from "react";

const ViewStudents = () => {
  const [students, setStudents] = useState(["Ram", "Sita", "Ravi"]);
  const [newStudent, setNewStudent] = useState("");
  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleAdd = () => {
    if (!newStudent) return;
    setStudents([...students, newStudent]);
    setNewStudent("");
  };

  const handleDelete = (name) => {
    setStudents(students.filter((s) => s !== name));
    if (selectedStudent === name) setSelectedStudent(null);
  };

  const filteredStudents = students.filter((s) =>
    s.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🎓 Students Management</h2>

      {/* ADD + SEARCH */}
      <div style={styles.box}>
        <input
          value={newStudent}
          onChange={(e) => setNewStudent(e.target.value)}
          placeholder="Add student..."
          style={styles.input}
        />
        <button onClick={handleAdd} style={styles.button}>Add</button>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search student..."
        style={styles.search}
      />

      {/* STUDENT LIST */}
      {filteredStudents.map((s, i) => (
        <div key={i} style={styles.card}>
          <span onClick={() => setSelectedStudent(s)} style={styles.name}>
            {s}
          </span>

          <button onClick={() => handleDelete(s)} style={styles.deleteBtn}>
            Delete
          </button>
        </div>
      ))}

      {/* PROFILE VIEW */}
      {selectedStudent && (
        <div style={styles.profile}>
          <h3>👤 Profile</h3>
          <p><strong>Name:</strong> {selectedStudent}</p>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ecfeff, #cffafe)",
    fontFamily: "Segoe UI, sans-serif"
  },

  heading: {
    marginBottom: "20px",
    color: "#0f766e",
    fontWeight: "700"
  },

  box: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px"
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },

  button: {
    padding: "10px 15px",
    background: "#4f40f9",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  search: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },

  card: {
    background: "#fff",
    padding: "12px 15px",
    marginTop: "10px",
    borderRadius: "8px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  name: {
    cursor: "pointer",
    fontWeight: "500"
  },

  deleteBtn: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer"
  },

  profile: {
    marginTop: "20px",
    padding: "15px",
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
  }
};

export default ViewStudents;