import React, { useState, useEffect } from "react";
import { FaPaperPlane, FaQuestionCircle, FaUserAlt, FaBookOpen, FaBuilding } from "react-icons/fa";
import api from '../utils/api';
import './PremiumModules.css';

const AskDoubts = () => {
  const [departmentName, setDepartmentName] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [facultyName, setFacultyName] = useState("");
  const [doubt, setDoubt] = useState("");
  const [doubtsList, setDoubtsList] = useState([]);

  // Local Storage Data Tracking
  const [addedDepartments, setAddedDepartments] = useState([]);
  const [addedSubjects, setAddedSubjects] = useState([]);
  const [mappedSubjects, setMappedSubjects] = useState([]);

  useEffect(() => {
     setMappedSubjects(JSON.parse(localStorage.getItem('mapped_subjects') || '[]'));
     
     const fetchMetadata = async () => {
        try {
           const [deptsRes, subjectsRes] = await Promise.all([
              api.get('/academic/departments'),
              api.get('/academic/subjects')
           ]);
           setAddedDepartments(Array.isArray(deptsRes.data) ? deptsRes.data : []);
           setAddedSubjects(Array.isArray(subjectsRes.data) ? subjectsRes.data : []);
        } catch (err) {
           const localDepts = JSON.parse(localStorage.getItem('added_departments') || '[]');
           const localSubjects = JSON.parse(localStorage.getItem('added_subjects') || '[]');
           setAddedDepartments(Array.isArray(localDepts) ? localDepts : []);
           setAddedSubjects(Array.isArray(localSubjects) ? localSubjects : []);
        }
     };
     fetchMetadata();
  }, []);

  const availableDepartments = [...new Set(addedDepartments.map(d => d.department))];
  const availableSubjects = [...new Set(addedSubjects.filter(s => s.department === departmentName).map(s => s.subjectName))];

  const handleSend = () => {
    if (!departmentName || !subjectName || !facultyName || !doubt) {
      alert("Please fill in all fields. Make sure a Faculty is assigned to the selected subject.");
      return;
    }

    const newDoubt = {
      faculty: facultyName,
      subject: subjectName,
      department: departmentName,
      text: doubt,
      status: "Pending",
    };

    setDoubtsList([...doubtsList, newDoubt]);
    
    // Resetting
    setDepartmentName("");
    setSubjectName("");
    setFacultyName("");
    setDoubt("");
  };

  return (
    <div className="premium-wrapper fade-in">
      <div className="premium-header">
        <h2><FaQuestionCircle style={{ color: '#ec4899' }} /> Ask Doubts</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>

        {/* Doubt Form */}
        <div className="premium-glass-card">
          <h3 style={{ marginTop: 0, marginBottom: '20px', color: '#1e293b', fontSize: '18px' }}>Send a Message</h3>
          
          <div className="premium-input-group">
            <label><FaBuilding style={{ marginRight: '6px', color: '#94a3b8' }} /> Department</label>
            <select
              value={departmentName}
              onChange={(e) => {
                 setDepartmentName(e.target.value);
                 setSubjectName("");
                 setFacultyName("");
              }}
              className="premium-input"
              style={{ appearance: 'none', background: '#f8fafc' }}
            >
               <option value="">-- Select Department --</option>
               {availableDepartments.map((d, i) => <option key={i} value={d}>{d}</option>)}
            </select>
          </div>

          <div className="premium-input-group">
            <label><FaBookOpen style={{ marginRight: '6px', color: '#94a3b8' }} /> Subject Name</label>
            <select
              value={subjectName}
              onChange={(e) => {
                 const subj = e.target.value;
                 setSubjectName(subj);
                 const mapping = mappedSubjects.find(m => m.subjectName === subj && m.department === departmentName);
                 setFacultyName(mapping && mapping.faculty ? mapping.faculty : (subj ? "Unassigned" : ""));
              }}
              className="premium-input"
              disabled={!departmentName}
              style={{ appearance: 'none', background: '#f8fafc', opacity: !departmentName ? 0.6 : 1 }}
            >
               <option value="">-- Select Subject --</option>
               {availableSubjects.map((s, i) => <option key={i} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="premium-input-group">
            <label><FaUserAlt style={{ marginRight: '6px', color: '#94a3b8' }} /> Faculty Assigned</label>
            <input
              type="text"
              value={facultyName}
              readOnly
              placeholder="Auto-assigned based on subject..."
              className="premium-input"
              style={{ background: '#f1f5f9', color: '#64748b', opacity: 0.8 }}
            />
          </div>

          <div className="premium-input-group">
            <label>Your Question</label>
            <textarea
              placeholder="Type your doubt in detail..."
              value={doubt}
              onChange={(e) => setDoubt(e.target.value)}
              className="premium-input"
              style={{ minHeight: '120px', resize: 'vertical' }}
            />
          </div>

          <button onClick={handleSend} className="premium-btn" style={{ width: '100%' }}>
            <FaPaperPlane /> Send Doubt
          </button>
        </div>

        {/* Doubts History */}
        <div>
          <h3 style={{ marginTop: 0, marginBottom: '20px', color: '#1e293b', fontSize: '18px' }}>Your Recent Doubts</h3>

          <div className="premium-chat-box" style={{ height: 'auto', minHeight: '450px', maxHeight: '600px' }}>
            {doubtsList.length === 0 && (
              <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '50px' }}>
                <FaQuestionCircle style={{ fontSize: '40px', marginBottom: '10px', opacity: 0.2 }} />
                <p>No doubts asked yet. Start a conversation!</p>
              </div>
            )}

            {doubtsList.map((d, i) => (
              <div key={i} className="chat-bubble-self" style={{ position: 'relative' }}>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                  To: {d.faculty} ({d.subject})
                </div>
                <div style={{ fontSize: '15px' }}>{d.text}</div>
                <div style={{
                  position: 'absolute', bottom: '-22px', right: '5px',
                  fontSize: '11px', color: '#f59e0b', fontWeight: 'bold',
                  background: '#fef3c7', padding: '2px 8px', borderRadius: '10px'
                }}>
                  {d.status}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AskDoubts;