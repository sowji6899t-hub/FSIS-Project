import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <div className="about-container">
       <h1><span>About</span></h1>
        <h2 className="about-title">
           <span>Faculty Student Interaction System</span>
        </h2>

        <p className="about-text">
          The Faculty Student Interaction System (FSIS) is a web-based
          platform developed to enhance communication and collaboration
          between faculty members and students. It provides a centralized
          system where students can interact with faculty, receive updates,
          and access important academic information.
        </p>

        <p className="about-text">
          Through this system, faculty members can share announcements,
          assignments, and study materials, while students can submit
          assignments, ask queries, and stay connected with academic
          activities. The system helps create a more organized and
          interactive learning environment.
        </p>

      </div>

      {/* FEATURES */}

      <div className="features-section">

        <h2>Key Features</h2>

        <div className="features-grid">

          <div className="feature-card">
            <h3>Communication</h3>
            <p>Improves communication between faculty and students.</p>
          </div>

          <div className="feature-card">
            <h3>Assignments</h3>
            <p>Faculty can upload assignments and students can submit them online.</p>
          </div>

          <div className="feature-card">
            <h3>Announcements</h3>
            <p>Important announcements can be shared instantly.</p>
          </div>

          <div className="feature-card">
            <h3>Secure System</h3>
            <p>Provides secure login and authentication.</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default About;