import React, { useState } from 'react';
import './SettingsModule.css';

function NotificationSettings() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    alert("Notification preferences saved successfully! 🔔");
  };

  return (
    <div className="settings-panel">
      <h2>Notification Settings</h2>
      <form onSubmit={handleSave} className="settings-form">

        <div className="setting-toggle">
          <span>Email Notifications</span>
          <input
            type="checkbox"
            className="toggle-switch"
            checked={emailAlerts}
            onChange={(e) => setEmailAlerts(e.target.checked)}
          />
        </div>

        <div className="setting-toggle">
          <span>SMS Alerts</span>
          <input
            type="checkbox"
            className="toggle-switch"
            checked={smsAlerts}
            onChange={(e) => setSmsAlerts(e.target.checked)}
          />
        </div>

        <div className="setting-toggle">
          <span>Browser Push Notifications</span>
          <input
            type="checkbox"
            className="toggle-switch"
            checked={pushNotifications}
            onChange={(e) => setPushNotifications(e.target.checked)}
          />
        </div>

        <button type="submit" className="save-btn">Save Preferences</button>
      </form>
    </div>
  );
}

export default NotificationSettings;
