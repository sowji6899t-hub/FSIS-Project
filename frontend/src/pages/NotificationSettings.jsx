import React, { useState } from 'react';
import { FaBell } from 'react-icons/fa';
import './PremiumModules.css';

function NotificationSettings() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    alert("Notification preferences saved successfully! 🔔");
  };

  return (
    <div className="premium-glass-card fade-in" style={{ maxWidth: '600px', margin: '0 0 20px', borderTop: '4px solid #f59e0b', boxSizing: 'border-box' }}>
      <h3 style={{ margin: '0 0 20px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FaBell color="#f59e0b" /> Notification Preferences
      </h3>
      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
          <span style={{ fontWeight: '600', color: '#475569', fontSize: '15px' }}>Email Notifications</span>
          <input
            type="checkbox"
            style={{ transform: 'scale(1.5)', cursor: 'pointer', accentColor: '#f59e0b' }}
            checked={emailAlerts}
            onChange={(e) => setEmailAlerts(e.target.checked)}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
          <span style={{ fontWeight: '600', color: '#475569', fontSize: '15px' }}>SMS Alerts</span>
          <input
            type="checkbox"
            style={{ transform: 'scale(1.5)', cursor: 'pointer', accentColor: '#f59e0b' }}
            checked={smsAlerts}
            onChange={(e) => setSmsAlerts(e.target.checked)}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
          <span style={{ fontWeight: '600', color: '#475569', fontSize: '15px' }}>Browser Push Notifications</span>
          <input
            type="checkbox"
            style={{ transform: 'scale(1.5)', cursor: 'pointer', accentColor: '#f59e0b' }}
            checked={pushNotifications}
            onChange={(e) => setPushNotifications(e.target.checked)}
          />
        </div>

        <button type="submit" className="premium-btn" style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)', padding: '12px', marginTop: '10px' }}>
          Save Preferences
        </button>
      </form>
    </div>
  );
}

export default NotificationSettings;
