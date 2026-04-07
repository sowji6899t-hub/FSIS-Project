import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      {/* 🚀 CENTERED HERO SECTION */}
      <div className="footer-hero">
        <h2 className="footer-title">FSIS GLOBAL</h2>
        <span className="footer-subtitle">Redefining the Academic Experience</span>
        <p className="footer-description">
          A world-class ecosystem empowering the next generation of scholars through seamless digital interaction, 
          real-time collaboration, and intelligent resource management.
        </p>
      </div>

      {/* 🔮 MULTI-COL RADIANT GRID */}
      <div className="footer-grid-three-col">
        
        {/* Navigation Section */}
        <div className="footer-section nav-column">
          <h3>Portal Navigation</h3>
          <ul>
            <li><a href="/">Global Home</a></li>
            <li><a href="/about">Our Visionary Journey</a></li>
            <li><a href="/assignment">Academic Innovation Hub</a></li>
            <li><a href="/attendance">Presence Analytics</a></li>
            <li><a href="/announcement">Global Broadcasts</a></li>
            <li><a href="/chat">Collaborative Networks</a></li>
          </ul>
        </div>

        {/* Core Modules Section */}
        <div className="footer-section module-column">
          <h3>Core Ecosystem</h3>
          <ul>
            <li><a href="/assignment">Secure Neural Identity</a></li>
            <li><a href="/assignment">Dynamic Portfolios</a></li>
            <li><a href="/attendance">Intelligent Metrics</a></li>
            <li><a href="/announcement">Priority Pulse Alerts</a></li>
            <li><a href="/chat">Knowledge Exchange</a></li>
            <li><a href="/reports">Strategic Reports</a></li>
          </ul>
        </div>

        {/* Connect Section */}
        <div className="footer-section connect-column">
          <h3>Global Concierge</h3>
          <div className="contact-details">
            <p><strong>Email:</strong> concierge@fsis.global</p>
            <p><strong>Hotline:</strong> +1 (888) SCHOLAR-HQ</p>
            <p><strong>Location:</strong> Innovation District, Silicon Valley</p>
          </div>
          <div className="footer-socials">
            <a href="#" className="social-icon li" aria-label="LinkedIn">Li</a>
            <a href="#" className="social-icon x" aria-label="Twitter">X</a>
            <a href="#" className="social-icon git" aria-label="GitHub">Git</a>
          </div>
        </div>

      </div>

      {/* 📝 BOTTOM BAR */}
      <div className="footer-bottom">
        <p className="copyright">
          © {new Date().getFullYear()} FSIS Global. Artisanally Crafted for Excellence.
        </p>
        <p className="design-credit">Designed by Varalakshmi</p>
      </div>
    </footer>
  );
}

export default Footer;