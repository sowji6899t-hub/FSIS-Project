import React, { useState } from 'react';
import { FaUserEdit } from 'react-icons/fa';
import './PremiumModules.css';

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
    <div className="premium-glass-card fade-in" style={{ maxWidth: '600px', margin: '0 0 20px', borderTop: '4px solid #3b82f6', boxSizing: 'border-box' }}>
      <h3 style={{ margin: '0 0 20px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FaUserEdit color="#3b82f6" /> Profile Information
      </h3>
      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="premium-input"
            style={{ margin: 0 }}
            required
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="premium-input"
            placeholder="your.email@example.com"
            style={{ margin: 0 }}
            required
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Phone Number</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="premium-input"
            placeholder="e.g. 123-456-7890"
            style={{ margin: 0 }}
          />
        </div>

        <div>
           <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Bio</label>
           <textarea
             value={bio}
             onChange={(e) => setBio(e.target.value)}
             className="premium-input"
             placeholder="Short bio about yourself..."
             style={{ margin: 0, minHeight: '80px', resize: 'vertical' }}
           />
        </div>

        <button type="submit" className="premium-btn" style={{ background: 'linear-gradient(135deg, #3b82f6, #0ea5e9)', padding: '12px', marginTop: '10px' }}>
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default ProfileSettings;
