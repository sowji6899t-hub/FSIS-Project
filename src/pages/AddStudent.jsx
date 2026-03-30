import React, { useState, useEffect } from "react";
import api from "../utils/api";

const AddStudent = () => {
  const [studentList, setStudentList] = useState([]);
  const [search, setSearch] = useState("");

  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    year: "",
    gender: "",
    department: "",
    address: "",
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await api.get('/admin/users?role=student');
      setStudentList(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddStudent = async () => {
    if (!student.name || !student.email || !student.department) {
      alert("Please fill name, email and department");
      return;
    }

    try {
      await api.post('/auth/register', {
        name: student.name,
        email: student.email,
        password: "password123", // default password for testing
        role: "student",
        department: student.department
      });
      alert("Student Added! Default password is 'password123'");
      fetchStudents();
      setStudent({ name: "", email: "", phone: "", course: "", year: "", gender: "", department: "", address: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Error adding student");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/users/${id}`);
      fetchStudents();
    } catch (err) {
      alert("Error deleting student");
    }
  };

  const filteredStudents = studentList.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>

      <h2 style={styles.heading}>👨‍🎓 Student Management</h2>

      {/* STATS */}
      <div style={styles.stats}>
        Total Students: {studentList.length}
      </div>

      {/* SEARCH */}
      <input
        placeholder="🔍 Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* FORM */}
      <div style={styles.formBox}>

        <label>Name</label>
        <input name="name" value={student.name} onChange={handleChange} style={styles.input} />

        <label>Email</label>
        <input name="email" value={student.email} onChange={handleChange} style={styles.input} />

        <label>Phone</label>
        <input name="phone" value={student.phone} onChange={handleChange} style={styles.input} />

        <label>Course</label>
        <input name="course" value={student.course} onChange={handleChange} style={styles.input} />

        <label>Year</label>
        <input name="year" value={student.year} onChange={handleChange} style={styles.input} />

        <label>Gender</label>
        <select name="gender" value={student.gender} onChange={handleChange} style={styles.input}>
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <label>Department</label>
        <input name="department" value={student.department} onChange={handleChange} style={styles.input} />

        <label>Address</label>
        <textarea name="address" value={student.address} onChange={handleChange} style={styles.input} />

        <button onClick={handleAddStudent} style={styles.button}>
          Add Student
        </button>
      </div>

      <div style={styles.list}>
        {filteredStudents.length === 0 ? (
          <p style={styles.empty}>No students found</p>
        ) : (
          filteredStudents.map((s, index) => (
            <div key={index} style={styles.card}>
              <div>
                <p><b>{s.name}</b></p>
                <p>{s.email}</p>
                <p>{s.department}</p>
              </div>

              <div style={styles.actions}>
                <button onClick={() => handleDelete(s._id)} style={styles.delete}>🗑</button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

const styles = {
  container: {
    padding: "35px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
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

  formBox: {
    background: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(10px)",
    padding: "20px",
    borderRadius: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)"
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  button: {
    padding: "12px",
    background: "linear-gradient(135deg, #16a34a, #15803d)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },

  list: {
    marginTop: "10px"
  },

  card: {
    background: "#fff",
    padding: "15px",
    marginTop: "12px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
  },

  actions: {
    display: "flex",
    gap: "10px"
  },

  edit: {
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer"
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

export default AddStudent;