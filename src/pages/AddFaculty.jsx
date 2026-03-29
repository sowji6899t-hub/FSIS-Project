import React, { useState } from "react";

const AddFaculty = () => {
  const [facultyList, setFacultyList] = useState([]);
  const [search, setSearch] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [faculty, setFaculty] = useState({
    name: "",
    email: "",
    subject: "",
    department: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFaculty({ ...faculty, [e.target.name]: e.target.value });
  };

  const handleAddFaculty = () => {
    if (
      !faculty.name ||
      !faculty.email ||
      !faculty.subject ||
      !faculty.department ||
      !faculty.password ||
      !faculty.confirmPassword
    ) {
      alert("Please fill all fields");
      return;
    }

    if (faculty.password !== faculty.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (editIndex !== null) {
      const updated = [...facultyList];
      updated[editIndex] = faculty;
      setFacultyList(updated);
      setEditIndex(null);
    } else {
      setFacultyList([...facultyList, faculty]);
    }

    setFaculty({
      name: "",
      email: "",
      subject: "",
      department: "",
      password: "",
      confirmPassword: "",
    });
  };

  const handleDelete = (index) => {
    setFacultyList(facultyList.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setFaculty(facultyList[index]);
    setEditIndex(index);
  };

  const filtered = facultyList.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>👨‍🏫 Faculty Management</h2>

      {/* STATS */}
      <div style={styles.stats}>
        Total Faculty: {facultyList.length}
      </div>

      {/* SEARCH */}
      <input
        placeholder="🔍 Search Faculty..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* FORM */}
      <div style={styles.formBox}>
        <input name="name" placeholder="Name" value={faculty.name} onChange={handleChange} style={styles.input}/>
        <input name="email" placeholder="Email" value={faculty.email} onChange={handleChange} style={styles.input}/>
        <input name="subject" placeholder="Subject" value={faculty.subject} onChange={handleChange} style={styles.input}/>
        <input name="department" placeholder="Department" value={faculty.department} onChange={handleChange} style={styles.input}/>

        <input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Password"
          value={faculty.password}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type={showPassword ? "text" : "password"}
          name="confirmPassword"
          placeholder="Confirm Password"
          value={faculty.confirmPassword}
          onChange={handleChange}
          style={styles.input}
        />

        <div>
          <input
            type="checkbox"
            onChange={() => setShowPassword(!showPassword)}
          /> Show Password
        </div>

        <button onClick={handleAddFaculty} style={styles.button}>
          {editIndex !== null ? "Update Faculty" : "Add Faculty"}
        </button>
      </div>

      {/* LIST */}
      <div style={styles.list}>
        {filtered.map((f, index) => (
          <div key={index} style={styles.card}>
            <div>
              <p><b>{f.name}</b></p>
              <p>{f.email}</p>
              <p>{f.subject} | {f.department}</p>
            </div>

            <div style={styles.actions}>
              <button onClick={() => handleEdit(index)}>✏️</button>
              <button onClick={() => handleDelete(index)}>🗑</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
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
    borderRadius: "8px"
  },

  formBox: {
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  button: {
    background: "#16a34a",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "8px"
  },

  list: {
    marginTop: "10px"
  },

  card: {
    background: "#fff",
    padding: "12px",
    marginTop: "10px",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "space-between"
  },

  actions: {
    display: "flex",
    gap: "10px"
  }
};

export default AddFaculty;