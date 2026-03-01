import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";   // 👈 Add this
import Dashboard from "./components/Dashboard";
import Admin from "./components/Admin";
import Faculty from "./components/Faculty";
import Student from "./components/Student";
import Assignment from "./components/Assignment";
import Chat from "./components/Chat";
import Announcement from "./components/Announcement";
import FileUpload from "./components/FileUpload";
import Attendance from "./components/Attendence";
import Reports from "./components/Reports";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />

    
      {/* Routes */}
      <Routes>
      
        <Route path="/" element={<Home />} />   {/* 👈 Home page */}
        <Route path="/login" element={<Login />} />   {/* 👈 Login add */}
        <Route path="/register" element={<Register />} /> {/* 👈 Register add */}

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/student" element={<Student />} />
        <Route path="/assignment" element={<Assignment />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/announcement" element={<Announcement />} />
        <Route path="/upload" element={<FileUpload />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;