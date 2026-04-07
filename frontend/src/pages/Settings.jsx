import React, { useState } from "react";
import { FaUserEdit, FaLock, FaPalette, FaCog } from "react-icons/fa";
import './PremiumModules.css';

function Settings() {
  const [name, setName] = useState("User");
  const [email, setEmail] = useState("user@gmail.com");

  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [theme, setTheme] = useState("Light");

  const updateProfile = () => {
    alert("Profile Updated!");
  };

  const changePassword = () => {
    if (password === "" || newPassword === "") return;
    alert("Password Changed!");
    setPassword("");
    setNewPassword("");
  };

  const changeTheme = (mode) => {
    setTheme(mode);
    alert("Theme changed to " + mode);
  };

  return (
    <div className="premium-wrapper fade-in" style={{ maxWidth: '800px' }}>
      <div className="premium-header" style={{ marginBottom: '30px' }}>
        <h2><FaCog style={{ color: '#8b5cf6' }} /> Application Settings</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', alignItems: 'center' }}>
        
        {/* PROFILE SETTINGS */}
        <div className="premium-glass-card" style={{ width: '100%', maxWidth: '500px', borderTop: '4px solid #3b82f6', boxSizing: 'border-box' }}>
          <h3 style={{ margin: '0 0 15px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaUserEdit color="#3b82f6" /> Profile Details
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="premium-input"
                style={{ margin: 0 }}
                placeholder="Enter Name"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="premium-input"
                style={{ margin: 0 }}
                placeholder="Enter Email"
              />
            </div>
            <button 
              onClick={updateProfile} 
              className="premium-btn"
              style={{ padding: '12px', background: 'linear-gradient(135deg, #3b82f6, #0ea5e9)' }}
            >
              Update Profile
            </button>
          </div>
        </div>

        {/* PASSWORD SETTINGS */}
        <div className="premium-glass-card" style={{ width: '100%', maxWidth: '500px', borderTop: '4px solid #ef4444', boxSizing: 'border-box' }}>
          <h3 style={{ margin: '0 0 15px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaLock color="#ef4444" /> Security
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Current Password</label>
              <input
                type="password"
                placeholder="Old Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="premium-input"
                style={{ margin: 0 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>New Password</label>
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="premium-input"
                style={{ margin: 0 }}
              />
            </div>
            <button 
              onClick={changePassword} 
              className="premium-btn"
              style={{ padding: '12px', background: 'linear-gradient(135deg, #ef4444, #f97316)' }}
            >
              Change Password
            </button>
          </div>
        </div>

        {/* THEME SETTINGS */}
        <div className="premium-glass-card" style={{ width: '100%', maxWidth: '500px', borderTop: '4px solid #8b5cf6', boxSizing: 'border-box' }}>
          <h3 style={{ margin: '0 0 15px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaPalette color="#8b5cf6" /> Visual Theme
          </h3>
          <p style={{ margin: '0 0 15px', color: '#64748b', fontSize: '14px' }}>Current Theme: <strong>{theme}</strong></p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <button 
              onClick={() => changeTheme("Light")}
              className="premium-btn"
              style={{ flex: 1, padding: '12px', background: 'linear-gradient(135deg, #f8fafc, #cbd5e1)', color: '#1e293b' }}
            >
              Light Mode
            </button>
            <button 
              onClick={() => changeTheme("Dark")}
              className="premium-btn"
              style={{ flex: 1, padding: '12px', background: 'linear-gradient(135deg, #1e293b, #0f172a)' }}
            >
              Dark Mode
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Settings;