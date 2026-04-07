import React, { useState } from 'react';
import { FaShieldAlt } from 'react-icons/fa';
import './PremiumModules.css';

function PrivacySettings() {
  const [profileVisibility, setProfileVisibility] = useState(true);
  const [showEmail, setShowEmail] = useState(false);
  const [showActivity, setShowActivity] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    alert("Privacy settings updated successfully! 🛡️");
  };

  return (
    <div className="premium-glass-card fade-in" style={{ maxWidth: '600px', margin: '0 0 20px', borderTop: '4px solid #10b981', boxSizing: 'border-box' }}>
      <h3 style={{ margin: '0 0 20px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FaShieldAlt color="#10b981" /> Privacy Settings
      </h3>
      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
          <span style={{ fontWeight: '600', color: '#475569', fontSize: '15px' }}>Public Profile Visibility</span>
          <input
            type="checkbox"
            style={{ transform: 'scale(1.5)', cursor: 'pointer', accentColor: '#10b981' }}
            checked={profileVisibility}
            onChange={(e) => setProfileVisibility(e.target.checked)}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
          <span style={{ fontWeight: '600', color: '#475569', fontSize: '15px' }}>Show Email to other users</span>
          <input
            type="checkbox"
            style={{ transform: 'scale(1.5)', cursor: 'pointer', accentColor: '#10b981' }}
            checked={showEmail}
            onChange={(e) => setShowEmail(e.target.checked)}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
          <span style={{ fontWeight: '600', color: '#475569', fontSize: '15px' }}>Show my Activity Status</span>
          <input
            type="checkbox"
            style={{ transform: 'scale(1.5)', cursor: 'pointer', accentColor: '#10b981' }}
            checked={showActivity}
            onChange={(e) => setShowActivity(e.target.checked)}
          />
        </div>

        <button type="submit" className="premium-btn" style={{ background: 'linear-gradient(135deg, #10b981, #34d399)', padding: '12px', marginTop: '10px' }}>
          Update Privacy
        </button>
      </form>
    </div>
  );
}

export default PrivacySettings;
