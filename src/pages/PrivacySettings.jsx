import React, { useState } from 'react';
import './SettingsModule.css';

function PrivacySettings() {
  const [profileVisibility, setProfileVisibility] = useState(true);
  const [showEmail, setShowEmail] = useState(false);
  const [showActivity, setShowActivity] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    alert("Privacy settings updated successfully! 🛡️");
  };

  return (
    <div className="settings-panel">
      <h2>Privacy Settings</h2>
      <form onSubmit={handleSave} className="settings-form">

        <div className="setting-toggle">
          <span>Public Profile Visibility</span>
          <input
            type="checkbox"
            className="toggle-switch"
            checked={profileVisibility}
            onChange={(e) => setProfileVisibility(e.target.checked)}
          />
        </div>

        <div className="setting-toggle">
          <span>Show Email to other users</span>
          <input
            type="checkbox"
            className="toggle-switch"
            checked={showEmail}
            onChange={(e) => setShowEmail(e.target.checked)}
          />
        </div>

        <div className="setting-toggle">
          <span>Show my Activity Status</span>
          <input
            type="checkbox"
            className="toggle-switch"
            checked={showActivity}
            onChange={(e) => setShowActivity(e.target.checked)}
          />
        </div>

        <button type="submit" className="save-btn">Update Privacy</button>
      </form>
    </div>
  );
}

export default PrivacySettings;
