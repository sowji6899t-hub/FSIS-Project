import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

function ReportsModule() {
  const [msg, setMsg] = useState("");

  const activityData = [
    { name: 'Mon', logins: 120 },
    { name: 'Tue', logins: 190 },
    { name: 'Wed', logins: 150 },
    { name: 'Thu', logins: 280 },
    { name: 'Fri', logins: 310 },
    { name: 'Sat', logins: 140 },
    { name: 'Sun', logins: 110 }
  ];

  const distributionData = [
    { name: 'Students', value: 850 },
    { name: 'Faculty', value: 120 },
    { name: 'Admin', value: 30 }
  ];

  const COLORS = ['#6366f1', '#10b981', '#f59e0b'];

  const handleDownload = (type) => {
    setMsg(`Generating ${type} Report...`);
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div className="module-section fade-in" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
      <h2 style={{ background: 'linear-gradient(90deg, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '28px', margin: '0 0 5px 0', fontWeight: 800 }}>
        Analytics & Monitoring
      </h2>
      <p style={{ color: '#64748b', marginBottom: '25px', fontWeight: 500 }}>Real-time data visualization and performance metrics.</p>

      {/* Analytics Overview Section */}
      <h3 style={{ marginBottom: '20px', color: '#1e293b', fontSize: '18px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ padding: '8px', background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1', borderRadius: '10px', fontSize: '14px' }}>📊</span> System Activity Analytics
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px', marginBottom: '35px' }}>
        <div style={{ padding: '25px', background: '#ffffff', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)', border: '1px solid #f1f5f9' }}>
          <h4 style={{ margin: '0 0 20px 0', color: '#475569', fontSize: '15px', fontWeight: 600 }}>Login Activity Trend (7 Days)</h4>
          <div style={{ height: '220px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="colorLogins" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ background: '#fff', border: 'none', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                  itemStyle={{ fontWeight: 700, color: '#6366f1' }}
                />
                <Area type="monotone" dataKey="logins" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorLogins)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ padding: '25px', background: '#ffffff', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)', border: '1px solid #f1f5f9' }}>
          <h4 style={{ margin: '0 0 20px 0', color: '#475569', fontSize: '15px', fontWeight: 600 }}>User Role Distribution</h4>
          <div style={{ height: '220px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: '#fff', border: 'none', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <div style={{ flex: 1, padding: '20px', background: '#f0f9ff', borderRadius: '10px', borderLeft: '4px solid #0ea5e9', textAlign: 'center' }}>
          <h4 style={{ margin: '0', color: '#475569', fontWeight: 500, textTransform: 'uppercase', fontSize: '13px' }}>System Uptime</h4>
          <h2 style={{ margin: '10px 0 0', color: '#0284c7', fontSize: '32px', fontWeight: 700 }}>99.9%</h2>
        </div>
        <div style={{ flex: 1, padding: '20px', background: '#f0f9ff', borderRadius: '10px', borderLeft: '4px solid #0ea5e9', textAlign: 'center' }}>
          <h4 style={{ margin: '0', color: '#475569', fontWeight: 500, textTransform: 'uppercase', fontSize: '13px' }}>Logins Today</h4>
          <h2 style={{ margin: '10px 0 0', color: '#0284c7', fontSize: '32px', fontWeight: 700 }}>324</h2>
        </div>
        <div style={{ flex: 1, padding: '20px', background: '#f0f9ff', borderRadius: '10px', borderLeft: '4px solid #0ea5e9', textAlign: 'center' }}>
          <h4 style={{ margin: '0', color: '#475569', fontWeight: 500, textTransform: 'uppercase', fontSize: '13px' }}>Active Users</h4>
          <h2 style={{ margin: '10px 0 0', color: '#0284c7', fontSize: '32px', fontWeight: 700 }}>86</h2>
        </div>
      </div>

      <h3 style={{ marginTop: '25px', color: '#334155' }}>Generate Reports</h3>
      <div style={{ display: 'flex', gap: '15px' }}>
        <button onClick={() => handleDownload("Attendance")} style={{ flex: 1, background: '#10b981', color: 'white', padding: '12px 24px', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>
          Download Attendance Report
        </button>
        <button onClick={() => handleDownload("Marks & Performance")} style={{ flex: 1, background: '#8b5cf6', color: 'white', padding: '12px 24px', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>
          Download Marks & Performance Report
        </button>
      </div>
      {msg && <div style={{ background: '#dcfce7', color: '#166534', padding: '12px 15px', borderRadius: '8px', marginTop: '15px', borderLeft: '4px solid #22c55e', fontWeight: 500 }}>{msg}</div>}

      <h3 style={{ marginTop: '25px', color: '#334155' }}>Recent Login Activities</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr>
            <th style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', color: '#475569', textAlign: 'left' }}>User</th>
            <th style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', color: '#475569', textAlign: 'left' }}>Role</th>
            <th style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', color: '#475569', textAlign: 'left' }}>Time</th>
            <th style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', color: '#475569', textAlign: 'left' }}>IP Address</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>Dr. Smith</td><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>Faculty</td><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>10:45 AM</td><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>192.168.1.4</td></tr>
          <tr><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>Ravi K.</td><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>Student</td><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>11:02 AM</td><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>192.168.1.12</td></tr>
          <tr><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>Admin Root</td><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>Admin</td><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>11:30 AM</td><td style={{ padding: '12px 15px', borderBottom: '1px solid #e2e8f0' }}>127.0.0.1</td></tr>
        </tbody>
      </table>
    </div>
  );
}

export default ReportsModule;
