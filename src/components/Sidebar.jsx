import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ setActiveMenu, setSelectedFeature }) { // ✅ ADDED PROPS
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  // ✅ Active class handle
  const linkClass = ({ isActive }) => (isActive ? "active" : "");

  return (
    <div className="sidebar">
      <h2 className="logo">FSIS</h2>

      <ul className="menu">

        {/* ADMIN */}
        <li onClick={() => {
          toggleMenu("admin");
          setActiveMenu && setActiveMenu("admin"); // ✅ SAFE ADD
          setSelectedFeature && setSelectedFeature(""); // ✅ RESET
        }}>
          Admin ▾
        </li>

        {openMenu === "admin" && (
          <ul className="submenu">

            {/* ✅ ADD EXTRA onClick WITHOUT REMOVING NavLink */}
            <li onClick={() => setSelectedFeature && setSelectedFeature("addFaculty")}>
              <NavLink to="/add-faculty" className={linkClass}>Add Faculty</NavLink>
            </li>

            <li>
              <NavLink to="/add-student" className={linkClass}>Add Students</NavLink>
            </li>

            <li>
              <NavLink to="/assign-dept" className={linkClass}>Assign Departments</NavLink>
            </li>

            <li>
              <NavLink to="/subjects" className={linkClass}>Manage Subjects</NavLink>
            </li>

            <li>
              <NavLink to="/view-reports" className={linkClass}>View Reports</NavLink>
            </li>

            <li>
              <NavLink to="/monitor-activities" className={linkClass}>Monitor Activities</NavLink>
            </li>

          </ul>
        )}

        {/* FACULTY */}
        <li onClick={() => toggleMenu("faculty")}>Faculty ▾</li>
        {openMenu === "faculty" && (
          <ul className="submenu">
            <li><NavLink to="/upload-notes" className={linkClass}>Upload Notes</NavLink></li>
            <li><NavLink to="/post-assignment" className={linkClass}>Post Assignment</NavLink></li>
            <li><NavLink to="/announcement" className={linkClass}>Create Announcement</NavLink></li>
            <li><NavLink to="/students" className={linkClass}>View Student List</NavLink></li>
            <li><NavLink to="/submissions" className={linkClass}>Check Submissions</NavLink></li>
            <li><NavLink to="/marks" className={linkClass}>Give Marks</NavLink></li>
            <li><NavLink to="/doubts" className={linkClass}>Reply Doubts</NavLink></li>
          </ul>
        )}

        {/* STUDENT */}
        <li onClick={() => toggleMenu("student")}>Student ▾</li>
        {openMenu === "student" && (
          <ul className="submenu">
            <li><NavLink to="/view-notes" className={linkClass}>View Notes</NavLink></li>
            <li><NavLink to="/download" className={linkClass}>Download Materials</NavLink></li>
            <li><NavLink to="/submit" className={linkClass}>Submit Assignment</NavLink></li>
            <li><NavLink to="/ask-doubt" className={linkClass}>Ask Doubts</NavLink></li>
            <li><NavLink to="/announcements" className={linkClass}>View Announcements</NavLink></li>
            <li><NavLink to="/attendance" className={linkClass}>Check Attendance</NavLink></li>
          </ul>
        )}

        {/* ASSIGNMENT */}
        <li onClick={() => toggleMenu("assignment")}>Assignment ▾</li>
        {openMenu === "assignment" && (
          <ul className="submenu">
            <li><NavLink to="/task" className={linkClass}>Task Management</NavLink></li>
            <li><NavLink to="/upload-assignment" className={linkClass}>Faculty Upload</NavLink></li>
            <li><NavLink to="/deadline" className={linkClass}>Set Deadline</NavLink></li>
            <li><NavLink to="/submit-files" className={linkClass}>Student Submission</NavLink></li>
            <li><NavLink to="/review" className={linkClass}>Faculty Review</NavLink></li>
            <li><NavLink to="/marks-entry" className={linkClass}>Marks Entry</NavLink></li>
          </ul>
        )}

        {/* ATTENDANCE */}
        <li onClick={() => toggleMenu("attendance")}>Attendance ▾</li>
        {openMenu === "attendance" && (
          <ul className="submenu">
            <li><NavLink to="/attendance-percentage" className={linkClass}>View %</NavLink></li>
            <li><NavLink to="/monthly-report" className={linkClass}>Monthly Report</NavLink></li>
          </ul>
        )}

        {/* CHAT */}
        <li onClick={() => toggleMenu("chat")}>Chat ▾</li>
        {openMenu === "chat" && (
          <ul className="submenu">
            <li><NavLink to="/chat-student" className={linkClass}>Student-Faculty Chat</NavLink></li>
            <li><NavLink to="/group-chat" className={linkClass}>Group Discussion</NavLink></li>
            <li><NavLink to="/doubt-chat" className={linkClass}>Doubt Clarification</NavLink></li>
          </ul>
        )}

        {/* ANNOUNCEMENTS */}
        <li onClick={() => toggleMenu("ann")}>Announcements ▾</li>
        {openMenu === "ann" && (
          <ul className="submenu">
            <li><NavLink to="/exam" className={linkClass}>Exam Notifications</NavLink></li>
            <li><NavLink to="/holiday" className={linkClass}>Holiday Notices</NavLink></li>
            <li><NavLink to="/circulars" className={linkClass}>Circulars</NavLink></li>
            <li><NavLink to="/updates" className={linkClass}>Department Updates</NavLink></li>
          </ul>
        )}

        {/* REPORTS */}
        <li onClick={() => toggleMenu("reports")}>Reports ▾</li>
        {openMenu === "reports" && (
          <ul className="submenu">
            <li><NavLink to="/submission-status" className={linkClass}>Submission Status</NavLink></li>
            <li><NavLink to="/performance" className={linkClass}>Student Performance</NavLink></li>
            <li><NavLink to="/attendance-report" className={linkClass}>Attendance Reports</NavLink></li>
            <li><NavLink to="/faculty-activity" className={linkClass}>Faculty Activity</NavLink></li>
          </ul>
        )}

        {/* SETTINGS */}
        <li><NavLink to="/settings" className={linkClass}>Settings</NavLink></li>

        {/* LOGOUT */}
        <li className="logout">
          <NavLink to="/">Logout</NavLink>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;