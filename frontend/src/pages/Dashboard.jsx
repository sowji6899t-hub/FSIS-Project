import React, { useState } from "react";
import api from '../utils/api';
import {
  AreaChart, Area, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, CartesianGrid
} from "recharts";
import "./Dashboard.css";
import heroImg from "../assets/dashboard-hero.avif";

import AddFaculty from "./AddFaculty";
import AddStudent from "./AddStudent";
import AddCourse from "./AddCourse";
import AssignDepartments from "./AssignDepartments";
import AddSubject from "./AddSubject";
import ManageSubjects from "./ManageSubjects";
import ViewReports from "./ViewReports";
import Activities from "./Activities";
import NotificationModule from "./NotificationModule";
import ReportsModule from "./ReportsModule";
import AccessControlModule from "./AccessControlModule";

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

import StudentResults from "./StudentResults";
import StudentNotifications from "./StudentNotifications";
import FacultyNotifications from "./FacultyNotifications";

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
  const userStr = localStorage.getItem("user") || sessionStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;
  const userName = user?.name || "Demo User";
  const userRole = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Admin";

  const [showProfile, setShowProfile] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState(userRole);
  const [activeMenu, setActiveMenu] = useState(`${userRole.toLowerCase()}-overview`);
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [unreadNotifications, setUnreadNotifications] = useState(false);
  const [lastNotificationId, setLastNotificationId] = useState(() => localStorage.getItem("last_notif_id") || "");

  const [adminStats, setAdminStats] = useState({
    totalStudents: 0,
    totalFaculty: 0,
    totalCourses: 0,
    totalDepartments: 0,
    recentActivities: []
  });

  React.useEffect(() => {
    fetchStats();
  }, [activeWorkspace]);

  React.useEffect(() => {
    const checkNotifications = async () => {
      if (!user) return;
      try {
        const role = user.role.toLowerCase();
        const res = await api.get(`/${role}/notifications`);
        if (res.data && res.data.length > 0) {
          const latestId = res.data[0]._id;
          setUnreadNotifications(latestId !== lastNotificationId);
        }
      } catch (err) {
        console.error("Failed to check notifications", err);
      }
    };
    checkNotifications();
    const interval = setInterval(checkNotifications, 30000); // Check every 30s
    return () => clearInterval(interval);
  }, [user, lastNotificationId]);

  const fetchStats = async () => {
    if (activeWorkspace === "Admin") {
      try {
        const res = await api.get('/admin/stats');
        setAdminStats(res.data);
      } catch (err) {
        console.error("Failed to fetch admin stats", err);
      }
    }
  };

  const markNotificationsAsRead = () => {
    setUnreadNotifications(false);
    // Fetch latest ID if we have notifications to mark as seen
    const role = user.role.toLowerCase();
    api.get(`/${role}/notifications`).then(res => {
      const data = res.data;
      if (data && data.length > 0) {
        const latestId = data[0]._id;
        setLastNotificationId(latestId);
        localStorage.setItem("last_notif_id", latestId);
      }
    }).catch(err => console.error("Error marking as read", err));
  };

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
      { id: "admin-overview", label: "Dashboard Overview", icon: <FaChartBar /> },
      { id: "admin-add-faculty", label: "Add Faculty", icon: <FaChalkboardTeacher /> },
      { id: "admin-add-student", label: "Add Student", icon: <FaUserGraduate /> },
      { id: "admin-add-course", label: "Add Course", icon: <FaBookOpen /> },
      { id: "admin-add-department", label: "Add Department", icon: <FaBuilding /> },
      { id: "admin-assign-subject", label: "Assign Subject", icon: <FaBook /> },
      { id: "admin-map-course", label: "Map Course", icon: <FaNetworkWired /> },
      { id: "admin-activity", label: "Faculty Activity", icon: <FaHistory /> },
      { id: "admin-notifications", label: "Notifications", icon: <FaBell /> },
      { id: "admin-reports", label: "Reports & Monitoring", icon: <FaChartBar /> },
      { id: "admin-security", label: "Access Control", icon: <FaUserShield /> },
      { id: "admin-settings", label: "Settings", icon: <FaCog /> }
    ];
    if (activeWorkspace === "Faculty") return [
      { id: "faculty-overview", label: "Dashboard", icon: <FaChartBar /> },
      { id: "faculty-upload-notes", label: "Upload Notes/Materials", icon: <FaBook /> },
      { id: "faculty-add-assignment", label: "Add Assignment", icon: <FaUpload /> },
      { id: "faculty-view-assignment", label: "View Assignment", icon: <FaUserCheck /> },
      { id: "faculty-post-announcement", label: "Post Announcement", icon: <FaBullhorn /> },
      { id: "faculty-notifications", label: "Notifications", icon: <FaBell /> },
      { id: "faculty-marks-entry", label: "Marks Entry", icon: <FaCheckCircle /> },
      { id: "faculty-communication", label: "Communication", icon: <FaComments /> },
      { id: "faculty-settings", label: "Settings", icon: <FaCog /> }
    ];
    return [
      { id: "student-overview", label: "Dashboard", icon: <FaChartBar /> },
      { id: "student-notifications", label: "Notifications", icon: <FaBell /> },
      { id: "student-materials", label: "View Notes/Materials", icon: <FaBookOpen /> },
      { id: "student-attendance", label: "View Attendance %", icon: <FaUserCheck /> },
      { id: "student-results", label: "View Results", icon: <FaChartBar /> },
      { id: "student-upload-assignment", label: "Upload Assignment", icon: <FaUpload /> },
      { id: "student-communication", label: "Communication", icon: <FaComments /> },
      { id: "student-settings", label: "Settings", icon: <FaCog /> }
    ];
  };

  // COMMON RENDERERS
  const renderCards = (title, cards) => {
    const filteredCards = cards.filter(card => 
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      card.desc.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="cards-section">
        <h2 className="section-title">{title} {searchQuery && <small style={{ fontSize: '14px', opacity: 0.6, fontWeight: 500 }}>(Filtering: "{searchQuery}")</small>}</h2>
        <div className="feature-cards-3-col">
          {filteredCards.length > 0 ? (
            filteredCards.map((card, index) => {
              const themeColor = card.color || '#4f46e5';
              return (
                <div
                  className="feature-card-modern"
                  key={index}
                  onClick={() => {
                    setSelectedFeature(card.title);
                    setSearchQuery("");
                  }}
                >
                  <div className="card-icon-modern">
                    {card.icon}
                  </div>
                  <div className="card-content-modern">
                    <h4>{card.title}</h4>
                    <p>{card.desc}</p>
                  </div>
                  <div className="card-hover-indicator" style={{ backgroundColor: themeColor }}></div>
                </div>
              );
            })
          ) : (
            <div className="no-search-results" style={{ gridColumn: 'span 3', textAlign: 'center', padding: '60px', background: 'rgba(248, 250, 252, 0.5)', borderRadius: '24px', border: '2px dashed #e2e8f0' }}>
              <FaSearch style={{ fontSize: '40px', color: '#94a3b8', marginBottom: '15px' }} />
              <h3 style={{ color: '#64748b', margin: 0 }}>No features match "{searchQuery}"</h3>
              <p style={{ color: '#94a3b8', marginTop: '10px' }}>Try a different search term or browse the sidebar.</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // 🔍 GLOBAL SEARCH LOGIC: Aggregate all features for searching
  const getSearchableFeatures = () => {
    let features = [];
    const baseMenu = getSidebarMenu();
    
    // Add primary menu items (excluding overview)
    baseMenu.forEach(item => {
      if (!item.id.includes("overview")) {
        features.push({ title: item.label, desc: `Navigate to ${item.label}`, icon: item.icon, id: item.id });
      }
    });

    // Add specific sub-features based on workspace
    if (activeWorkspace === "Admin") {
      features.push({ title: "Profile Settings", desc: "Update personal details", icon: <FaCog />, id: "admin-settings" });
      features.push({ title: "Change Password", desc: "Secure account", icon: <FaUserShield />, id: "admin-settings" });
    } else if (activeWorkspace === "Faculty") {
      features.push({ title: "Reply Doubts", desc: "Clear student doubts", icon: <FaComments />, id: "faculty-communication" });
      features.push({ title: "Group Chat", desc: "Faculty-Student discussion", icon: <FaUserFriends />, id: "faculty-communication" });
      features.push({ title: "Profile Settings", desc: "Update personal details", icon: <FaCog />, id: "faculty-settings" });
    } else if (activeWorkspace === "Student") {
      features.push({ title: "Ask Doubts", desc: "Ask questions to faculty", icon: <FaComments />, id: "student-communication" });
      features.push({ title: "Group Chat", desc: "Student discussion", icon: <FaUserFriends />, id: "student-communication" });
      features.push({ title: "Profile Settings", desc: "Update personal details", icon: <FaCog />, id: "student-settings" });
    }

    return features;
  };

  const renderSearchOverlay = () => {
    const allFeatures = getSearchableFeatures();
    const filteredSearch = allFeatures.filter(f => 
      f.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      f.desc.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="module-content fade-in">
        <div className="cards-section">
          <h2 className="section-title">Global Search Results <small style={{ fontSize: '14px', opacity: 0.6, fontWeight: 500 }}>(Finding: "{searchQuery}")</small></h2>
          <div className="feature-cards-3-col">
            {filteredSearch.length > 0 ? (
              filteredSearch.map((card, index) => {
                const themeColor = card.color || '#3b82f6';
                return (
                  <div
                    className="feature-card-modern"
                    key={index}
                    onClick={() => {
                      setActiveMenu(card.id);
                      setSelectedFeature(card.title);
                      setSearchQuery("");
                    }}
                  >
                    <div className="card-icon-modern">
                      {card.icon}
                    </div>
                    <div className="card-content-modern">
                      <h4>{card.title}</h4>
                      <p>{card.desc}</p>
                    </div>
                    <div className="card-hover-indicator" style={{ backgroundColor: themeColor }}></div>
                  </div>
                );
              })
            ) : (
              <div className="no-search-results" style={{ gridColumn: 'span 3', textAlign: 'center', padding: '80px', background: 'rgba(255, 255, 255, 0.4)', borderRadius: '24px', border: '2px dashed #cbd5e1' }}>
                <FaSearch style={{ fontSize: '40px', color: '#94a3b8', marginBottom: '15px' }} />
                <h3 style={{ color: '#64748b', margin: 0 }}>No results found for "{searchQuery}"</h3>
                <p style={{ color: '#94a3b8', marginTop: '10px' }}>Try searching for "Attendance", "Course", or "Doubt".</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // HELPER FOR STAT CARDS
  const renderStatCard = (label, value, icon, color) => (
    <div className="stat-box" style={{ background: '#f8fafc', borderLeft: `4px solid ${color}`, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', borderRadius: '12px' }}>
      <div className="stat-info">
        <p style={{ color: '#64748b', fontSize: '13px', textTransform: 'uppercase', fontWeight: 'bold' }}>{label}</p>
        <h3 style={{ color: color, fontSize: '28px', margin: '5px 0 0' }}>{value}</h3>
      </div>
      <div style={{ color: color, fontSize: '24px', opacity: 0.2 }}>{icon}</div>
    </div>
  );

  // ADMIN OVERVIEW MAIN PAGE
  const renderAdminOverview = () => {
    return (
      <div className="overview-page fade-in">
        <div className="hero-section" style={{ background: '#ffffff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', borderRadius: '15px' }}>
          <div className="hero-text">
            <h2>{getGreeting()}</h2>
            <h2 className="welcome-text" style={{ background: 'linear-gradient(90deg, #0ea5e9, #3b82f6)', WebkitBackgroundClip: 'text', color: 'transparent' }}>Welcome back, Admin Panel</h2>
          </div>
          <img src={heroImg} alt="hero" className="hero-img" style={{ mixBlendMode: 'multiply' }} />
        </div>

        <div className="summary-row" style={{ marginTop: '25px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          {renderStatCard("Total Students", adminStats.totalStudents || 0, <FaUserGraduate />, "#0ea5e9")}
          {renderStatCard("Total Faculty", adminStats.totalFaculty || 0, <FaChalkboardTeacher />, "#10b981")}
          {renderStatCard("Departments", adminStats.totalDepartments || 0, <FaBuilding />, "#8b5cf6")}
          {renderStatCard("Courses", adminStats.totalCourses || 0, <FaBookOpen />, "#f59e0b")}
        </div>

        {/* MAIN ANALYTICS ROW */}
        <div style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)', gap: '25px' }}>
          <div className="panel chart-panel" style={{ background: '#ffffff', borderRadius: '24px', padding: '30px', border: '1px solid #f1f5f9', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)' }}>
            <h3 className="panel-title" style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '18px' }}>📈</span> Performance Analytics (7 Days)
            </h3>
            <div style={{ height: '260px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={[
                  { name: 'Mon', logins: 120 }, { name: 'Tue', logins: 190 }, { name: 'Wed', logins: 150 },
                  { name: 'Thu', logins: 280 }, { name: 'Fri', logins: 310 }, { name: 'Sat', logins: 140 }, { name: 'Sun', logins: 110 }
                ]}>
                  <defs>
                    <linearGradient id="adminLogins" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ border: 'none', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                    itemStyle={{ fontWeight: 800, color: '#6366f1' }}
                  />
                  <Area type="monotone" dataKey="logins" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#adminLogins)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="panel chart-panel" style={{ background: '#ffffff', borderRadius: '24px', padding: '30px', border: '1px solid #f1f5f9', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)' }}>
            <h3 className="panel-title" style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '20px' }}>User Distribution</h3>
            <div style={{ height: '260px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[ { name: 'Students', value: 850 }, { name: 'Faculty', value: 120 }, { name: 'Admin', value: 30 } ]}
                    cx="50%" cy="50%" innerRadius={65} outerRadius={85} paddingAngle={8} dataKey="value"
                  >
                    <Cell fill="#6366f1" />
                    <Cell fill="#10b981" />
                    <Cell fill="#f59e0b" />
                  </Pie>
                  <Tooltip contentStyle={{ border: 'none', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                  <Legend iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="dashboard-grid-50" style={{ marginTop: '25px', display: 'block' }}>
          <div className="panel list-panel" style={{ background: '#ffffff', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)', borderRadius: '24px', border: '1px solid #f1f5f9' }}>
            <h3 className="panel-title" style={{ borderBottom: '1px solid #f1f5f9', padding: '25px', fontSize: '18px', fontWeight: 800, color: '#1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaHistory style={{ color: '#3b82f6' }} /> Recent System Activity
            </h3>
            <ul className="feed-list" style={{ padding: '0 25px 25px 25px' }}>
              {adminStats.recentActivities && adminStats.recentActivities.length > 0 ? (
                adminStats.recentActivities.map((act, index) => (
                  <li className="feed-item" key={index} style={{ borderBottom: '1px solid #f8fafc', padding: '18px 0', display: 'flex', gap: '15px' }}>
                    <div className="feed-icon" style={{ color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '10px', borderRadius: '12px' }}><FaCheckCircle /></div>
                    <div className="feed-text">
                      <h5 style={{ color: '#334155', fontSize: '15px', fontWeight: 700, margin: 0 }}>{act.text}</h5>
                      <small style={{ color: '#94a3b8', fontSize: '13px' }}>Recorded at: {act.time || new Date().toLocaleTimeString()}</small>
                    </div>
                  </li>
                ))
              ) : (
                <li style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>No recorded activities. Systems optimal.</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    );
  };

  // FACULTY OVERVIEW MAIN PAGE
  const renderFacultyOverview = () => {
    const assignmentPerfData = [
      { name: 'Assign 1', score: 88 },
      { name: 'Assign 2', score: 72 },
      { name: 'Assign 3', score: 95 },
      { name: 'Assign 4', score: 81 }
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
            <h3 className="panel-title">Assignment Performance</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={assignmentPerfData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#6366f1" radius={[4, 4, 0, 0]} />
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

        {/* Quick Actions Removed */}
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

        {/* Quick Actions Removed */}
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
            {userRole === "Admin" ? (
              <div className="workspace-select-wrapper">
                <FaNetworkWired className="workspace-icon" />
                <select
                  value={activeWorkspace}
                  onChange={(e) => {
                    const newWorkspace = e.target.value;
                    setActiveWorkspace(newWorkspace);
                    setActiveMenu(`${newWorkspace.toLowerCase()}-overview`);
                    setSelectedFeature("");
                    setSearchQuery(""); // Clear search to reset view
                  }}
                  className="workspace-select"
                >
                  <option value="Admin">Admin Workspace</option>
                  <option value="Faculty">Faculty Workspace</option>
                  <option value="Student">Student Workspace</option>
                </select>
              </div>
            ) : (
              <div className="workspace-label">
                <span className="workspace-icon-dot"></span>
                {activeWorkspace} Workspace
              </div>
            )}
          </div>
        </div>

        <div className="menu">
          {getSidebarMenu().map((item) => (
            <p
              key={item.id}
              className={`sidebar-item ${activeMenu === item.id ? "active-sidebar-item" : ""}`}
              onClick={() => {
                setActiveMenu(item.id);
                // Auto-trigger feature render if not clicking overview, settings, or communication
                setSelectedFeature(item.id.includes("overview") || item.id.includes("settings") || item.id.includes("communication") ? "" : item.label);
                if (item.id.includes("notifications")) markNotificationsAsRead();
              }}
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
            <div className="notification-wrapper" onClick={() => {
              if (activeWorkspace === "Admin") setSelectedFeature("Notifications");
              else if (activeWorkspace === "Student") setSelectedFeature("Notifications");
              else if (activeWorkspace === "Faculty") setSelectedFeature("Communication"); // Faculty view
              markNotificationsAsRead();
            }} style={{ cursor: 'pointer' }}>
              <FaBell className="header-bell-icon" />
              {unreadNotifications && <span className="notification-dot"></span>}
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

        {/* MAIN MODULE ROUTING: Search takes priority */}
        {searchQuery !== "" ? (
          renderSearchOverlay()
        ) : (
          <>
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
                {selectedFeature && (activeMenu.includes("communication") || activeMenu.includes("settings")) && (
                  <button
                    className="back-btn"
                    onClick={() => setSelectedFeature("")}
                  >
                    ← Back
                  </button>
                )}

                {/* ADMIN CONTENT */}
                {!selectedFeature && activeMenu === "admin-settings" && (
                  renderCards("Settings", [
                    { title: "Profile Settings", desc: "Update your personal details", icon: <FaCog /> },
                    { title: "Change Password", desc: "Secure your account", icon: <FaUserShield /> },
                    { title: "Notification Settings", desc: "Manage your alerts", icon: <FaBell /> },
                    { title: "Privacy Settings", desc: "Control your privacy preferences", icon: <FaUserShield /> }
                  ])
                )}

                {/* FACULTY CONTENT */}
                {!selectedFeature && activeMenu === "faculty-communication" &&
                  renderCards("Communication", [
                    { title: "Reply Doubts", desc: "Clear doubts", icon: <FaComments /> },
                    { title: "Group Chat", desc: "Group discussion", icon: <FaUserFriends /> }
                  ])
                }
                {!selectedFeature && activeMenu === "faculty-settings" && (
                  renderCards("Settings", [
                    { title: "Profile Settings", desc: "Update your personal details", icon: <FaCog /> },
                    { title: "Change Password", desc: "Secure your account", icon: <FaUserShield /> },
                    { title: "Notification Settings", desc: "Manage your alerts", icon: <FaBell /> },
                    { title: "Privacy Settings", desc: "Control your privacy preferences", icon: <FaUserShield /> }
                  ])
                )}

                {/* STUDENT CONTENT */}
                {!selectedFeature && activeMenu === "student-communication" &&
                  renderCards("Communication", [
                    { title: "Ask Doubts", desc: "Ask questions", icon: <FaComments /> },
                    { title: "Group Chat", desc: "Group discussion", icon: <FaUserFriends /> }
                  ])
                }
                {!selectedFeature && activeMenu === "student-settings" && (
                  renderCards("Settings", [
                    { title: "Profile Settings", desc: "Update your personal details", icon: <FaCog /> },
                    { title: "Change Password", desc: "Secure your account", icon: <FaUserShield /> },
                    { title: "Notification Settings", desc: "Manage your alerts", icon: <FaBell /> },
                    { title: "Privacy Settings", desc: "Control your privacy preferences", icon: <FaUserShield /> }
                  ])
                )}

                {/* RENDER ACTIVE FEATURE */}
                <div className="feature-render-area" style={{ flex: 1 }}>
                  {selectedFeature === "Add Faculty" && <AddFaculty />}
                  {selectedFeature === "Add Course" && <AddCourse />}
                  {selectedFeature === "Add Department" && <AssignDepartments />}
                  {selectedFeature === "Add Subject" && <AddSubject />}
                  {selectedFeature === "Assign Subject" && <AddSubject />}
                  {selectedFeature === "Map Course" && <ManageSubjects searchQuery={searchQuery} />}
                  {selectedFeature === "Add Student" && <AddStudent />}
                  {selectedFeature === "Notifications" && activeWorkspace === "Admin" && <NotificationModule searchQuery={searchQuery} />}
                  {selectedFeature === "Notifications" && activeWorkspace === "Student" && <StudentNotifications searchQuery={searchQuery} />}
                  {selectedFeature === "Notifications" && activeWorkspace === "Faculty" && <FacultyNotifications searchQuery={searchQuery} />}
                  {selectedFeature === "Reports & Monitoring" && <ReportsModule searchQuery={searchQuery} />}
                  {selectedFeature === "Access Control" && <AccessControlModule />}
                  {selectedFeature === "Upload Notes" && <UploadNotes />}
                  {selectedFeature === "Upload Notes/Materials" && <UploadNotes />}
                  {selectedFeature === "Post Assignment" && <PostAssignment />}
                  {selectedFeature === "Create Announcement" && <CreateAnnouncements />}
                  {selectedFeature === "Post Announcement" && <CreateAnnouncements />}
                  {selectedFeature === "View Students" && <ViewStudents />}
                  {selectedFeature === "View Assignments" && <Submissions />}
                  {selectedFeature === "View Assignment" && <Submissions />}
                  {selectedFeature === "Marks Entry" && <GiveMarks />}
                  {selectedFeature === "Reply Doubts" && <ReplyDoubts />}
                  {selectedFeature === "View Notes" && <ViewNotes />}
                  {selectedFeature === "View Notes/Materials" && <ViewNotes />}
                  {selectedFeature === "Download Materials" && <DownloadMaterials />}
                  {selectedFeature === "Student Submission" && <SubmitAssignment />}
                  {selectedFeature === "Upload Assignment" && <SubmitAssignment />}
                  {selectedFeature === "Ask Doubts" && <AskDoubts />}
                  {selectedFeature === "View Announcements" && <ViewAnnouncements />}
                  {selectedFeature === "Check Attendance" && <CheckAttendance />}
                  {selectedFeature === "View Results" && <StudentResults />}
                  {selectedFeature === "View Attendance %" && <ViewPercentage />}
                  {selectedFeature === "Task Management" && <TaskManagement />}
                  {selectedFeature === "Add Assignment" && <PostAssignment />}
                  {selectedFeature === "View Percentage" && <ViewPercentage />}
                  {selectedFeature === "Monthly Report" && <MonthlyReport />}
                  {selectedFeature === "Student Chat" && <StudentChat />}
                  {selectedFeature === "Group Chat" && <GroupChat />}
                  {selectedFeature === "Doubt Chat" && <DoubtChat />}
                  {selectedFeature === "Faculty Activity" && <FacultyActivity />}
                  {selectedFeature === "Profile Settings" && <ProfileSettings />}
                  {selectedFeature === "Change Password" && <ChangePassword />}
                  {selectedFeature === "Notification Settings" && <NotificationSettings />}
                  {selectedFeature === "Privacy Settings" && <PrivacySettings />}
                </div>
              </div>
            )}
          </>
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