import React from "react";

function Admin() {
  return (
    <div className="admin-container">
      <h2>Admin Dashboard</h2>

      <div className="admin-cards">

        <div className="card">
          <h3>Manage Faculty</h3>
          <p>Add, Update or Remove Faculty Members</p>
          <button>Manage</button>
        </div>

        <div className="card">
          <h3>Manage Students</h3>
          <p>Add, Update or Remove Students</p>
          <button>Manage</button>
        </div>

        <div className="card">
          <h3>View Reports</h3>
          <p>Check Attendance & Academic Reports</p>
          <button>View</button>
        </div>

        <div className="card">
          <h3>Announcements</h3>
          <p>Create and Manage Announcements</p>
          <button>Create</button>
        </div>

        <div className="card">
          <h3>System Settings</h3>
          <p>Control System Configuration</p>
          <button>Open</button>
        </div>

      </div>
    </div>
  );
}

export default Admin;