import React, { useState } from "react";
import {
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer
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
  FaHome, FaBell, FaUserCircle,
  FaUserShield, FaChalkboardTeacher, FaUserGraduate,
  FaBook, FaUserCheck, FaComments, FaBullhorn, FaChartBar,
  FaCog, FaSignOutAlt
} from "react-icons/fa";

function Dashboard() {

  const [showSidebar, setShowSidebar] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [activeMenu, setActiveMenu] = useState("");
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const [notificationsOff, setNotificationsOff] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const userStr = localStorage.getItem("user") || sessionStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : { role: "student" };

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

  const attendanceData = [
    { name: "Present", value: 75 },
    { name: "Absent", value: 25 },
  ];

  const assignmentData = [
    { name: "Completed", value: 60 },
    { name: "Pending", value: 25 },
    { name: "Overdue", value: 15 },
  ];

  const weeklyData = [
    { day: "Mon", performance: 70 },
    { day: "Tue", performance: 80 },
    { day: "Wed", performance: 65 },
    { day: "Thu", performance: 85 },
    { day: "Fri", performance: 90 },
    { day: "Sat", performance: 75 },
    { day: "Sun", performance: 88 },
  ];

  const renderCards = (title, cards) => (
    <>
      <h2>{title}</h2>
      <div className="feature-cards">
        {cards.map((card, index) => (
          <div
            className="feature-card"
            key={index}
            onClick={() => {
              if (card.menu) {
                setActiveMenu(card.menu);
              }
              setSelectedFeature(card.title);
              setSearchQuery("");
            }}
          >
            <h4>{card.title}</h4>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>
    </>
  );

  const allFeatureCards = [
    { menu: "admin", title: "Add / Remove Faculty", desc: "Manage faculty members" },
    { menu: "admin", title: "Add / Remove Students", desc: "Manage student records" },
    { menu: "admin", title: "Assign Departments", desc: "Allocate departments" },
    { menu: "admin", title: "Manage Subjects", desc: "Control subjects list" },
    { menu: "admin", title: "View Reports", desc: "Access system reports" },
    { menu: "admin", title: "Monitor Activities", desc: "Track system usage" },

    { menu: "faculty", title: "Upload Notes", desc: "Upload study materials" },
    { menu: "faculty", title: "Post Assignment", desc: "Give assignments" },
    { menu: "faculty", title: "Create Announcement", desc: "Post updates" },
    { menu: "faculty", title: "View Students", desc: "Check students" },
    { menu: "faculty", title: "Check Submissions", desc: "Review work" },
    { menu: "faculty", title: "Give Marks", desc: "Assign marks" },
    { menu: "faculty", title: "Reply Doubts", desc: "Clear doubts" },

    { menu: "student", title: "View Notes", desc: "Access materials" },
    { menu: "student", title: "Download Materials", desc: "Download files" },
    { menu: "student", title: "Submit Assignments", desc: "Upload work" },
    { menu: "student", title: "Ask Doubts", desc: "Ask questions" },
    { menu: "student", title: "View Announcements", desc: "See updates" },
    { menu: "student", title: "Check Attendance", desc: "Check attendance" },

    { menu: "assignment", title: "Task Management", desc: "Manage tasks" },
    { menu: "assignment", title: "Upload Assignment", desc: "Faculty upload" },
    { menu: "assignment", title: "Set Deadline", desc: "Fix dates" },
    { menu: "assignment", title: "Student Submission", desc: "Submit files" },
    { menu: "assignment", title: "Faculty Review", desc: "Check submissions" },
    { menu: "assignment", title: "Marks Entry", desc: "Enter marks" },

    { menu: "attendance", title: "View Percentage", desc: "Check %" },
    { menu: "attendance", title: "Monthly Report", desc: "View reports" },

    { menu: "chat", title: "Student Chat", desc: "Chat with faculty" },
    { menu: "chat", title: "Group Chat", desc: "Group discussion" },
    { menu: "chat", title: "Doubt Chat", desc: "Clarify doubts" },

    { menu: "announcements", title: "Exam Notifications", desc: "Exam updates" },
    { menu: "announcements", title: "Holiday Notifications", desc: "Holiday info" },
    { menu: "announcements", title: "Circulars", desc: "Official circulars" },
    { menu: "announcements", title: "Updates", desc: "Department updates" },

    { menu: "reports", title: "Admission Status", desc: "Admission analytics" },
    { menu: "reports", title: "Performance", desc: "Student performance" },
    { menu: "reports", title: "Attendance Report", desc: "Attendance details" },
    { menu: "reports", title: "Faculty Activity", desc: "Faculty work" },

    { menu: "settings", title: "Profile Settings", desc: "Update profile" },
    { menu: "settings", title: "Change Password", desc: "Update password" },
    { menu: "settings", title: "Notification Settings", desc: "Manage alerts" },
    { menu: "settings", title: "Privacy Settings", desc: "Control privacy" },
  ];

  const filteredCards = searchQuery
    ? allFeatureCards.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.desc.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];


  const renderPieCharts = () => (
    <div className="stats-container">
      <div className="card">
        <h3>Attendance</h3>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={attendanceData} dataKey="value" outerRadius={70}>
              {attendanceData.map((entry, index) => (
                <Cell key={index} fill={index === 0 ? "#22c55e" : "#ef4444"} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3>Assignments</h3>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={assignmentData} dataKey="value" outerRadius={70}>
              {assignmentData.map((entry, index) => (
                <Cell key={index}
                  fill={index === 0 ? "#3b82f6" : index === 1 ? "#f59e0b" : "#ef4444"} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3>Weekly Performance</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={weeklyData}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="performance" stroke="#4e54c8" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  return (
    <div className={`dashboard-container ${showSidebar ? "active" : ""}`}>

      {/* SIDEBAR */}
      <div className={`sidebar ${showSidebar ? "active" : ""}`}>
        <h2 className="logo">FSIS</h2>

        <div className="menu">
          <p onClick={() => { setActiveMenu("admin"); setSelectedFeature(""); }}>
            <FaUserShield /> Admin
          </p>
          <p onClick={() => { setActiveMenu("faculty"); setSelectedFeature(""); }}>
            <FaChalkboardTeacher /> Faculty
          </p>
          <p onClick={() => { setActiveMenu("student"); setSelectedFeature(""); }}>
            <FaUserGraduate /> Student
          </p>
          <p onClick={() => { setActiveMenu("assignment"); setSelectedFeature(""); }}>
            <FaBook /> Assignment
          </p>
          <p onClick={() => { setActiveMenu("attendance"); setSelectedFeature(""); }}>
            <FaUserCheck /> Attendance
          </p>
          <p onClick={() => { setActiveMenu("chat"); setSelectedFeature(""); }}>
            <FaComments /> Chat
          </p>
          <p onClick={() => { setActiveMenu("announcements"); setSelectedFeature(""); }}>
            <FaBullhorn /> Announcements
          </p>
          <p onClick={() => { setActiveMenu("reports"); setSelectedFeature(""); }}>
            <FaChartBar /> Reports
          </p>
        </div>

        <div className="bottom-menu">
          <p onClick={() => { setActiveMenu("settings"); setSelectedFeature(""); }}>
            <FaCog /> Settings
          </p>
          <p onClick={() => setShowLogoutPopup(true)}>
            <FaSignOutAlt /> Logout
          </p>
        </div>
      </div>

      {/* MAIN */}
      <div className="dashboard-content">

        {/* TOPBAR */}
        <div className="topbar">
          <div className="top-left">
            <FaHome
              className="icon"
              onClick={() => {
                setShowSidebar(!showSidebar);
                setActiveMenu("");
              }}
            />
            <span className="dashboard-text">Dashboard</span>
            <input
              type="text"
              placeholder="Search features..."
              className="search-bar"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="top-icons">
            <FaBell className="icon" />

            <div className="profile-wrapper">
              <FaUserCircle
                className="icon"
                onClick={() => setShowProfile(!showProfile)}
              />

              {/* ✅ PROFILE DROPDOWN ADDED HERE */}
              {showProfile && (
                <div className="profile-dropdown">
                  <p><strong>{user.name || "User"}</strong></p>
                  <p>{user.email || "user@example.com"}</p>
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

        {/* ✅ HERO SECTION FIXED */}
        {activeMenu === "" && searchQuery === "" && (
          <>
            <div className="hero-section">
              <div className="hero-text">
                <h2>Hello 👋, {getGreeting()}...</h2>
                <h2 className="welcome-text">Welcome Back</h2>
              </div>

              <div className="hero-image">
                <img src={heroImg} alt="hero" className="hero-img" />
              </div>
            </div>

            {renderPieCharts()}
          </>
        )}

        {/* MODULE CONTENT */}
        {(activeMenu !== "" || searchQuery !== "") && (
          <div className="module-content">

            {searchQuery !== "" && selectedFeature === "" && renderCards("Search Results", filteredCards)}

            {selectedFeature && (
              <button
                onClick={() => setSelectedFeature("")}
                style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  marginBottom: "10px"
                }}
              >
                Back
              </button>
            )}

            {/* ADMIN */}
            {!searchQuery && activeMenu === "admin" && selectedFeature === "" &&
              renderCards("Admin Features", [
                { title: "Add / Remove Faculty", desc: "Manage faculty members" },
                { title: "Add / Remove Students", desc: "Manage student records" },
                { title: "Assign Departments", desc: "Allocate departments" },
                { title: "Manage Subjects", desc: "Control subjects list" },
                { title: "View Reports", desc: "Access system reports" },
                { title: "Monitor Activities", desc: "Track system usage" }
              ])
            }

            {/* FACULTY */}
            {!searchQuery && activeMenu === "faculty" && selectedFeature === "" &&
              renderCards("Faculty Features", [
                { title: "Upload Notes", desc: "Upload study materials" },
                { title: "Post Assignment", desc: "Give assignments" },
                { title: "Create Announcement", desc: "Post updates" },
                { title: "View Students", desc: "Check students" },
                { title: "Check Submissions", desc: "Review work" },
                { title: "Give Marks", desc: "Assign marks" },
                { title: "Reply Doubts", desc: "Clear doubts" }
              ])
            }

            {/* STUDENT */}
            {!searchQuery && activeMenu === "student" && selectedFeature === "" &&
              renderCards("Student Features", [
                { title: "View Notes", desc: "Access materials" },
                { title: "Download Materials", desc: "Download files" },
                { title: "Submit Assignments", desc: "Upload work" },
                { title: "Ask Doubts", desc: "Ask questions" },
                { title: "View Announcements", desc: "See updates" },
                { title: "Check Attendance", desc: "Check attendance" }
              ])
            }
            {/* ASSIGNMENT */}
            {!searchQuery && activeMenu === "assignment" && selectedFeature === "" &&
              renderCards("Assignment Features", [
                { title: "Task Management", desc: "Manage tasks" },
                { title: "Upload Assignment", desc: "Faculty upload" },
                { title: "Set Deadline", desc: "Fix dates" },
                { title: "Student Submission", desc: "Submit files" },
                { title: "Faculty Review", desc: "Check submissions" },
                { title: "Marks Entry", desc: "Enter marks" }
              ])
            }

            {/* ATTENDANCE */}
            {!searchQuery && activeMenu === "attendance" && selectedFeature === "" &&
              renderCards("Attendance Features", [
                { title: "View Percentage", desc: "Check %" },
                { title: "Monthly Report", desc: "View reports" }
              ])
            }

            {/* CHAT */}
            {!searchQuery && activeMenu === "chat" && selectedFeature === "" &&
              renderCards("Chat Features", [
                { title: "Student Chat", desc: "Chat with faculty" },
                { title: "Group Chat", desc: "Group discussion" },
                { title: "Doubt Chat", desc: "Clarify doubts" }
              ])
            }

            {/* ANNOUNCEMENTS */}
            {!searchQuery && activeMenu === "announcements" && selectedFeature === "" &&
              renderCards("Announcements", [
                { title: "Exam Notifications", desc: "Exam updates" },
                { title: "Holiday Notifications", desc: "Holiday info" },
                { title: "Circulars", desc: "Official circulars" },
                { title: "Updates", desc: "Department updates" }
              ])
            }

            {/* REPORTS */}
            {!searchQuery && activeMenu === "reports" && selectedFeature === "" &&
              renderCards("Reports", [
                { title: "Admission Status", desc: "Admission analytics" },
                { title: "Performance", desc: "Student performance" },
                { title: "Attendance Report", desc: "Attendance details" },
                { title: "Faculty Activity", desc: "Faculty work" }
              ])
            }


            {/* SETTINGS FEATURES ✅ */}
            {!searchQuery && activeMenu === "settings" && selectedFeature === "" &&
              renderCards("Settings Features", [
                { title: "Profile Settings", desc: "Update profile" },
                { title: "Change Password", desc: "Update password" },
                { title: "Notification Settings", desc: "Manage alerts" },
                { title: "Privacy Settings", desc: "Control privacy" }
              ])
            }

            {/* FEATURE VIEW */}
            {selectedFeature === "Add / Remove Faculty" && <AddFaculty />}
            {selectedFeature === "Add / Remove Students" && <AddStudent />}
            {selectedFeature === "Assign Departments" && <AssignDepartments />}
            {selectedFeature === "Manage Subjects" && <ManageSubjects />}
            {selectedFeature === "View Reports" && <ViewReports />}
            {selectedFeature === "Monitor Activities" && <Activities />}

            {selectedFeature === "Upload Notes" && <UploadNotes />}
            {selectedFeature === "Post Assignment" && <PostAssignment />}
            {selectedFeature === "Create Announcement" && <CreateAnnouncements />}
            {selectedFeature === "View Students" && <ViewStudents />}
            {selectedFeature === "Check Submissions" && <Submissions />}
            {selectedFeature === "Give Marks" && <GiveMarks />}
            {selectedFeature === "Reply Doubts" && <ReplyDoubts />}

            {selectedFeature === "View Notes" && <ViewNotes />}
            {selectedFeature === "Download Materials" && <DownloadMaterials />}
            {selectedFeature === "Submit Assignments" && <SubmitAssignment />}
            {selectedFeature === "Ask Doubts" && <AskDoubts />}
            {selectedFeature === "View Announcements" && <ViewAnnouncements />}
            {selectedFeature === "Check Attendance" && <CheckAttendance />}

            {/* ASSIGNMENT PAGES */}
            {selectedFeature === "Task Management" && <TaskManagement />}
            {selectedFeature === "Upload Assignment" && <PostAssignment />}
            {selectedFeature === "Set Deadline" && <SetDeadline />}
            {selectedFeature === "Student Submission" && <SubmitAssignment />}
            {selectedFeature === "Faculty Review" && <Submissions />}
            {selectedFeature === "Marks Entry" && <GiveMarks />}

            {/* ATTENDANCE PAGES */}
            {selectedFeature === "View Percentage" && <ViewPercentage />}
            {selectedFeature === "Monthly Report" && <MonthlyReport />}

            {/* CHAT PAGES */}
            {selectedFeature === "Student Chat" && <StudentChat />}
            {selectedFeature === "Group Chat" && <GroupChat />}
            {selectedFeature === "Doubt Chat" && <DoubtChat />}

            {/* ANNOUNCEMENT PAGES */}
            {selectedFeature === "Exam Notifications" && <ExamNotifications />}
            {selectedFeature === "Holiday Notifications" && <HolidayNotifications />}
            {selectedFeature === "Circulars" && <Circulars />}
            {selectedFeature === "Updates" && <Updates />}

            {/* REPORT PAGES */}
            {selectedFeature === "Admission Status" && <AdmissionStatus />}
            {selectedFeature === "Performance" && <PerformanceReport />}
            {selectedFeature === "Attendance Report" && <AttendanceReport />}
            {selectedFeature === "Faculty Activity" && <FacultyActivity />}

            {/* SETTINGS PAGES */}
            {selectedFeature === "Profile Settings" && <ProfileSettings />}
            {selectedFeature === "Change Password" && <ChangePassword />}
            {selectedFeature === "Notification Settings" && <NotificationSettings />}
            {selectedFeature === "Privacy Settings" && <PrivacySettings />}



          </div>
        )}

        {/* LOGOUT POPUP (GLOBAL MODAL) */}
        {showLogoutPopup && (
          <div className="logout-overlay">
            <div className="logout-box">
              <h3>Are you sure you want to log out?</h3>

              <div className="logout-buttons">
                <button className="yes-btn" onClick={handleLogout}>Yes</button>
                <button className="no-btn" onClick={() => setShowLogoutPopup(false)}>No</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;