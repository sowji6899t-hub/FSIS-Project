import React, { useState } from "react";

function Attendance() {

  const initialStudents = [
    { id: 1, name: "Student 1", status: "Present" },
    { id: 2, name: "Student 2", status: "Present" },
    { id: 3, name: "Student 3", status: "Present" },
    { id: 4, name: "Student 4", status: "Present" }
  ];

  const [students, setStudents] = useState(initialStudents);

  const handleStatusChange = (id) => {
    const updatedStudents = students.map((student) =>
      student.id === id
        ? {
            ...student,
            status: student.status === "Present" ? "Absent" : "Present"
          }
        : student
    );
    setStudents(updatedStudents);
  };

  const presentCount = students.filter(
    (student) => student.status === "Present"
  ).length;

  const absentCount = students.length - presentCount;

  return (
    <div className="attendance-container">
      <h2>Attendance Module</h2>

      <div className="attendance-summary">
        <p>Total Students: {students.length}</p>
        <p>Present: {presentCount}</p>
        <p>Absent: {absentCount}</p>
      </div>

      <div className="attendance-list">
        {students.map((student) => (
          <div key={student.id} className="attendance-card">
            <span>{student.name}</span>
            <button
              className={
                student.status === "Present"
                  ? "present-btn"
                  : "absent-btn"
              }
              onClick={() => handleStatusChange(student.id)}
            >
              {student.status}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Attendance;