import React, { useState } from "react";

const ManageSubjects = () => {
  const [subjectList, setSubjectList] = useState([]);
  const [search, setSearch] = useState("");

  const [subject, setSubject] = useState({
    subjectName: "",
    department: "",
    faculty: "",
  });

  const handleChange = (e) => {
    setSubject({ ...subject, [e.target.name]: e.target.value });
  };

  const handleAddSubject = () => {
    if (!subject.subjectName || !subject.department || !subject.faculty) {
      alert("Please fill all fields");
      return;
    }

    setSubjectList([...subjectList, subject]);

    setSubject({
      subjectName: "",
      department: "",
      faculty: "",
    });
  };

  const handleDelete = (index) => {
    setSubjectList(subjectList.filter((_, i) => i !== index));
  };

  const filtered = subjectList.filter((s) =>
    s.subjectName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📚 Manage Subjects</h2>

      {/* STATS */}
      <div style={styles.stats}>
        Total Subjects: {subjectList.length}
      </div>

      {/* SEARCH */}
      <input
        placeholder="🔍 Search subject..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* FORM */}
      <div style={styles.form}>
        <input
          name="subjectName"
          placeholder="Subject Name"
          value={subject.subjectName}
          onChange={handleChange}
          style={styles.input}
        />

        <select
          name="department"
          value={subject.department}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">Select Department</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="MBA">MBA</option>
          <option value="MCA">MCA</option>
        </select>

        <input
          name="faculty"
          placeholder="Assign Faculty"
          value={subject.faculty}
          onChange={handleChange}
          style={styles.input}
        />

        <button onClick={handleAddSubject} style={styles.button}>
          Add Subject
        </button>
      </div>

      {/* LIST */}
      <div style={styles.list}>
        {filtered.length === 0 ? (
          <p style={styles.empty}>No subjects added</p>
        ) : (
          filtered.map((s, index) => (
            <div key={index} style={styles.card}>
              <div>
                <p><b>{s.subjectName}</b></p>

                <span style={{
                  ...styles.badge,
                  background: getDeptColor(s.department)
                }}>
                  {s.department}
                </span>

                <p style={styles.faculty}>👨‍🏫 {s.faculty}</p>
              </div>

              <button
                onClick={() => handleDelete(index)}
                style={styles.delete}
              >
                🗑
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// 🎨 Department Colors
const getDeptColor = (dept) => {
  switch (dept) {
    case "CSE": return "#dbeafe";
    case "ECE": return "#fde68a";
    case "EEE": return "#fecaca";
    case "MBA": return "#d1fae5";
    case "MCA": return "#e9d5ff";
    default: return "#eee";
  }
};

const styles = {
  container: {
    padding: "35px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #dcfce7, #f0fdf4)",
    fontFamily: "Segoe UI"
  },

  heading: {
    marginBottom: "10px",
    fontWeight: "700"
  },

  stats: {
    marginBottom: "10px",
    fontWeight: "600"
  },

  search: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxWidth: "400px",
    background: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(10px)",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)"
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  button: {
    padding: "12px",
    background: " #6c60f8",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },

  list: {
    marginTop: "20px"
  },

  card: {
    background: "#63ece1",
    padding: "15px",
    marginTop: "12px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
  },

  badge: {
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "600",
    display: "inline-block",
    marginTop: "5px"
  },

  faculty: {
    marginTop: "5px",
    fontSize: "13px",
    color: "#555"
  },

  delete: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  empty: {
    color: "gray"
  }
};

export default ManageSubjects;