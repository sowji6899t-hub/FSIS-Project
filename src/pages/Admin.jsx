import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Admin() {
  const location = useLocation();
  const navigate = useNavigate();

  const [faculty, setFaculty] = useState([]);
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");

  // ADD
  const addFaculty = () => {
    if (name === "") return;
    setFaculty([...faculty, name]);
    setName("");
  };

  const addStudent = () => {
    if (name === "") return;
    setStudents([...students, name]);
    setName("");
  };

  // REMOVE
  const removeFaculty = (index) => {
    setFaculty(faculty.filter((_, i) => i !== index));
  };

  const removeStudent = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  return (
    <div className="admin-container">
      <h2>Admin Features</h2>

      {/* 🔥 DASHBOARD CARDS */}
      {location.pathname === "/admin" && (
        <div className="cards">

          <div onClick={() => navigate("/add-faculty")} className="card">
            <h3>Add / Remove Faculty</h3>
            <p>Manage faculty members</p>
          </div>

          <div onClick={() => navigate("/add-student")} className="card">
            <h3>Add / Remove Students</h3>
            <p>Manage student records</p>
          </div>

          <div onClick={() => navigate("/assign-dept")} className="card">
            <h3>Assign Departments</h3>
            <p>Allocate departments</p>
          </div>

          <div onClick={() => navigate("/subjects")} className="card">
            <h3>Manage Subjects</h3>
            <p>Control subject list</p>
          </div>

          <div onClick={() => navigate("/reports")} className="card">
            <h3>View Reports</h3>
            <p>Access reports</p>
          </div>

          <div onClick={() => navigate("/monitor")} className="card">
            <h3>Monitor Activities</h3>
            <p>Track system</p>
          </div>

        </div>
      )}

      {/* ADD FACULTY */}
      {location.pathname === "/add-faculty" && (
        <div>
          <h3>Add Faculty</h3>
          <input
            type="text"
            placeholder="Enter Faculty Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={addFaculty}>Add</button>

          <ul>
            {faculty.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      )}

      {/* REMOVE FACULTY */}
      {location.pathname === "/remove-faculty" && (
        <div>
          <h3>Remove Faculty</h3>
          <ul>
            {faculty.map((f, i) => (
              <li key={i}>
                {f}
                <button onClick={() => removeFaculty(i)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ADD STUDENT */}
      {location.pathname === "/add-student" && (
        <div>
          <h3>Add Student</h3>
          <input
            type="text"
            placeholder="Enter Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={addStudent}>Add</button>

          <ul>
            {students.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {/* REMOVE STUDENT */}
      {location.pathname === "/remove-student" && (
        <div>
          <h3>Remove Student</h3>
          <ul>
            {students.map((s, i) => (
              <li key={i}>
                {s}
                <button onClick={() => removeStudent(i)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ASSIGN DEPT */}
      {location.pathname === "/assign-dept" && (
        <div>
          <h3>Assign Department</h3>
          <input type="text" placeholder="Faculty Name" />
          <input type="text" placeholder="Department" />
          <button>Assign</button>
        </div>
      )}

      {/* SUBJECTS */}
      {location.pathname === "/subjects" && (
        <div>
          <h3>Manage Subjects</h3>
          <input type="text" placeholder="Enter Subject" />
          <button>Add</button>
        </div>
      )}

      {/* REPORTS */}
      {location.pathname === "/reports" && (
        <div>
          <h3>Reports</h3>
          <p>Student Performance Report</p>
          <p>Faculty Activity Report</p>
        </div>
      )}

      {/* MONITOR */}
      {location.pathname === "/monitor" && (
        <div>
          <h3>Monitor Activities</h3>
          <p>Tracking system activity...</p>
        </div>
      )}

      {/* 🔥 CSS */}
      <style>{`
        .admin-container {
          padding: 20px;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 20px;
        }

        .card {
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          cursor: pointer;
          transition: 0.3s;
          text-align: center;
        }

        .card:hover {
          transform: scale(1.05);
          background: #f0f8ff;
        }

        input {
          display: block;
          margin: 10px 0;
          padding: 8px;
          width: 250px;
        }

        button {
          padding: 8px 15px;
          background: #4CAF50;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        button:hover {
          background: #45a049;
        }

        ul {
          margin-top: 10px;
        }

        li {
          margin: 5px 0;
        }
      `}</style>

    </div>
  );
}

export default Admin;