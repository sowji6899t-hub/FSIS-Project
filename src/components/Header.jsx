import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.headerRow}>

        {/* Logo + Title */}
        <div style={styles.topSection}>
          <img src={logo} alt="FSIS Logo" style={styles.logo} />
          <h1 style={styles.title}>FSIS Portal</h1>
        </div>

        {/* Navigation */}
        <nav style={styles.nav}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/about" style={styles.link}>About</Link>
         <Link to="/Contact" style={styles.link}>Contact Us</Link> 
          <Link to="/services" style={styles.link}>Services</Link>
          <Link to="/login" style={styles.loginButton}>Login</Link>
          <Link to="/register" style={styles.registerButton}>Register</Link>
        </nav>

      </div>
    </header>
  );
}

const styles = {

  /* Full Header Glow */
  header: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    color: "white",
    padding: "8px 40px",
    boxShadow: "0 0 20px #764ba2, 0 0 40px #667eea"
  },

  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  topSection: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },

  logo: {
    width: "65px",
    height: "65px",
    borderRadius: "50%",
    objectFit: "cover",
    boxShadow: "0 0 15px white"
  },

  title: {
    margin: 0,
    fontSize: "26px",
    fontWeight: "700",
    letterSpacing: "1px"
  },

  nav: {
    display: "flex",
    alignItems: "center",
    gap: "18px"
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: "500"
  },

  loginButton: {
    backgroundColor: "#00c6ff",
    padding: "6px 16px",
    borderRadius: "20px",
    color: "white",
    textDecoration: "none",
    fontWeight: "600"
  },

  registerButton: {
    backgroundColor: "#ff4b2b",
    padding: "6px 16px",
    borderRadius: "20px",
    color: "white",
    textDecoration: "none",
    fontWeight: "600"
  }

};

export default Header;