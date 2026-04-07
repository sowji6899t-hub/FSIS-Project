import React, { useState } from 'react';
import { FaGraduationCap, FaTrophy, FaChartLine, FaCheckCircle, FaTimesCircle, FaChevronDown, FaLink, FaIdBadge, FaLock, FaSignInAlt, FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa';
import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar, PieChart, Pie, Cell } from 'recharts';
import './PremiumModules.css';
import './Login.css'; // Importing exactly to match the Login page design

const StudentResults = () => {
  const [semester, setSemester] = useState("Semester 6");
  const [examType, setExamType] = useState("Mid-1");

  // New states for the verification flow
  const [resultsLink, setResultsLink] = useState("");
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSemesterChange = (e) => {
    setSemester(e.target.value);
    resetVerification();
  }

  const handleExamTypeChange = (e) => {
    setExamType(e.target.value);
    resetVerification();
  }

  const resetVerification = () => {
    setIsVerified(false);
    setResultsLink("");
    setStudentId("");
    setPassword("");
  }

  const handleVerificationSubmit = (e) => {
    e.preventDefault();
    if (resultsLink && studentId && password) {
      setIsVerified(true);
    } else {
      alert("Please fill in all the details.");
    }
  }

  // Mock Result Data
  const resultsData = {
    "Semester 6": {
      "Mid-1": {
        sgpa: 8.65, cgpa: 8.20, status: "PASS", creditsEarned: 24, totalCredits: 24,
        subjects: [
          { name: "Compiler Design", code: "CS601", credits: 4, grade: "A+", marks: 92 },
          { name: "Web Technologies", code: "CS602", credits: 4, grade: "A", marks: 85 },
          { name: "Machine Learning", code: "CS603", credits: 4, grade: "B+", marks: 78 },
          { name: "Computer Networks", code: "CS604", credits: 4, grade: "A+", marks: 95 },
          { name: "Software Engineering", code: "CS605", credits: 3, grade: "A", marks: 81 },
          { name: "Machine Learning Lab", code: "CS606L", credits: 2, grade: "A+", marks: 96 },
          { name: "Web Technologies Lab", code: "CS607L", credits: 3, grade: "A+", marks: 98 },
        ],
        performance: [
          { type: "Theory", percentage: 86 },
          { type: "Practical", percentage: 97 },
          { type: "Internal", percentage: 89 }
        ]
      },
      "Mid-2": {
        sgpa: 8.90, cgpa: 8.25, status: "PASS", creditsEarned: 24, totalCredits: 24,
        subjects: [
          { name: "Compiler Design", code: "CS601", credits: 4, grade: "A+", marks: 94 },
          { name: "Web Technologies", code: "CS602", credits: 4, grade: "A+", marks: 90 },
        ],
        performance: [
          { type: "Theory", percentage: 90 },
          { type: "Practical", percentage: 97 },
          { type: "Internal", percentage: 89 }
        ]
      }
    },
    "Semester 5": {
      "Mid-1": {
        sgpa: 9.10, cgpa: 8.10, status: "PASS", creditsEarned: 22, totalCredits: 22,
        subjects: [
          { name: "Database Systems", code: "CS501", credits: 4, grade: "A+", marks: 96 },
          { name: "Operating Systems", code: "CS502", credits: 4, grade: "A+", marks: 94 },
          { name: "Theory of Computation", code: "CS503", credits: 4, grade: "A", marks: 88 },
          { name: "Algorithm Analysis", code: "CS504", credits: 4, grade: "B+", marks: 76 },
          { name: "Data Analysis Lab", code: "CS505L", credits: 3, grade: "A+", marks: 99 }
        ],
        performance: [
          { type: "Theory", percentage: 88 },
          { type: "Practical", percentage: 99 },
          { type: "Internal", percentage: 92 }
        ]
      }
    }
  };

  const defaultData = {
    sgpa: 0.0, cgpa: 0.0, status: "N/A", creditsEarned: 0, totalCredits: 0,
    subjects: [],
    performance: [{ type: "Theory", percentage: 0 }, { type: "Practical", percentage: 0 }, { type: "Internal", percentage: 0 }]
  };

  // Gracefully handle selections that aren't mocked
  const currentData = resultsData[semester]?.[examType] || defaultData;
  const COLORS = ['#4f46e5', '#ec4899', '#f59e0b'];

  const semestersList = [
    "Semester 1", "Semester 2", "Semester 3", "Semester 4", 
    "Semester 5", "Semester 6", "Semester 7", "Semester 8", 
    "Semester 9", "Semester 10", "Other"
  ];

  return (
    <div className="premium-wrapper fade-in" style={{ maxWidth: '1100px' }}>
      <div className="premium-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
        <h2><FaTrophy style={{ color: '#f59e0b' }} /> View Results</h2>

        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          {/* Exam Type Selection */}
          <div className="premium-input-group" style={{ margin: 0, minWidth: '150px' }}>
            <div style={{ position: 'relative' }}>
              <select
                value={examType}
                onChange={handleExamTypeChange}
                className="premium-input"
                style={{ appearance: 'none', background: '#f8fafc', fontWeight: 'bold', color: '#1e293b' }}
              >
                <option value="Mid-1">Mid-1</option>
                <option value="Mid-2">Mid-2</option>
                <option value="Other">Other</option>
              </select>
              <FaChevronDown style={{ position: 'absolute', right: '15px', top: '18px', color: '#94a3b8' }} />
            </div>
          </div>

          {/* Semester Selection */}
          <div className="premium-input-group" style={{ margin: 0, minWidth: '180px' }}>
            <div style={{ position: 'relative' }}>
              <select
                value={semester}
                onChange={handleSemesterChange}
                className="premium-input"
                style={{ appearance: 'none', background: '#f8fafc', fontWeight: 'bold', color: '#1e293b' }}
              >
                {semestersList.map(sem => (
                  <option key={sem} value={sem}>{sem}</option>
                ))}
              </select>
              <FaChevronDown style={{ position: 'absolute', right: '15px', top: '18px', color: '#94a3b8' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Overall Performance Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
        borderRadius: '16px',
        padding: '30px',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        boxShadow: '0 15px 30px rgba(59, 130, 246, 0.25)',
        marginBottom: '35px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative glass overlay */}
        <div style={{ position: 'absolute', top: 0, left: '-20%', width: '150%', height: '100%', background: 'linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0) 100%)', transform: 'skewX(-20deg)' }}></div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '16px', fontWeight: '500', color: '#e0e7ff', textTransform: 'uppercase', letterSpacing: '1px' }}>Overall Performance</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '15px' }}>
            <h1 style={{ margin: 0, fontSize: '56px', fontWeight: '900', lineHeight: 1 }}>{currentData.sgpa}</h1>
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#e0e7ff', paddingBottom: '8px' }}>SGPA</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '30px', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.1)', padding: '15px 25px', borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
            <p style={{ margin: '0 0 5px', fontSize: '13px', color: '#e0e7ff', textTransform: 'uppercase' }}>Credits Earned</p>
            <h2 style={{ margin: 0, fontSize: '28px' }}>{currentData.creditsEarned} <span style={{ fontSize: '16px', color: '#cbd5e1' }}>/ {currentData.totalCredits}</span></h2>
          </div>

          <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.1)', padding: '15px 25px', borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
            <p style={{ margin: '0 0 5px', fontSize: '13px', color: '#e0e7ff', textTransform: 'uppercase' }}>Status</p>
            <h2 style={{ margin: 0, fontSize: '28px', color: currentData.status === 'PASS' ? '#a7f3d0' : '#fecaca', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {currentData.status === 'PASS' ? <FaCheckCircle /> : <FaTimesCircle />} {currentData.status}
            </h2>
          </div>
        </div>
      </div>

      {/* Verification Flow Before Showing Details */}
      {!isVerified ? (
        !resultsLink ? (
          <div className="premium-glass-card fade-in" style={{ padding: '35px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 25px', color: '#1e293b', fontSize: '22px' }}>Check Your Semester Results</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Enter your results link</label>
                <div style={{ position: 'relative' }}>
                  <FaLink style={{ position: 'absolute', top: '16px', left: '15px', color: '#94a3b8' }} />
                  <input 
                    type="url" 
                    required
                    placeholder="https://university.edu/results/portal"
                    value={resultsLink}
                    onChange={(e) => setResultsLink(e.target.value)}
                    className="premium-input" 
                    style={{ paddingLeft: '45px', margin: 0, borderColor: resultsLink ? '#4f46e5' : '#cbd5e1' }}
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="fade-in" style={{ display: 'flex', justifyContent: 'center', marginTop: '30px', marginBottom: '30px' }}>
            {/* Mirroring Existing Login Page Design using Login.css classes */}
            <div className="auth-container" style={{ margin: 0, boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}>
              
              <div className="auth-info" style={{ background: 'linear-gradient(135deg, #4f46e5, #3b82f6)'}}>
                  <h3>Results Portal</h3>
                  <p>Authenticate with your institution's credentials to securely access your official semester memo.</p>
                  <div className="info-items">
                      <div className="info-item">
                          <span className="info-icon">📚</span>
                          <p>Fetch Official Transcripts</p>
                      </div>
                      <div className="info-item">
                          <span className="info-icon">📊</span>
                          <p>View Performance Analytics</p>
                      </div>
                      <div className="info-item">
                          <span className="info-icon">🔐</span>
                          <p>Secure End-to-End Encryption</p>
                      </div>
                  </div>
              </div>

              <div className="auth-form-wrapper">
                <form className="login-form-view" onSubmit={handleVerificationSubmit}>
                  
                  <button
                    type="button"
                    className="back-to-roles"
                    onClick={() => {
                      setResultsLink("");
                      setStudentId("");
                      setPassword("");
                    }}
                  >
                    <FaArrowLeft /> Edit Results Link
                  </button>

                  <h2 className="login-title">Student Auth</h2>
                  <p className="login-subtitle">Secure access for authorized individuals.</p>

                  <div className="input-group">
                    <input
                      type="text"
                      placeholder="Enter Student ID"
                      required
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                    />
                  </div>

                  <div className="input-group password-field">
                    <div className="password-input-wrapper">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <span
                        className="toggle-icon"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </span>
                    </div>
                  </div>

                  <button type="submit" className="login-submit-btn" style={{ marginTop: '15px' }}>
                    View Marks Memo
                  </button>

                </form>
              </div>
            </div>
          </div>
        )
      ) : (
        <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
          {/* Subject Wise Grid */}
          <div style={{ gridColumn: '1 / -1' }}>
            <h3 style={{ margin: '0 0 15px', fontSize: '20px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}><FaChartLine color="#ec4899" /> Subject-Wise Grades</h3>
            <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#475569', fontSize: '13px', textTransform: 'uppercase' }}>
                    <th style={{ padding: '15px 20px' }}>Subject Code</th>
                    <th style={{ padding: '15px 20px' }}>Subject Name</th>
                    <th style={{ padding: '15px 20px', textAlign: 'center' }}>Credits</th>
                    <th style={{ padding: '15px 20px', textAlign: 'center' }}>Marks</th>
                    <th style={{ padding: '15px 20px', textAlign: 'center' }}>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {currentData.subjects.map((sub, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.background = 'white'}>
                      <td style={{ padding: '15px 20px', fontWeight: 'bold', color: '#4f46e5' }}>{sub.code}</td>
                      <td style={{ padding: '15px 20px', color: '#1e293b', fontWeight: '500' }}>{sub.name}</td>
                      <td style={{ padding: '15px 20px', textAlign: 'center', color: '#64748b' }}>{sub.credits}</td>
                      <td style={{ padding: '15px 20px', textAlign: 'center', fontWeight: 'bold', color: '#334155' }}>{sub.marks}</td>
                      <td style={{ padding: '15px 20px', textAlign: 'center' }}>
                        <span style={{
                          background: sub.grade.includes('A') ? '#dcfce7' : sub.grade.includes('B') ? '#fef3c7' : '#fee2e2',
                          color: sub.grade.includes('A') ? '#166534' : sub.grade.includes('B') ? '#92400e' : '#991b1b',
                          padding: '4px 10px', borderRadius: '6px', fontWeight: 'bold'
                        }}>
                          {sub.grade}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Charts */}
          <div className="premium-glass-card" style={{ padding: '20px' }}>
            <h4 style={{ margin: '0 0 15px', color: '#1e293b' }}>Performance Breakdown</h4>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={currentData.performance} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="type" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="percentage" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="premium-glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h4 style={{ margin: '0 0 5px', color: '#1e293b', alignSelf: 'flex-start' }}>CGPA Overview</h4>
            <div style={{ position: 'relative', width: '220px', height: '220px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[{ value: currentData.cgpa }, { value: 10 - currentData.cgpa }]}
                    cx="50%" cy="50%" innerRadius={70} outerRadius={90} startAngle={90} endAngle={-270}
                    dataKey="value" stroke="none"
                  >
                    <Cell fill="#ec4899" />
                    <Cell fill="#f1f5f9" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div style={{ position: 'absolute', textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '36px', fontWeight: '900', color: '#1e293b', lineHeight: 1 }}>{currentData.cgpa}</span>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold', letterSpacing: '1px' }}>CGPA</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentResults;
