import React from "react";
import { BiBluetooth } from "react-icons/bi";
import { Link } from "react-router-dom";
function Header() {
  return (
    <header style={styles.header}>
      
      <div style={styles.headerRow}>
        
        {/* Left Side - Modern Unique Logo + Title */}
        <div style={styles.topSection}>
          <div style={styles.logoContainer}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
              alt="FSIS Logo"
              style={styles.logo}
            />
          </div>

          <h1 style={styles.title}>FSIS</h1>
        </div>

        {/* Right Side - Navigation */}
        <nav style={styles.nav}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/admin" style={styles.link}>Admin</Link>
          <Link to="/faculty" style={styles.link}>Faculty</Link>
          <Link to="/student" style={styles.link}>Student</Link>
          <Link to="/login" style={styles.loginButton}>Login</Link>
          <Link to="/register" style={styles.registerButton}>Register</Link>

        </nav>

      </div>
    </header>
  );
}

const styles = {
header: {
    background: "linear-gradient(to right, #2aea84, #00f2fe)",
    color: "white",
    padding: "15px 40px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.3)"
  },

  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  topSection: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  logoContainer: {
    width: "65px",
    height: "65px",
    borderRadius: "18px",
    background: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 6px 15px rgba(0,0,0,0.4)"
  },

  logo: {
    width: "38px",
    height: "38px"
  },

  title: {
    margin: 0,
    fontSize: "40px",
    fontWeight: "700",
    letterSpacing: "2px"
  },

  nav: {
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "22px"
  },
  loginButton: {
  backgroundColor: "#00c6ff",
  padding: "8px 16px",
  borderRadius: "20px",
  color: "white",
  textDecoration: "none",
  fontWeight: "600"
},

registerButton: {
  backgroundColor: "#00c6ff",
  padding: "8px 16px",
  borderRadius: "20px",
  color: "white",
  textDecoration: "none",
  fontWeight: "600"
}
};

export default Header;