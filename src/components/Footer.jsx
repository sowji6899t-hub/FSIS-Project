import React from "react";

function Footer() {
  return (
    <div className="footer">
      <div className="footer-content">

        {/* Title */}
        <h3 className="footer-title">
          Faculty - Student Interaction System
        </h3>

        <p className="footer-subtitle">
          MERN Stack Project
        </p>

        {/* Project Description */}
        <p className="footer-description">
          Faculty - Student Interaction System is a web-based application 
          developed using the MERN Stack (MongoDB, Express.js, React.js, Node.js). 
          It helps improve communication between faculty and students by providing 
          features like assignment management, attendance tracking, announcements, 
          and real-time chat.
        </p>

        {/* Key Features */}
        <div className="footer-features">
          <p><strong>Key Features:</strong></p>
          <ul>
            <li>Secure Login & Role-Based Access</li>
            <li>Assignment Upload & Submission</li>
            <li>Attendance Management</li>
            <li>Announcements & Notifications</li>
            <li>Faculty–Student Chat System</li>
          </ul>
        </div>

        {/* Links */}
        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/assignment">Assignments</a>
          <a href="/attendance">Attendance</a>
          <a href="/announcement">Announcements</a>
          <a href="/chat">Chat</a>
        </div>

        {/* Copyright */}
        <p className="copyright">
          © 2026 All Rights Reserved | Designed by Varalakshmi
        </p>

      </div>
    </div>
  );
}

export default Footer;