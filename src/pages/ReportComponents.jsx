import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import './SettingsModule.css';

export function AttendanceReport() {
  const [report, setReport] = useState("No report generated yet.");
  return (
    <div className="settings-panel">
      <h2>Generate Campus Attendance Report</h2>
      <button className="save-btn" onClick={() => setReport("✅ Campus wide attendance generated for 2026. Total Average Attendance: 87.4%.")}>Run Full Check</button>
      <div style={{ marginTop: "20px", padding: "15px", background: "#f1f5f9", borderRadius: "8px" }}>
        <p>{report}</p>
      </div>
    </div>
  );
}

export function AdmissionStatus() {
  const data = [
    { name: "Admitted", value: 350 },
    { name: "Pending", value: 80 },
    { name: "Rejected", value: 20 },
  ];
  const COLORS = ["#10b981", "#fbbf24", "#ef4444"];

  return (
    <div className="settings-panel">
      <h2>Admission Status 2026</h2>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={data} dataKey="value" outerRadius={90}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PerformanceReport() {
  const [course, setCourse] = useState("CS101");

  return (
    <div className="settings-panel">
      <h2>Student Performance Analytics</h2>
      <label>Select Course:</label>
      <select 
        value={course} 
        onChange={(e) => setCourse(e.target.value)}
        style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc", marginBottom: "20px" }}
      >
        <option value="CS101">CS101 - Intro to Programming</option>
        <option value="MA201">MA201 - Advanced Math</option>
      </select>
      <div style={{ padding: "20px", background: "#e0f2fe", borderRadius: "8px", borderLeft: "4px solid #0284c7" }}>
        <h4>Performance Summary for {course}</h4>
        <p>Highest Score: 98%</p>
        <p>Average Score: 76%</p>
        <p>Pass Rate: 91%</p>
      </div>
    </div>
  );
}

export function FacultyActivity() {
  return (
    <div className="settings-panel">
      <h2>Faculty Activity Log</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        <li style={{ padding: "10px", borderBottom: "1px solid #eee" }}>Dr. Smith submitted marks for CS101. (2 hrs ago)</li>
        <li style={{ padding: "10px", borderBottom: "1px solid #eee" }}>Prof. Allen uploaded "Assignment 3". (5 hrs ago)</li>
        <li style={{ padding: "10px" }}>Dr. Lee replied to Student Doubt. (1 day ago)</li>
      </ul>
    </div>
  );
}
