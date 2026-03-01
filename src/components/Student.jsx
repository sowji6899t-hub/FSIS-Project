import React from "react";
import { Link } from "react-router-dom";

function Student() {
  return (
    <div className="student-container">
      <h2>Student Dashboard</h2>
      <p>Welcome Student</p>

      <div className="student-cards">

        <Link to="/assignment" className="student-card">
          <h3>View Assignments</h3>
          <p>Check and Complete Your Tasks</p>
        </Link>

        <Link to="/attendance" className="student-card">
          <h3>View Attendance</h3>
          <p>Check Your Attendance Status</p>
        </Link>

        <Link to="/announcement" className="student-card">
          <h3>Announcements</h3>
          <p>Latest Updates from Faculty</p>
        </Link>

        <Link to="/chat" className="student-card">
          <h3>Chat with Faculty</h3>
          <p>Ask Doubts and Interact</p>
        </Link>

        <Link to="/reports" className="student-card">
          <h3>Performance Report</h3>
          <p>View Academic Reports</p>
        </Link>

      </div>
    </div>
  );
}

export default Student;