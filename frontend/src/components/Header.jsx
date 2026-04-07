import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-row">

        {/* Left - Logo */}
        <Link to="/" className="header-left">
          <img src={logo} alt="FSIS Logo" className="header-logo" />
          <h1 className="header-title">FSIS Portal</h1>
        </Link>

        {/* Center - Navigation */}
        <nav className="header-nav">
          <Link to="/" className="header-link">Home</Link>
          <Link to="/about" className="header-link">About Us</Link>
          <Link to="/contact" className="header-link">Contact Us</Link>
          <Link to="/services" className="header-link">Services</Link>
          {(localStorage.getItem('token') || sessionStorage.getItem('token')) && (
            <Link to="/dashboard" className="header-link" style={{ fontWeight: 'bold', color: '#4f46e5' }}>Dashboard</Link>
          )}
        </nav>

        {/* Right - Auth Buttons */}
        <div className="header-auth">
          <Link to="/login" className="header-login-btn">Login</Link>
          <Link to="/register" className="header-register-btn">Register</Link>
        </div>

      </div>
    </header>
  );
}

export default Header;