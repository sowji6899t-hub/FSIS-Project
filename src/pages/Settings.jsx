import React, { useState } from "react";

function Settings() {
  // STATES
  const [name, setName] = useState("User");
  const [email, setEmail] = useState("user@gmail.com");

  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [theme, setTheme] = useState("Light");

  // FUNCTIONS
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
    <div className="content">
      <h2>Settings</h2>

      {/* PROFILE SETTINGS */}
      <div>
        <h3>Profile Settings</h3>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Name"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter Email"
        />
        <button onClick={updateProfile}>Update Profile</button>
      </div>

      <hr />

      {/* PASSWORD SETTINGS */}
      <div>
        <h3>Change Password</h3>
        <input
          type="password"
          placeholder="Old Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <button onClick={changePassword}>Change Password</button>
      </div>

      <hr />

      {/* THEME SETTINGS */}
      <div>
        <h3>Theme Settings</h3>
        <button onClick={() => changeTheme("Light")}>Light Mode</button>
        <button onClick={() => changeTheme("Dark")}>Dark Mode</button>

        <p>Current Theme: {theme}</p>
      </div>

    </div>
  );
}

export default Settings;