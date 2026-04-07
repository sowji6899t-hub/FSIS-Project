import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Login from "./pages/Login";
import AdminLogin from "./pages/AdminLogin";
import FacultyLogin from "./pages/FacultyLogin";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SetupAccount from "./pages/SetupAccount";

import Chat from "./pages/Chat";
import Announcements from "./pages/Annoucements";
import Attendance from "./pages/Attendence";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

// 🔥 NEW IMPORTS
import AddFaculty from "./pages/AddFaculty";
import AddStudent from "./pages/AddStudent";
import AssignDepartments from "./pages/AssignDepartments";
import ManageSubjects from "./pages/ManageSubjects";
import ViewReports from "./pages/ViewReports";
import Activities from "./pages/Activities";

import UploadNotes from "./pages/UploadNotes";
import PostAssignment from "./pages/PostAssignment";
import Announcement from "./pages/CreateAnnouncements";
import ViewStudents from "./pages/ViewStudents";
import Submissions from "./pages/Submissions";
import GiveMarks from "./pages/GiveMarks";
import ReplyDoubts from "./pages/ReplyDoubts";

import ViewNotes from "./pages/ViewNotes";
import DownloadMaterials from "./pages/DownloadMaterials";
import SubmitAssignment from "./pages/SubmitAssingment";
import AskDoubts from "./pages/Askdoubts";
import ViewAnnouncements from "./pages/ViewAnnouncements";
import CheckAttendance from "./pages/CheckAttendance";
import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";


// 🔥 APP CONTENT
function AppContent() {
  const location = useLocation();

  // ✅ FIXED (without breaking your code)
  const hideLayout =
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/add-") ||
    location.pathname.startsWith("/assign-") ||
    location.pathname.startsWith("/subjects") ||
    location.pathname.startsWith("/view-reports") ||
    location.pathname.startsWith("/monitor-activities") ||
    location.pathname.startsWith("/upload-notes") ||
    location.pathname.startsWith("/post-assignment") ||
    location.pathname.startsWith("/announcement") ||
    location.pathname.startsWith("/view-student") ||
    location.pathname.startsWith("/submissions") ||
    location.pathname.startsWith("/give-marks") ||
    location.pathname.startsWith("/reply-doubts") ||
    location.pathname.startsWith("/view-notes") ||
    location.pathname.startsWith("/download-materials") ||
    location.pathname.startsWith("/submit-assignment") ||
    location.pathname.startsWith("/ask-doubts") ||
    location.pathname.startsWith("/view-announcements") ||
    location.pathname.startsWith("/check-attendance");

  return (
    <>
      {!hideLayout && <Header />}

      <Routes>
        {/* PUBLIC PAGES */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/faculty-login" element={<FacultyLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/setup-account" element={<SetupAccount />} />

        {/* DASHBOARD & PROTECTED ROUTES */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/chat" element={<Chat />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}


// 🔥 MAIN APP
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;