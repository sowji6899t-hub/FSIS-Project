import React from "react";
import { Link } from "react-router-dom";
import bgImage from "../assets/bg.jpg";
import "./Home.css";

function Home() {
  return (
    <div
      className="home-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="overlay">
        <div className="content">
          <h1>Faculty - Student Interaction System</h1>
          <p>Welcome to the Smart Learning Platform</p>

          <Link to="/dashboard" className="get-started-btn">
            Get Started →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;