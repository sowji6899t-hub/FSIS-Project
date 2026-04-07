import React, { useState } from "react";
import {
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, CartesianGrid
} from "recharts";
import "./Dashboard.css";
import heroImg from "../assets/dashboard-hero.avif";

import AddFaculty from "./AddFaculty";
import AddStudent from "./AddStudent";
import AssignDepartments from "./AssignDepartments";
import ManageSubjects from "./ManageSubjects";
import ViewReports from "./ViewReports";
import Activities from "./Activities";

import UploadNotes from "./UploadNotes";
import PostAssignment from "./PostAssignment";
import CreateAnnouncements from "./CreateAnnouncements"
import ViewStudents from "./ViewStudents";
import Submissions from "./Submissions";
import GiveMarks from "./GiveMarks";
import ReplyDoubts from "./ReplyDoubts";

import ViewNotes from "./ViewNotes";
import DownloadMaterials from "./DownloadMaterials";
import SubmitAssignment from "./SubmitAssingment";
import AskDoubts from "./Askdoubts";
import ViewAnnouncements from "./ViewAnnouncements";
import CheckAttendance from "./CheckAttendance";

import ProfileSettings from "./ProfileSettings";
import ChangePassword from "./ChangePassword";
import NotificationSettings from "./NotificationSettings";
import PrivacySettings from "./PrivacySettings";

import TaskManagement from "./TaskManagement";
import SetDeadline from "./SetDeadline";
import ViewPercentage from "./ViewPercentage";
import MonthlyReport from "./MonthlyReport";

import { StudentChat, GroupChat, DoubtChat } from "./ChatComponents";
import { ExamNotifications, HolidayNotifications, Circulars, Updates } from "./AnnouncementComponents";
import { AttendanceReport, AdmissionStatus, PerformanceReport, FacultyActivity } from "./ReportComponents";

import {
  FaBell, FaUserFriends, FaUsers, FaTasks, FaRegCalendarAlt, FaHistory, FaCheckCircle,
  FaEnvelope, FaUserShield, FaChalkboardTeacher, FaUserGraduate,
  FaBook, FaUserCheck, FaComments, FaBullhorn, FaChartBar,
  FaCog, FaSignOutAlt, FaPlusCircle, FaNetworkWired, FaBuilding, FaBookOpen, FaDownload, FaUpload, FaSearch
} from "react-icons/fa";

function Dashboard() {
  const [showProfile, setShowProfile] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState("Admin");
  const [activeMenu, setActiveMenu] = useState("admin-overview");
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const userStr = localStorage.getItem("user") || sessionStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;
  const userName = user?.name || "Demo User";

  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  };
  const profileInitials = getInitials(userName);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    window.location.href = "/login";
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning ☀️";
    else if (hour < 17) return "Good Afternoon 🌤️";
    else return "Good Evening 🌙";
  };

  const getSidebarMenu = () => {
    if (activeWorkspace === "Admin") return [
      { id: "admin-overview", label: "Dashboard", icon: <FaChartBar /> },
      { id: "admin-management", label: "Institution Setup", icon: <FaUserShield /> },
      { id: "admin-reports", label: "System Reports", icon: <FaChartBar /> },
      { id: "admin-settings", label: "Settings", icon: <FaCog /> }
    ];
    if (activeWorkspace === "Faculty") return [
      { id: "faculty-overview", label: "Dashboard", icon: <FaChartBar /> },
      { id: "faculty-academics", label: "Academic Material", icon: <FaChalkboardTeacher /> },
      { id: "faculty-assignments", label: "Assignments & Grading", icon: <FaTasks /> },
      { id: "faculty-communication", label: "Communication", icon: <FaComments /> },
      { id: "faculty-settings", label: "Settings", icon: <FaCog /> }
    ];
    return [
      { id: "student-overview", label: "Dashboard", icon: <FaChartBar /> },
      { id: "student-materials", label: "Study Materials", icon: <FaBook /> },
      { id: "student-assignments", label: "Tasks & Attendance", icon: <FaUserCheck /> },
      { id: "student-communication", label: "Communication", icon: <FaComments /> },
      { id: "student-settings", label: "Settings", icon: <FaCog /> }
    ];
  };

  // COMMON RENDERERS
  const renderCards = (title, cards) => (
    <div className="cards-section">
      <h2 className="section-title">{title}</h2>
      <div className="feature-cards">
        {cards.map((card, index) => (
          <div
            className="feature-card"
            key={index}
            onClick={() => {
              setSelectedFeature(card.title);
              setSearchQuery("");
            }}
          >
            <div className="card-icon-modern">{card.icon}</div>
            <div className="card-content">
              <h4>{card.title}</h4>
              <p>{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSettingsCards = () => renderCards("Settings", [
    { title: "Profile Settings", desc: "Update your personal details", icon: <FaCog /> },
    { title: "Change Password", desc: "Secure your account", icon: <FaUserShield /> },
    { title: "Notification Settings", desc: "Manage your alerts", icon: <FaBell /> },
    { title: "Privacy Settings", desc: "Control your privacy preferences", icon: <FaUserShield /> }
  ]);

  const renderStatCard = (title, value, icon, color) => (
    <div className="stat-box">
      <div className="stat-info">
        <p>{title}</p>
        <h3>{value}</h3>
      </div>
      <div className="stat-icon" style={{ backgroundColor: `${color}20`, color: color }}>
        {icon}
      </div>
    </div>
  );

  // ADMIN OVERVIEW MAIN PAGE
  const renderAdminOverview = () => {
    const adminWeeklyData = [
      { day: "Mon", logins: 400, transactions: 240 },
      { day: "Tue", logins: 300, transactions: 139 },
      { day: "Wed", logins: 200, transactions: 980 },
      { day: "Thu", logins: 278, transactions: 390 },
      { day: "Fri", logins: 189, transactions: 480 },
    ];
    const roleData = [
      { name: "Students", value: 4500 },
      { name: "Faculty", value: 300 },
      { name: "Staff", value: 100 },
    ];

    return (
      <div className="overview-page">
        <div className="hero-section">
          <div className="hero-text">
            <h2>{getGreeting()}</h2>
            <h2 className="welcome-text">Welcome back, Admin Panel</h2>
          </div>
          <img src={heroImg} alt="hero" className="hero-img" />
        </div>

        <div className="summary-row">
          {renderStatCard("Total Students", "4,500", <FaUserGraduate />, "#3b82f6")}
          {renderStatCard("Total Faculty", "300", <FaChalkboardTeacher />, "#10b981")}
          {renderStatCard("Active Courses", "120", <FaBookOpen />, "#8b5cf6")}
          {renderStatCard("Reports Gen.", "56", <FaChartBar />, "#f59e0b")}
        </div>

        <div className="dashboard-grid">
          <div className="panel chart-panel">
            <h3 className="panel-title">Platform Engagement</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={adminWeeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip cursor={{ stroke: '#e5e7eb', strokeWidth: 2 }} />
                <Legend />
                <Line type="monotone" dataKey="logins" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="transactions" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="panel chart-panel">
            <h3 className="panel-title">User Demographics</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={roleData} dataKey="value" outerRadius={80} paddingAngle={5}>
                  <Cell fill="#3b82f6" />
                  <Cell fill="#10b981" />
                  <Cell fill="#f59e0b" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="quick-actions-container">
          <h3 className="panel-title">⚡ Quick Actions</h3>
          <div className="quick-actions-row">
            <button className="quick-action-btn" onClick={() => { setActiveMenu("admin-management"); setSelectedFeature("Add Student"); }}>
              <FaUserGraduate className="qa-icon" /> Add Student
            </button>
            <button className="quick-action-btn" onClick={() => { setActiveMenu("admin-management"); setSelectedFeature("Add Faculty"); }}>
              <FaChalkboardTeacher className="qa-icon" /> Add Faculty
            </button>
            <button className="quick-action-btn" onClick={() => { setActiveMenu("admin-management"); setSelectedFeature("Add Course"); }}>
              <FaBookOpen className="qa-icon" /> Add Course
            </button>
          </div>
        </div>

        <div className="dashboard-grid-50">
          <div className="panel list-panel">
            <h3 className="panel-title"><FaHistory /> Recent Activity</h3>
            <ul className="feed-list">
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#10b981', background: '#d1fae5' }}><FaUserCheck /></div>
                <div className="feed-text"><h5>New Faculty Registered</h5><small>Dr. Smith was added to CS Dept • 2 hours ago</small></div>
              </li>
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#3b82f6', background: '#dbeafe' }}><FaBook /></div>
                <div className="feed-text"><h5>Course Updated</h5><small>Advanced Algorithms syllabus modified • 5 hours ago</small></div>
              </li>
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#f59e0b', background: '#fef3c7' }}><FaChartBar /></div>
                <div className="feed-text"><h5>Report Generated</h5><small>Monthly Attendance export completed • 1 day ago</small></div>
              </li>
            </ul>
          </div>
          <div className="panel list-panel">
            <h3 className="panel-title"><FaBell /> Notifications</h3>
            <ul className="feed-list">
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#ef4444', background: '#fee2e2' }}><FaNetworkWired /></div>
                <div className="feed-text"><h5>System Maintenance</h5><small>Server update scheduled for midnight.</small></div>
              </li>
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#8b5cf6', background: '#ede9fe' }}><FaBuilding /></div>
                <div className="feed-text"><h5>New Department</h5><small>Cybersecurity dept approval pending.</small></div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  };

  // FACULTY OVERVIEW MAIN PAGE
  const renderFacultyOverview = () => {
    const classPerfData = [
      { name: 'Week 1', avg: 75 },
      { name: 'Week 2', avg: 82 },
      { name: 'Week 3', avg: 78 },
      { name: 'Week 4', avg: 85 }
    ];

    return (
      <div className="overview-page">
        <div className="hero-section">
          <div className="hero-text">
            <h2>{getGreeting()}</h2>
            <h2 className="welcome-text">Welcome back, Faculty</h2>
          </div>
          <img src={heroImg} alt="hero" className="hero-img" />
        </div>

        <div className="summary-row">
          {renderStatCard("Total Students", "145", <FaUsers />, "#3b82f6")}
          {renderStatCard("Total Courses", "4", <FaBookOpen />, "#8b5cf6")}
          {renderStatCard("Assignments", "12", <FaTasks />, "#f59e0b")}
          {renderStatCard("Avg Attendance", "88%", <FaCheckCircle />, "#10b981")}
        </div>

        <div className="dashboard-grid">
          <div className="panel chart-panel">
            <h3 className="panel-title">Class Performance Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={classPerfData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avg" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="panel list-panel">
            <h3 className="panel-title"><FaBullhorn /> Announcements</h3>
            <ul className="feed-list">
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#10b981', background: '#d1fae5' }}><FaCheckCircle /></div>
                <div className="feed-text"><h5>Grades Published</h5><small>Mid-term grades are now visible to students.</small></div>
              </li>
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#f59e0b', background: '#fef3c7' }}><FaRegCalendarAlt /></div>
                <div className="feed-text"><h5>Faculty Meeting</h5><small>Tomorrow at 10:00 AM in Hall 3.</small></div>
              </li>
            </ul>
          </div>
        </div>

        <div className="quick-actions-container">
          <h3 className="panel-title">⚡ Quick Actions</h3>
          <div className="quick-actions-row">
            <button className="quick-action-btn" onClick={() => { setActiveMenu("faculty-assignments"); setSelectedFeature("Upload Assignment"); }}>
              <FaUpload className="qa-icon" /> Upload Assignment
            </button>
            <button className="quick-action-btn" onClick={() => { setActiveMenu("faculty-academics"); setSelectedFeature("Upload Notes"); }}>
              <FaBook className="qa-icon" /> Add Materials
            </button>
            <button className="quick-action-btn" onClick={() => { setActiveMenu("faculty-assignments"); setSelectedFeature("Marks Entry"); }}>
              <FaTasks className="qa-icon" /> Marks Entry
            </button>
          </div>
        </div>

        <div className="dashboard-grid-50">
          <div className="panel list-panel">
            <h3 className="panel-title"><FaHistory /> Recent Activity</h3>
            <ul className="feed-list">
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#3b82f6', background: '#dbeafe' }}><FaUserCheck /></div>
                <div className="feed-text"><h5>Assignment Submission</h5><small>John Doe submitted "Graph Theory Project" • 10 mins ago</small></div>
              </li>
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#8b5cf6', background: '#ede9fe' }}><FaComments /></div>
                <div className="feed-text"><h5>Student Interaction</h5><small>Replied to doubt regarding Algorithms • 1 hour ago</small></div>
              </li>
            </ul>
          </div>
          <div className="panel list-panel">
            <h3 className="panel-title"><FaEnvelope /> Messages & Doubts</h3>
            <ul className="feed-list">
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#6366f1', background: '#e0e7ff' }}><FaUserGraduate /></div>
                <div className="feed-text"><h5>Jane Smith</h5><small>"Sir, could you explain the deadline extension?"</small></div>
              </li>
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#ec4899', background: '#fce7f3' }}><FaUserFriends /></div>
                <div className="feed-text"><h5>CS Section A</h5><small>3 new messages in group chat.</small></div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  };

  // STUDENT OVERVIEW MAIN PAGE
  const renderStudentOverview = () => {
    const studentPerfData = [
      { month: 'Jan', marks: 78, attendance: 90 },
      { month: 'Feb', marks: 85, attendance: 95 },
      { month: 'Mar', marks: 82, attendance: 88 },
      { month: 'Apr', marks: 91, attendance: 96 }
    ];

    return (
      <div className="overview-page">
        <div className="hero-section">
          <div className="hero-text">
            <h2>{getGreeting()}</h2>
            <h2 className="welcome-text">Welcome back, Student</h2>
          </div>
          <img src={heroImg} alt="hero" className="hero-img" />
        </div>

        <div className="summary-row">
          {renderStatCard("Enrolled Courses", "6", <FaBookOpen />, "#3b82f6")}
          {renderStatCard("Assignments", "3", <FaTasks />, "#f59e0b")}
          {renderStatCard("Attendance", "92%", <FaCheckCircle />, "#10b981")}
          {renderStatCard("Results", "8.5 CGPA", <FaChartBar />, "#8b5cf6")}
        </div>

        <div className="dashboard-grid">
          <div className="panel chart-panel">
            <h3 className="panel-title">Your Progress & Performance</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={studentPerfData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="marks" name="Marks %" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="attendance" name="Attendance %" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="panel list-panel">
            <h3 className="panel-title"><FaBullhorn /> Announcements</h3>
            <ul className="feed-list">
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#ef4444', background: '#fee2e2' }}><FaRegCalendarAlt /></div>
                <div className="feed-text"><h5>Mid-term Schedule</h5><small>Exams begin on October 15th. Check portal.</small></div>
              </li>
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#f59e0b', background: '#fef3c7' }}><FaTasks /></div>
                <div className="feed-text"><h5>Library Notice</h5><small>Clear all dues before term end.</small></div>
              </li>
            </ul>
          </div>
        </div>

        <div className="quick-actions-container">
          <h3 className="panel-title">⚡ Quick Actions</h3>
          <div className="quick-actions-row">
            <button className="quick-action-btn" onClick={() => { setActiveMenu("student-assignments"); setSelectedFeature("Task Management"); }}>
              <FaTasks className="qa-icon" /> View Assignments
            </button>
            <button className="quick-action-btn" onClick={() => { setActiveMenu("student-assignments"); setSelectedFeature("Student Submission"); }}>
              <FaUpload className="qa-icon" /> Submit Work
            </button>
            <button className="quick-action-btn" onClick={() => { setActiveMenu("student-materials"); setSelectedFeature("Download Materials"); }}>
              <FaDownload className="qa-icon" /> Download Materials
            </button>
          </div>
        </div>

        <div className="dashboard-grid-50">
          <div className="panel list-panel">
            <h3 className="panel-title"><FaHistory /> Recent Activity</h3>
            <ul className="feed-list">
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#3b82f6', background: '#dbeafe' }}><FaBook /></div>
                <div className="feed-text"><h5>New Material</h5><small>Dr. Smith uploaded "Unit 4 Notes" • 3 hours ago</small></div>
              </li>
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#f59e0b', background: '#fef3c7' }}><FaTasks /></div>
                <div className="feed-text"><h5>New Assignment</h5><small>Physics Lab Report due Friday • Yesterday</small></div>
              </li>
            </ul>
          </div>
          <div className="panel list-panel">
            <h3 className="panel-title"><FaEnvelope /> Messages from Faculty</h3>
            <ul className="feed-list">
              <li className="feed-item">
                <div className="feed-icon" style={{ color: '#10b981', background: '#d1fae5' }}><FaChalkboardTeacher /></div>
                <div className="feed-text"><h5>Prof. Johnson</h5><small>"Your project looks great, proceed."</small></div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard-container">
      {/* FIXED PROFESSIONAL SIDEBAR */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="workspace-switcher">
            <select
              value={activeWorkspace}
              onChange={(e) => {
                setActiveWorkspace(e.target.value);
                setActiveMenu(`${e.target.value.toLowerCase()}-overview`);
                setSelectedFeature("");
              }}
              className="workspace-select"
            >
              <option value="Admin">Admin Workspace</option>
              <option value="Faculty">Faculty Workspace</option>
              <option value="Student">Student Workspace</option>
            </select>
          </div>
        </div>

        <div className="menu">
          {getSidebarMenu().map((item) => (
            <p
              key={item.id}
              className={`sidebar-item ${activeMenu === item.id ? "active-sidebar-item" : ""}`}
              onClick={() => { setActiveMenu(item.id); setSelectedFeature(""); }}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
            </p>
          ))}
        </div>

        <div className="bottom-menu">
          <p className="sidebar-item logout-item" onClick={() => setShowLogoutPopup(true)}>
            <span className="sidebar-icon"><FaSignOutAlt /></span>
            <span className="sidebar-label">Logout</span>
          </p>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="dashboard-content">

        {/* TOPBAR */}
        <div className="topbar">
          <div className="top-left">
            <span className="dashboard-text">FSIS Portal</span>
          </div>

          <div className="top-center">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search resources, students, classes..."
                className="search-bar"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="top-icons">
            <div className="notification-wrapper">
              <FaBell className="header-bell-icon" />
              <span className="notification-dot"></span>
            </div>

            <div className="profile-wrapper" onClick={() => setShowProfile(!showProfile)}>
              <div
                className="profile-initials-avatar"
              >
                {profileInitials}
              </div>

              {showProfile && (
                <div className="profile-dropdown">
                  <div className="dropdown-header">
                    <div className="profile-initials-avatar small">{profileInitials}</div>
                    <div>
                      <p className="profile-name"><strong>{userName}</strong></p>
                      <p className="profile-role">{activeWorkspace} Role</p>
                    </div>
                  </div>
                  <hr />
                  <button
                    className="signout-btn"
                    onClick={() => {
                      setShowProfile(false);
                      setShowLogoutPopup(true);
                    }}
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* DEDICATED MAIN OVERVIEWS */}
        {activeMenu.endsWith("-overview") && selectedFeature === "" && (
          <>
            {activeWorkspace === "Admin" && renderAdminOverview()}
            {activeWorkspace === "Faculty" && renderFacultyOverview()}
            {activeWorkspace === "Student" && renderStudentOverview()}
          </>
        )}

        {/* WORKSPACE MODULE CONTENT */}
        {(!activeMenu.endsWith("-overview") || selectedFeature !== "") && (
          <div className="module-content">

            {selectedFeature && (
              <button className="back-btn" onClick={() => setSelectedFeature("")}>
                ← Back to Directory
              </button>
            )}

            {/* ADMIN CONTENT */}
            {!selectedFeature && activeMenu === "admin-management" &&
              renderCards("Institution Setup", [
                { title: "Add Faculty", desc: "Register new faculty members", icon: <FaChalkboardTeacher /> },
                { title: "Add Course", desc: "Create new university courses", icon: <FaBookOpen /> },
                { title: "Add Department", desc: "Setup academic departments", icon: <FaBuilding /> },
                { title: "Add Subject", desc: "Define subjects for courses", icon: <FaBook /> },
                { title: "Map Course", desc: "Map subjects to specific courses", icon: <FaNetworkWired /> },
                { title: "Add Student", desc: "Manage student records", icon: <FaUserGraduate /> }
              ])
            }
            {!selectedFeature && activeMenu === "admin-reports" &&
              renderCards("System Reports", [
                { title: "Admission Status", desc: "Admission analytics", icon: <FaChartBar /> },
                { title: "Performance", desc: "Student performance", icon: <FaChartBar /> },
                { title: "Attendance Report", desc: "Attendance details", icon: <FaUserCheck /> },
                { title: "Faculty Activity", desc: "Faculty work tracking", icon: <FaChalkboardTeacher /> }
              ])
            }
            {!selectedFeature && activeMenu === "admin-settings" && renderSettingsCards()}

            {/* FACULTY CONTENT */}
            {!selectedFeature && activeMenu === "faculty-academics" &&
              renderCards("Academic Material", [
                { title: "Upload Notes", desc: "Upload study materials", icon: <FaBook /> },
                { title: "Create Announcement", desc: "Post updates", icon: <FaBullhorn /> },
                { title: "View Students", desc: "Check students", icon: <FaUserGraduate /> }
              ])
            }
            {!selectedFeature && activeMenu === "faculty-assignments" &&
              renderCards("Assignments & Grading", [
                { title: "Task Management", desc: "Manage tasks", icon: <FaTasks /> },
                { title: "Upload Assignment", desc: "Give assignments", icon: <FaUpload /> },
                { title: "Faculty Review", desc: "Review work", icon: <FaUserCheck /> },
                { title: "Marks Entry", desc: "Assign marks", icon: <FaCheckCircle /> }
              ])
            }
            {!selectedFeature && activeMenu === "faculty-communication" &&
              renderCards("Communication", [
                { title: "Reply Doubts", desc: "Clear doubts", icon: <FaComments /> },
                { title: "Student Chat", desc: "Chat with faculty", icon: <FaComments /> },
                { title: "Group Chat", desc: "Group discussion", icon: <FaUserFriends /> }
              ])
            }
            {!selectedFeature && activeMenu === "faculty-settings" && renderSettingsCards()}

            {/* STUDENT CONTENT */}
            {!selectedFeature && activeMenu === "student-materials" &&
              renderCards("Study Materials", [
                { title: "View Notes", desc: "Access materials", icon: <FaBookOpen /> },
                { title: "Download Materials", desc: "Download files", icon: <FaDownload /> },
                { title: "View Announcements", desc: "See updates", icon: <FaBullhorn /> }
              ])
            }
            {!selectedFeature && activeMenu === "student-assignments" &&
              renderCards("Tasks & Attendance", [
                { title: "Task Management", desc: "View assignments", icon: <FaTasks /> },
                { title: "Student Submission", desc: "Upload work", icon: <FaUpload /> },
                { title: "Check Attendance", desc: "Check attendance", icon: <FaUserCheck /> },
                { title: "View Percentage", desc: "Check %", icon: <FaChartBar /> }
              ])
            }
            {!selectedFeature && activeMenu === "student-communication" &&
              renderCards("Communication", [
                { title: "Ask Doubts", desc: "Ask questions", icon: <FaComments /> },
                { title: "Student Chat", desc: "Chat with faculty", icon: <FaComments /> },
                { title: "Group Chat", desc: "Group discussion", icon: <FaUserFriends /> }
              ])
            }
            {!selectedFeature && activeMenu === "student-settings" && renderSettingsCards()}

            {/* RENDER ACTIVE FEATURE */}
            <div className="feature-render-area">
              {selectedFeature === "Add Faculty" && <AddFaculty />}
              {selectedFeature === "Add Course" && <div className="placeholder-ui"><h3>Module: Add Course</h3><p>Develop course generation UI here.</p></div>}
              {selectedFeature === "Add Department" && <AssignDepartments />}
              {selectedFeature === "Add Subject" && <ManageSubjects />}
              {selectedFeature === "Map Course" && <div className="placeholder-ui"><h3>Module: Map Course</h3><p>Develop course mapping UI here.</p></div>}
              {selectedFeature === "Add Student" && <AddStudent />}

              {selectedFeature === "Upload Notes" && <UploadNotes />}
              {selectedFeature === "Post Assignment" && <PostAssignment />}
              {selectedFeature === "Create Announcement" && <CreateAnnouncements />}
              {selectedFeature === "View Students" && <ViewStudents />}
              {selectedFeature === "Faculty Review" && <Submissions />}
              {selectedFeature === "Marks Entry" && <GiveMarks />}
              {selectedFeature === "Reply Doubts" && <ReplyDoubts />}

              {selectedFeature === "View Notes" && <ViewNotes />}
              {selectedFeature === "Download Materials" && <DownloadMaterials />}
              {selectedFeature === "Student Submission" && <SubmitAssignment />}
              {selectedFeature === "Ask Doubts" && <AskDoubts />}
              {selectedFeature === "View Announcements" && <ViewAnnouncements />}
              {selectedFeature === "Check Attendance" && <CheckAttendance />}

              {selectedFeature === "Task Management" && <TaskManagement />}
              {selectedFeature === "Upload Assignment" && <PostAssignment />}

              {selectedFeature === "View Percentage" && <ViewPercentage />}
              {selectedFeature === "Monthly Report" && <MonthlyReport />}

              {selectedFeature === "Student Chat" && <StudentChat />}
              {selectedFeature === "Group Chat" && <GroupChat />}
              {selectedFeature === "Doubt Chat" && <DoubtChat />}

              {selectedFeature === "Admission Status" && <AdmissionStatus />}
              {selectedFeature === "Performance" && <PerformanceReport />}
              {selectedFeature === "Attendance Report" && <AttendanceReport />}
              {selectedFeature === "Faculty Activity" && <FacultyActivity />}

              {selectedFeature === "Profile Settings" && <ProfileSettings />}
              {selectedFeature === "Change Password" && <ChangePassword />}
              {selectedFeature === "Notification Settings" && <NotificationSettings />}
              {selectedFeature === "Privacy Settings" && <PrivacySettings />}
            </div>

          </div>
        )}
        {/* LOGOUT POPUP */}
        {showLogoutPopup && (
          <div className="logout-overlay">
            <div className="logout-box">
              <h3>Are you sure you want to log out?</h3>
              <div className="logout-buttons">
                <button className="yes-btn" onClick={handleLogout}>Yes, Log Out</button>
                <button className="no-btn" onClick={() => setShowLogoutPopup(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;