import React, { useState } from 'react';
import './SettingsModule.css';

function ProfileSettings() {
  const [name, setName] = useState('User');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    alert("Profile settings updated successfully! ✅");
  };

  return (
    <div className="settings-panel">
      <h2>Profile Settings</h2>
      <form onSubmit={handleSave} className="settings-form">
        <label>Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your.email@example.com"
          required
        />

        <label>Phone Number</label>
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. 123-456-7890"
        />

        <label>Bio</label>
        <input
          type="text"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Short bio about yourself..."
        />

        <button type="submit" className="save-btn">Save Changes</button>
      </form>
    </div>
  );
}

export default ProfileSettings;
