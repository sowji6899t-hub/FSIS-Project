import React, { useState, useEffect } from "react";
import api from "../utils/api";
import { FaClipboardList, FaEye, FaTimes, FaCheckCircle, FaExclamationCircle, FaUserGraduate, FaFileAlt } from "react-icons/fa";
import './PremiumModules.css';

const Submissions = () => {
  const [assignments, setAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const fetchAssignments = async () => {
    try {
      const res = await api.get('/faculty/assignments');
      setAssignments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const handleViewResults = (assignment) => {
    setSelectedAssignment(assignment);
  };

  const closeView = () => {
    setSelectedAssignment(null);
  };

  return (
    <div className="premium-wrapper fade-in" style={{ maxWidth: '1200px' }}>
      <div className="premium-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2><FaClipboardList style={{ color: '#4f46e5' }} /> View Assignments & Submissions</h2>
      </div>

      <div className="premium-glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "2px solid #e2e8f0" }}>
                <th style={styles.th}>S.No</th>
                <th style={styles.th}>Title</th>
                <th style={styles.th}>Deadline</th>
                <th style={styles.th}>Submitted</th>
                <th style={styles.th}>Pending</th>
                <th style={styles.th}>Max Marks</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {assignments.length > 0 ? (
                assignments.map((a, idx) => {
                  // Mock counts
                  const submitCount = a.submissions ? a.submissions.length : Math.floor(Math.random() * 15) + 5;
                  const pendingCount = Math.floor(Math.random() * 10) + 1;
                  const isExpired = new Date(a.deadline) < new Date();

                  return (
                    <tr key={idx} style={styles.tr} onMouseEnter={(e) => e.currentTarget.style.background = '#f1f5f9'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                      <td style={styles.td}>{idx + 1}</td>
                      <td style={{ ...styles.td, fontWeight: '700', color: '#1e293b' }}>{a.title}</td>
                      <td style={{ ...styles.td, color: isExpired ? '#dc2626' : '#475569', fontWeight: isExpired ? 'bold' : 'normal' }}>
                        {new Date(a.deadline).toLocaleDateString()} {new Date(a.deadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td style={styles.td}>
                        <span style={{ background: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '12px', fontWeight: 'bold', fontSize: '13px' }}>
                          {submitCount}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <span style={{ background: '#ffedd5', color: '#9a3412', padding: '4px 10px', borderRadius: '12px', fontWeight: 'bold', fontSize: '13px' }}>
                          {pendingCount}
                        </span>
                      </td>
                      <td style={{ ...styles.td, fontWeight: '600', color: '#64748b' }}>100</td>
                      <td style={styles.td}>
                        <button onClick={() => handleViewResults(a)} className="premium-btn" style={{ padding: '6px 15px', fontSize: '13px', background: 'linear-gradient(135deg, #4f46e5, #3b82f6)' }}>
                          <FaEye /> Grade
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center", padding: "40px", color: "#94a3b8", fontSize: "15px", background: "#f8fafc" }}>
                    <FaClipboardList size={30} style={{ opacity: 0.3, display: 'block', margin: '0 auto 10px' }}/>
                    No assignments available to show.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL FOR VIEWING RESULTS & SUBMISSIONS */}
      {selectedAssignment && (
        <div style={styles.modalOverlay} onClick={closeView}>
          <div style={styles.modal} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #e2e8f0', paddingBottom: '15px' }}>
              <div>
                 <h3 style={{ margin: 0, color: '#0f172a', fontSize: '20px' }}>Grading: {selectedAssignment.title}</h3>
                 <span style={{ fontSize: '13px', color: '#64748b' }}>Deadline was {new Date(selectedAssignment.deadline).toLocaleDateString()}</span>
              </div>
              <button onClick={closeView} style={{ background: '#f1f5f9', border: 'none', width: '35px', height: '35px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', color: '#64748b', transition: '0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.color = '#ef4444'; }} onMouseLeave={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#64748b'; }}>
                 <FaTimes />
              </button>
            </div>

            <div style={{ maxHeight: "400px", overflowY: "auto", borderRadius: "12px", border: "1px solid #e2e8f0", background: '#f8fafc' }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                  <tr style={{ background: "#f1f5f9", position: 'sticky', top: 0, zIndex: 1 }}>
                    <th style={styles.th}>Student ID</th>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Submission</th>
                    <th style={styles.th}>Grade / 100</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Mocked submissions list for display */}
                  {[
                    { id: '22A91A0501', name: 'Jane Doe', status: 'Submitted', file: 'project_jane.pdf' },
                    { id: '22A91A0502', name: 'John Smith', status: 'Pending', file: null },
                    { id: '22A91A0515', name: 'Alice Johnson', status: 'Submitted', file: 'report_final.docx' }
                  ].map((student, i) => (
                     <tr key={i} style={{ borderBottom: "1px solid #e2e8f0", background: 'white', transition: '0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.background = 'white'}>
                       <td style={styles.td}><FaUserGraduate style={{ color: '#94a3b8', marginRight: '8px' }}/> {student.id}</td>
                       <td style={{ ...styles.td, fontWeight: 'bold', color: '#1e293b' }}>{student.name}</td>
                       <td style={styles.td}>
                         <span style={{ 
                            background: student.status === 'Submitted' ? '#dcfce7' : '#fee2e2', 
                            color: student.status === 'Submitted' ? '#166534' : '#991b1b', 
                            padding: '4px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '5px' 
                         }}>
                            {student.status === 'Submitted' ? <FaCheckCircle/> : <FaExclamationCircle/>} {student.status}
                         </span>
                       </td>
                       <td style={styles.td}>
                         {student.file ? <a href="#" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}><FaFileAlt /> {student.file}</a> : <span style={{ color: '#94a3b8' }}>--</span>}
                       </td>
                       <td style={styles.td}>
                         {student.status === 'Submitted' ? (
                            <div style={{ display: 'flex', gap: '10px' }}>
                               <input type="number" placeholder="0" className="premium-input" style={{ width: "70px", margin: 0, padding: '8px', textAlign: 'center' }} />
                               <button className="premium-btn" style={{ background: '#10b981', padding: '8px 15px', color: 'white' }}>Save</button>
                            </div>
                         ) : <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Awaiting submission</span>}
                       </td>
                     </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  th: {
    padding: "16px 20px",
    color: "#475569",
    fontWeight: "600",
    fontSize: "13px",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },
  tr: {
    borderBottom: "1px solid #f1f5f9",
    transition: "background 0.2s",
    cursor: "pointer"
  },
  td: {
    padding: "16px 20px",
    color: "#475569",
    fontSize: "14px"
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(15, 23, 42, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    backdropFilter: "blur(5px)",
    animation: 'fadeIn 0.2s ease-out'
  },
  modal: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "30px",
    width: "90%",
    maxWidth: "900px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255,255,255,0.1)",
    animation: 'modalPop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
  }
};

export default Submissions;