import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Login from "./pages/Login";
import FacultyLogin from "./pages/FacultyLogin";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import Admin from "./pages/Admin";
import Faculty from "./pages/Faculty";
import Student from "./pages/Student";
import Assignment from "./pages/Assigment";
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
        <Route path="/faculty-login" element={<FacultyLogin />} />
        <Route path="/register" element={<Register />} />

        {/* DASHBOARD & PROTECTED ROUTES */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />

          {/* MODULE MAIN PAGES */}
          <Route path="/admin" element={<Admin />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/student" element={<Student />} />
          <Route path="/assignment" element={<Assignment />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />

          {/* 🔥 ADMIN FEATURES */}
          <Route path="/add-faculty" element={<AddFaculty />} />
          <Route path="/add-student" element={<AddStudent />} />
          <Route path="/assign-dept" element={<AssignDepartments />} />
          <Route path="/subjects" element={<ManageSubjects />} />
          <Route path="/view-reports" element={<ViewReports />} />
          <Route path="/monitor-activities" element={<Activities />} />

          {/* 🔥 FACULTY FEATURES */}
          <Route path="/upload-notes" element={<Faculty />} />
          <Route path="/post-assignment" element={<Faculty />} />
          <Route path="/announcement" element={<Faculty />} />
          <Route path="/viewstudents" element={<Faculty />} />
          <Route path="/checksubmissions" element={<Faculty />} />
          <Route path="/givemarks" element={<Faculty />} />
          <Route path="/replydoubts" element={<Faculty />} />

          {/* 🔥 STUDENT FEATURES */}
          <Route path="/view-notes" element={<Student />} />
          <Route path="/download" element={<Student />} />
          <Route path="/submit-assignment" element={<Student />} />
          <Route path="/ask-doubt" element={<Student />} />
          <Route path="/view-announcements" element={<Student />} />
          <Route path="/check-attendance" element={<Student />} />

          {/* 🔥 ASSIGNMENT FEATURES */}
          <Route path="/task" element={<Assignment />} />
          <Route path="/upload-assignment" element={<Assignment />} />
          <Route path="/deadline" element={<Assignment />} />
          <Route path="/submit-files" element={<Assignment />} />
          <Route path="/review" element={<Assignment />} />
          <Route path="/marks-entry" element={<Assignment />} />

          {/* 🔥 ATTENDANCE FEATURES */}
          <Route path="/attendance-percentage" element={<Attendance />} />
          <Route path="/monthly-report" element={<Attendance />} />

          {/* 🔥 CHAT FEATURES */}
          <Route path="/chat-student" element={<Chat />} />
          <Route path="/group-chat" element={<Chat />} />
          <Route path="/doubt-chat" element={<Chat />} />

          {/* 🔥 ANNOUNCEMENTS FEATURES */}
          <Route path="/exam" element={<Announcements />} />
          <Route path="/holiday" element={<Announcements />} />
          <Route path="/circulars" element={<Announcements />} />
          <Route path="/updates" element={<Announcements />} />

          {/* 🔥 REPORTS FEATURES */}
          <Route path="/submission-status" element={<Reports />} />
          <Route path="/performance" element={<Reports />} />
          <Route path="/attendance-report" element={<Reports />} />
          <Route path="/faculty-activity" element={<Reports />} />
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