import React from "react";
import { Link } from "react-router-dom";
import heroImg from "../assets/hero.png";
import bg from "../assets/bg.jpg";   // 👈 background image import
import "./Home.css";

function Home() {
  return (
    <div
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        minHeight: "100vh"
      }}
    >

      {/* Hero Section */}
      <div className="home-container">
        
        <div className="home-left">

          <span className="tagline">
            Smart Digital Learning Platform
          </span>

          <h1>
            Improve Communication <br/>
            Between <span className="highlight">Faculty</span> & <span className="highlight">Students</span>
          </h1>

          <p>
            Faculty Student Interaction System helps students and faculty 
            communicate easily, manage assignments, share announcements 
            and improve academic collaboration.
          </p>

          {/* Buttons */}
          <div className="home-buttons">
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="register-btn">
              New User
            </Link>
          </div>

        </div>

        <div className="home-right">
          <img src={heroImg} alt="Student Learning" />
        </div>

      </div>

      {/* Benefits Section */}
      <div className="benefits-section">
        <h2>Benefits of Faculty - Student Interaction System</h2>

        <div className="benefits">

          <div className="benefit-card">
            <h3>Easy Communication</h3>
            <p>
              Students can easily communicate with faculty to clarify doubts 
              and discuss academic topics anytime.
            </p>
          </div>

          <div className="benefit-card">
            <h3>Assignment Management</h3>
            <p>
              Faculty can upload assignments and students can submit them 
              online in a simple and organized way.
            </p>
          </div>

          <div className="benefit-card">
            <h3>Announcements</h3>
            <p>
              Important academic updates and announcements can be shared 
              quickly with all students.
            </p>
          </div>

          <div className="benefit-card">
            <h3>Better Learning</h3>
            <p>
              This system improves interaction between faculty and students 
              and creates a better learning environment.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;