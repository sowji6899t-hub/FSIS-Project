import React, { useState } from "react";

const AssignDepartments = () => {
  const [facultyList, setFacultyList] = useState([]);
  const [search, setSearch] = useState("");

  const [faculty, setFaculty] = useState({
    name: "",
    email: "",
    department: "",
  });

  const handleChange = (e) => {
    setFaculty({ ...faculty, [e.target.name]: e.target.value });
  };

  const handleAssign = () => {
    if (!faculty.name || !faculty.email || !faculty.department) {
      alert("Please fill all fields");
      return;
    }

    setFacultyList([...facultyList, faculty]);

    setFaculty({
      name: "",
      email: "",
      department: "",
    });
  };

  const handleDelete = (index) => {
    setFacultyList(facultyList.filter((_, i) => i !== index));
  };

  const filtered = facultyList.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🏢 Assign Departments</h2>

      {/* STATS */}
      <div style={styles.stats}>
        Total Assigned: {facultyList.length}
      </div>

      {/* SEARCH */}
      <input
        placeholder="🔍 Search faculty..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* FORM */}
      <div style={styles.form}>
        <input
          name="name"
          placeholder="Faculty Name"
          value={faculty.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="email"
          placeholder="Email"
          value={faculty.email}
          onChange={handleChange}
          style={styles.input}
        />

        <select
          name="department"
          value={faculty.department}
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

        <button onClick={handleAssign} style={styles.button}>
          Assign Department
        </button>
      </div>

      {/* LIST */}
      <div style={styles.list}>
        {filtered.length === 0 ? (
          <p style={styles.empty}>No assignments yet</p>
        ) : (
          filtered.map((f, index) => (
            <div key={index} style={styles.card}>
              <div>
                <p><b>{f.name}</b></p>
                <p>{f.email}</p>

                <span style={{
                  ...styles.badge,
                  background: getDeptColor(f.department)
                }}>
                  {f.department}
                </span>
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

// CSS
const styles = {
  container: {
    padding: "35px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f3ff, #ede9fe)",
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
    width: "60%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxWidth: "600px",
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
    background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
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
    background: "#fff",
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

export default AssignDepartments;