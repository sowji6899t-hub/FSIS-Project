import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import {
  FaHome, FaMoon, FaBell, FaUserCircle,
  FaUserShield, FaChalkboardTeacher, FaUserGraduate,
  FaBook, FaUserCheck, FaComments, FaBullhorn, FaChartBar,
  FaCog, FaSignOutAlt
} from "react-icons/fa";

function Layout() {

  const [showSidebar, setShowSidebar] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      {/* ✨ BACKGROUND GLOW EFFECTS */}
      <div className="bg-glow orb-1"></div>
      <div className="bg-glow orb-2"></div>

      {/* 🔵 SIDEBAR */}
      <div className={`sidebar ${showSidebar ? "active" : ""}`}>
        <h2 className="logo">FSIS</h2>

        <div className="menu">
          <p onClick={() => navigate("/admin")}><FaUserShield /> Admin</p>
          <p onClick={() => navigate("/faculty")}><FaChalkboardTeacher /> Faculty</p>
          <p onClick={() => navigate("/student")}><FaUserGraduate /> Student</p>
          <p onClick={() => navigate("/assignment")}><FaBook /> Assignment</p>
          <p onClick={() => navigate("/attendance")}><FaUserCheck /> Attendance</p>
          <p onClick={() => navigate("/chat")}><FaComments /> Chat</p>
          <p onClick={() => navigate("/announcements")}><FaBullhorn /> Announcements</p>
          <p onClick={() => navigate("/reports")}><FaChartBar /> Reports</p>
        </div>

        <div className="bottom-menu">
          <p onClick={() => navigate("/settings")}><FaCog /> Settings</p>
          <p onClick={() => navigate("/logout")}><FaSignOutAlt /> Logout</p>
        </div>
      </div>

      {/* 🟡 MAIN CONTENT */}
      <div className="dashboard-content">

        {/* 🔝 TOPBAR */}
        <div className="topbar">
          <div className="top-left">
            <FaHome
              className="icon"
              onClick={() => navigate("/")}
            />
            <span className="dashboard-text">Dashboard</span>
          </div>

          <div className="top-icons">
            <FaMoon className="icon" />
            <FaBell className="icon" />

            <div className="profile-wrapper">
              <FaUserCircle
                className="icon"
                onClick={() => setShowProfile(!showProfile)}
              />

              {showProfile && (
                <div className="dropdown">
                  <p>My Profile</p>
                  <p onClick={() => navigate("/settings")}>Settings</p>
                  <p onClick={() => navigate("/logout")}>Logout</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 🔥 PAGE CONTENT */}
        <div className="page-content">
          <Outlet />
        </div>

      </div>
    </div>
  );
}

export default Layout;