import React, { useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { FaChartLine, FaChartPie, FaChartBar, FaUserCheck, FaRunning, FaHistory } from 'react-icons/fa';
import './PremiumModules.css';

export function AttendanceReport() {
  const [report, setReport] = useState("No report generated yet.");
  return (
    <div className="premium-glass-card fade-in" style={{ maxWidth: '800px', borderTop: '4px solid #14b8a6', marginBottom: '30px' }}>
      <h3 style={{ margin: '0 0 20px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FaUserCheck color="#14b8a6" /> Generate Campus Attendance Report
      </h3>
      <button className="premium-btn" style={{ background: 'linear-gradient(135deg, #14b8a6, #2dd4bf)' }} onClick={() => setReport("✅ Campus wide attendance generated for 2026. Total Average Attendance: 87.4%.")}>Run Full Check</button>
      <div style={{ marginTop: "20px", padding: "15px", background: "#f0fdfa", borderRadius: "8px", borderLeft: '4px solid #14b8a6', color: '#0f766e', fontWeight: '500' }}>
        <p style={{ margin: 0 }}>{report}</p>
      </div>
    </div>
  );
}

export function AdmissionStatus() {
  const data = [
    { month: "Jan", percentage: 45 },
    { month: "Feb", percentage: 55 },
    { month: "Mar", percentage: 75 },
    { month: "Apr", percentage: 82 },
    { month: "May", percentage: 68 },
    { month: "Jun", percentage: 90 },
  ];

  return (
    <div className="premium-glass-card fade-in" style={{ maxWidth: '800px', borderTop: '4px solid #6366f1', marginBottom: '30px' }}>
      <h3 style={{ margin: '0 0 10px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FaChartBar color="#6366f1" /> Admission Percentage (Month-wise)
      </h3>
      <p style={{ color: '#64748b', marginBottom: '25px', fontSize: '14px' }}>Track monthly admission growth in the institution.</p>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 13 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 13 }} tickFormatter={(val) => `${val}%`} />
          <Tooltip
            cursor={{ fill: '#f1f5f9' }}
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
            formatter={(value) => [`${value}%`, 'Admission Rate']}
          />
          <Bar dataKey="percentage" fill="url(#colorUv)" radius={[6, 6, 0, 0]} name="Admission Rate" animationDuration={1500} />
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.9} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.8} />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PerformanceReport() {
  const [course, setCourse] = useState("");
  const [customCourse, setCustomCourse] = useState("");
  const [semester, setSemester] = useState("");
  const [showResults, setShowResults] = useState(false);

  const handleGenerate = () => {
    if (!course) return alert("Please select a course.");
    if (course === "Other" && !customCourse) return alert("Please type the custom course name.");
    if (!semester) return alert("Please select or enter a semester.");
    setShowResults(true);
  };

  const displayCourse = course === "Other" ? customCourse : course;

  return (
    <div className="premium-glass-card fade-in" style={{ maxWidth: '800px', borderTop: '4px solid #f43f5e', marginBottom: '30px' }}>
      <h3 style={{ margin: '0 0 25px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FaChartLine color="#f43f5e" /> Academic Performance Report
      </h3>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <div style={{ flex: 1, minWidth: '250px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Select Course</label>
          <select
            value={course}
            onChange={(e) => {
              setCourse(e.target.value);
              setShowResults(false);
            }}
            className="premium-input"
            style={{ margin: 0 }}
          >
            <option value="">-- Choose a Course --</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
            <option value="Electrical Engineering">Electrical Engineering</option>
            <option value="Business Administration">Business Administration</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {course === "Other" && (
          <div style={{ flex: 1, minWidth: '250px', animation: 'fadeIn 0.3s ease-in-out' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Type Course Name</label>
            <input
              type="text"
              placeholder="Enter custom course..."
              value={customCourse}
              onChange={(e) => {
                setCustomCourse(e.target.value);
                setShowResults(false);
              }}
              className="premium-input"
              style={{ margin: 0 }}
            />
          </div>
        )}

        <div style={{ flex: 1, minWidth: '250px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Semester</label>
          <select
            value={semester}
            onChange={(e) => {
              setSemester(e.target.value);
              setShowResults(false);
            }}
            className="premium-input"
            style={{ margin: 0 }}
          >
            <option value="">-- Select Semester --</option>
            <option value="1st">1st Semester</option>
            <option value="2nd">2nd Semester</option>
            <option value="3rd">3rd Semester</option>
            <option value="4th">4th Semester</option>
            <option value="5th">5th Semester</option>
            <option value="6th">6th Semester</option>
            <option value="7th">7th Semester</option>
            <option value="8th">8th Semester</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleGenerate}
        className="premium-btn"
        style={{ width: '100%', background: 'linear-gradient(135deg, #f43f5e, #fb7185)' }}
      >
        <FaChartPie /> Generate Performance Marks
      </button>

      {showResults && (
        <div className="fade-in" style={{ marginTop: "30px", padding: "25px", background: "#fff1f2", borderRadius: "12px", borderLeft: "5px solid #e11d48", boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#9f1239', borderBottom: '1px solid #fecdd3', paddingBottom: '10px' }}>
            Results Summary
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
            <div>
              <p style={{ margin: '0 0 5px 0', color: '#9f1239', fontWeight: 600 }}>Course</p>
              <p style={{ margin: 0, color: '#881337', fontSize: '15px' }}>{displayCourse}</p>
            </div>
            <div>
              <p style={{ margin: '0 0 5px 0', color: '#9f1239', fontWeight: 600 }}>Semester</p>
              <p style={{ margin: 0, color: '#881337', fontSize: '15px' }}>{semester}</p>
            </div>
          </div>
          <div style={{ background: 'white', padding: '15px', borderRadius: '8px', marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #fecdd3' }}>
            <span style={{ fontWeight: 600, color: '#4c0519' }}>Overall SGPA:</span>
            <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#e11d48' }}>8.45</span>
          </div>
          <div style={{ background: 'white', padding: '15px', borderRadius: '8px', marginTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #fecdd3' }}>
            <span style={{ fontWeight: 600, color: '#4c0519' }}>Status:</span>
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#e11d48' }}>PASS</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function FacultyActivity() {
  return (
    <div className="premium-glass-card fade-in" style={{ maxWidth: '800px', borderTop: '4px solid #8b5cf6', marginBottom: '30px' }}>
      <h3 style={{ margin: '0 0 20px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FaRunning color="#8b5cf6" /> Faculty Activity Log
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>

        <div style={{ padding: "15px", background: '#f8fafc', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '15px', border: '1px solid #e2e8f0' }}>
          <div style={{ background: '#ddd6fe', padding: '10px', borderRadius: '10px', color: '#7c3aed' }}><FaHistory size={20} /></div>
          <div>
            <p style={{ margin: '0 0 5px', color: '#0f172a', fontWeight: '600' }}>Dr. Smith submitted marks for CS101.</p>
            <p style={{ margin: 0, color: '#64748b', fontSize: '12px' }}>2 hours ago</p>
          </div>
        </div>

        <div style={{ padding: "15px", background: '#f8fafc', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '15px', border: '1px solid #e2e8f0' }}>
          <div style={{ background: '#ddd6fe', padding: '10px', borderRadius: '10px', color: '#7c3aed' }}><FaHistory size={20} /></div>
          <div>
            <p style={{ margin: '0 0 5px', color: '#0f172a', fontWeight: '600' }}>Prof. Allen uploaded "Assignment 3" for Web Development.</p>
            <p style={{ margin: 0, color: '#64748b', fontSize: '12px' }}>5 hours ago</p>
          </div>
        </div>

        <div style={{ padding: "15px", background: '#f8fafc', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '15px', border: '1px solid #e2e8f0' }}>
          <div style={{ background: '#ddd6fe', padding: '10px', borderRadius: '10px', color: '#7c3aed' }}><FaHistory size={20} /></div>
          <div>
            <p style={{ margin: '0 0 5px', color: '#0f172a', fontWeight: '600' }}>Dr. Lee replied to a Student Doubt regarding Database queries.</p>
            <p style={{ margin: 0, color: '#64748b', fontSize: '12px' }}>1 day ago</p>
          </div>
        </div>

      </div>
    </div>
  );
}
