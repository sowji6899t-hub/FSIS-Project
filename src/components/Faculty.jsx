import React from "react";
import { Link } from "react-router-dom";

function Faculty() {
  return (
    <div className="faculty-container">
      <h2>Faculty Dashboard</h2>
      <p>Welcome Faculty Member</p>

      <div className="faculty-cards">

        <Link to="/assignment" className="faculty-card">
          <h3>Manage Assignments</h3>
          <p>Create and Update Student Assignments</p>
        </Link>

        <Link to="/attendance" className="faculty-card">
          <h3>Mark Attendance</h3>
          <p>Track Daily Student Attendance</p>
        </Link>

        <Link to="/announcement" className="faculty-card">
          <h3>Post Announcement</h3>
          <p>Send Important Updates to Students</p>
        </Link>

        <Link to="/chat" className="faculty-card">
          <h3>Student Interaction</h3>
          <p>Communicate with Students</p>
        </Link>

        <Link to="/reports" className="faculty-card">
          <h3>View Reports</h3>
          <p>Check Academic Performance</p>
        </Link>

      </div>
    </div>
  );
}

export default Faculty;