import React, { useState, useEffect } from "react";
import api from "../utils/api";
import { FaCloudUploadAlt, FaFileAlt, FaPaperPlane, FaCheckCircle, FaExclamationCircle, FaLock } from "react-icons/fa";
import './PremiumModules.css';

const SubmitAssignment = () => {
  const [file, setFile] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [assignments, setAssignments] = useState([
    { id: "1", title: "Data Structures Midterm Project", subject: "CSE", deadline: new Date(Date.now() + 86400000 * 2), status: "Pending" },
    { id: "2", title: "React Frontend Assignment", subject: "Web Dev", deadline: new Date(Date.now() + 3600000 * 5), status: "Pending" },
    { id: "3", title: "Physics Lab Report", subject: "Physics", deadline: new Date(Date.now() - 86400000), status: "Pending" },
    { id: "4", title: "Calculus Assignment I", subject: "Mathematics", deadline: new Date(Date.now() - 86400000 * 5), status: "Submitted" },
  ]);

  const [timeNow, setTimeNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTimeNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      const ext = selected.name.split('.').pop().toLowerCase();
      if (ext !== 'pdf' && ext !== 'doc' && ext !== 'docx') {
        alert('Invalid file format. Please upload PDF or DOC files only.');
        setFile(null);
        e.target.value = null;
        return;
      }
      setFile(selected);
    }
  };

  const handleSubmit = async (aId) => {
    if (!file) {
      alert("Select a valid file (PDF/DOC)");
      return;
    }

    try {
      await api.post('/student/submissions', {
        assignment: aId,
        fileUrl: file.name
      });
      alert("Assignment Submitted: " + file.name);

      // Update local state to Submitted
      setAssignments(prev => prev.map(a => a.id === aId ? { ...a, status: "Submitted" } : a));

      setFile(null);
      setSelectedAssignment(null);
    } catch (err) {
      alert("Error submitting assignment");
    }
  };

  const getTimeLeft = (deadline) => {
    const diff = deadline - timeNow;
    if (diff <= 0) return "Deadline Passed";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);

    return `${days}d ${hours}h ${mins}m left`;
  };

  return (
    <div className="premium-wrapper fade-in" style={{ maxWidth: "1000px" }}>
      <div className="premium-header">
        <h2><FaCloudUploadAlt style={{ color: '#4f46e5' }} /> Upload Assignments</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {assignments.map((a) => {
          const isExpired = new Date(a.deadline) <= timeNow;
          const isSubmitted = a.status === "Submitted";
          const canSubmit = !isSubmitted && !isExpired;

          return (
            <div key={a.id} className="premium-glass-card" style={{ display: 'flex', flexDirection: 'column', padding: '20px', borderTop: `4px solid ${isSubmitted ? '#10b981' : isExpired ? '#ef4444' : '#f59e0b'}` }}>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <div>
                  <h3 style={{ margin: '0 0 5px', fontSize: '18px', color: '#1e293b' }}>{a.title}</h3>
                  <span style={{ fontSize: '12px', background: '#f1f5f9', color: '#64748b', padding: '3px 8px', borderRadius: '4px', fontWeight: 'bold' }}>
                    {a.subject}
                  </span>
                </div>

                {/* Status Badge */}
                <div style={{
                  padding: "4px 10px", borderRadius: "12px", fontWeight: "700", fontSize: "12px", display: 'flex', alignItems: 'center', gap: '5px',
                  background: isSubmitted ? "#dcfce7" : isExpired ? "#fee2e2" : "#fef3c7",
                  color: isSubmitted ? "#166534" : isExpired ? "#991b1b" : "#92400e"
                }}>
                  {isSubmitted ? <><FaCheckCircle /> Submitted</> : isExpired ? <><FaExclamationCircle /> Missed</> : <><FaExclamationCircle /> Pending</>}
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '10px 15px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', color: isExpired && !isSubmitted ? '#ef4444' : '#475569', fontWeight: '500' }}>
                ⏳ Deadline: {new Date(a.deadline).toLocaleDateString()} at {new Date(a.deadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                <br />
                <span style={{ fontSize: '13px', fontWeight: 'bold' }}>({getTimeLeft(new Date(a.deadline))})</span>
              </div>

              <div style={{ marginTop: 'auto' }}>
                {canSubmit ? (
                  selectedAssignment === a.id ? (
                    <div style={{ border: '2px dashed #818cf8', padding: '15px', borderRadius: '10px', background: '#eff6ff', textAlign: 'center' }}>
                      <input
                        id={`file-${a.id}`}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        style={{ display: "none" }}
                      />
                      <label htmlFor={`file-${a.id}`} style={{ cursor: 'pointer', display: 'block', marginBottom: '10px', color: '#4f46e5', fontWeight: 'bold' }}>
                        <FaCloudUploadAlt size={24} /> <br /> Choose PDF / DOC
                      </label>

                      {file && <div style={{ marginBottom: '10px', color: '#10b981', fontSize: '13px', fontWeight: 'bold' }}><FaFileAlt /> {file.name}</div>}

                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={() => { setSelectedAssignment(null); setFile(null); }} style={{ flex: 1, padding: '8px', borderRadius: '6px', border: 'none', background: '#cbd5e1', cursor: 'pointer' }}>Cancel</button>
                        <button onClick={() => handleSubmit(a.id)} disabled={!file} style={{ flex: 1, padding: '8px', borderRadius: '6px', border: 'none', background: '#4f46e5', color: 'white', cursor: file ? 'pointer' : 'not-allowed', opacity: file ? 1 : 0.6 }}>Submit</button>
                      </div>
                    </div>
                  ) : (
                    <button
                      className="premium-btn"
                      style={{ width: '100%', padding: '10px', background: 'linear-gradient(135deg, #10b981, #059669)', justifyContent: 'center' }}
                      onClick={() => setSelectedAssignment(a.id)}
                    >
                      <FaPaperPlane /> Upload Submission
                    </button>
                  )
                ) : (
                  <button className="premium-btn" style={{ width: '100%', padding: '10px', background: '#e2e8f0', color: '#64748b', cursor: 'not-allowed', justifyContent: 'center', boxShadow: 'none' }} disabled>
                    {isSubmitted ? <><FaCheckCircle /> Submitted Successfully</> : <><FaLock /> Submission Locked</>}
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SubmitAssignment;