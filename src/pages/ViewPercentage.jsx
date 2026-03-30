import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import './SettingsModule.css';

function ViewPercentage() {
  const attendanceData = [
    { subject: 'Math', percentage: 85 },
    { subject: 'Physics', percentage: 90 },
    { subject: 'Computer Sci', percentage: 70 },
    { subject: 'English', percentage: 95 },
  ];

  return (
    <div className="settings-panel">
      <h2>Overall Attendance Percentage</h2>
      <div style={{ marginTop: "20px" }}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={attendanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="subject" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="percentage" fill="#53a9d8" name="Attendance %" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <p style={{ fontSize: "18px", fontWeight: "bold", color: "#333" }}>You are eligible for exams! ✅</p>
      </div>
    </div>
  );
}

export default ViewPercentage;
