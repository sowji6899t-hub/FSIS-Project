import React, { useState } from 'react';

function AccessControlModule() {
  const [usersList, setUsersList] = useState([
    { id: "101", name: "Ravi Kumar", role: "Student", status: "Active" },
    { id: "102", name: "Dr. Ananya", role: "Faculty", status: "Active" },
    { id: "103", name: "Arjun Singh", role: "Student", status: "Blocked" },
  ]);
  const [msg, setMsg] = useState("");

  const toggleUserStatus = (id) => {
    setUsersList(usersList.map((u) => 
      u.id === id ? { ...u, status: u.status === "Active" ? "Blocked" : "Active" } : u
    ));
    setMsg("User status updated successfully.");
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div className="module-section fade-in" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)'}}>
      <h2 style={{ background: 'linear-gradient(90deg, #0ea5e9, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '28px', margin: '0 0 5px 0' }}>
        Access Control & Security
      </h2>
      <p style={{ color: '#64748b', marginBottom: '25px' }}>Secure system data, manage permissions and block unauthorized users.</p>
      
      {msg && <div style={{ background: '#dcfce7', color: '#166534', padding: '12px 15px', borderRadius: '8px', marginBottom: '20px', borderLeft: '4px solid #22c55e', fontWeight: 500 }}>{msg}</div>}

      <h3 style={{ marginTop: '25px', color: '#334155' }}>User Access Management</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr>
            <th style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', color: '#475569', textAlign: 'left' }}>ID</th>
            <th style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', color: '#475569', textAlign: 'left' }}>Name</th>
            <th style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', color: '#475569', textAlign: 'left' }}>Role</th>
            <th style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', color: '#475569', textAlign: 'left' }}>Status</th>
            <th style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', color: '#475569', textAlign: 'left' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {usersList.map((user) => (
            <tr key={user.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '12px 15px' }}>{user.id}</td>
              <td style={{ padding: '12px 15px' }}>{user.name}</td>
              <td style={{ padding: '12px 15px' }}>{user.role}</td>
              <td style={{ padding: '12px 15px' }}>
                <span style={{ 
                  background: user.status === "Active" ? '#dcfce7' : '#fee2e2', 
                  color: user.status === "Active" ? '#166534' : '#b91c1c', 
                  padding: '4px 10px', 
                  borderRadius: '12px', 
                  fontSize: '12px', 
                  fontWeight: 600 
                }}>
                  {user.status}
                </span>
              </td>
              <td style={{ padding: '12px 15px' }}>
                <button 
                  style={{
                    padding: '6px 12px', border: 'none', borderRadius: '6px', fontSize: '13px', cursor: 'pointer', transition: '0.2s', fontWeight: 500,
                    background: user.status === "Active" ? '#fee2e2' : '#dcfce7',
                    color: user.status === "Active" ? '#ef4444' : '#22c55e'
                  }}
                  onClick={() => toggleUserStatus(user.id)}
                >
                  {user.status === "Active" ? "Block" : "Unblock"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AccessControlModule;
