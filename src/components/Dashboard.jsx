import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>
      <p>Welcome to Faculty - Student Interaction System</p>

      <div className="dashboard-cards">

        <Link to="/admin" className="dashboard-card">
          <h3>Admin Module</h3>
          <p>Manage Faculty & Students</p>
        </Link>

        <Link to="/faculty" className="dashboard-card">
          <h3>Faculty Module</h3>
          <p>Upload Assignments & Attendance</p>
        </Link>

        <Link to="/student" className="dashboard-card">
          <h3>Student Module</h3>
          <p>View Assignments & Announcements</p>
        </Link>

        <Link to="/assignment" className="dashboard-card">
          <h3>Assignment</h3>
          <p>Manage Academic Tasks</p>
        </Link>

        <Link to="/attendance" className="dashboard-card">
          <h3>Attendance</h3>
          <p>Track Student Attendance</p>
        </Link>

        <Link to="/chat" className="dashboard-card">
          <h3>Chat / Interaction</h3>
          <p>Faculty - Student Communication</p>
        </Link>

        <Link to="/announcement" className="dashboard-card">
          <h3>Announcement</h3>
          <p>Latest Notices & Updates</p>
        </Link>

        <Link to="/reports" className="dashboard-card">
          <h3>Reports</h3>
          <p>Generate Academic Reports</p>
        </Link>

      </div>
    </div>
  );
}

export default Dashboard;