import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { FaPaperPlane, FaBullhorn, FaUsers, FaExclamationTriangle, FaChartPie, FaEdit, FaTrash } from 'react-icons/fa';
import './PremiumModules.css';

function NotificationModule() {
  const [notifTarget, setNotifTarget] = useState("all");
  const [notifType, setNotifType] = useState("announcement");
  const [title, setTitle] = useState("");
  const [notifMsg, setNotifMsg] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [sentNotifications, setSentNotifications] = useState([]);
  const [editId, setEditId] = useState(null);

  // Advanced targeting states
  const [course, setCourse] = useState("");
  const [department, setDepartment] = useState("");
  const [targetType, setTargetType] = useState("all");
  const [facultyName, setFacultyName] = useState("");
  const [facultyId, setFacultyId] = useState("");

  const [allCourses, setAllCourses] = useState([]);
  const [allSubjectData, setAllSubjectData] = useState([]);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/admin/notifications');
      setSentNotifications(res.data);
    } catch (err) {
      console.error("Failed to fetch notification history", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    
    // Load courses and subjects for cascading dropdowns
    const fetchMetadata = async () => {
      try {
        const [coursesRes, subjectsRes] = await Promise.all([
          api.get('/academic/courses'),
          api.get('/academic/subjects')
        ]);
        setAllCourses(coursesRes.data.map(c => c.name));
        setAllSubjectData(subjectsRes.data);
      } catch {
        setAllCourses(JSON.parse(localStorage.getItem('added_courses') || '[]'));
        setAllSubjectData(JSON.parse(localStorage.getItem('added_subjects') || '[]'));
      }
    };
    fetchMetadata();
  }, []);

  const availableDepartments = [...new Set(allSubjectData.filter(s => s.course === course).map(s => s.department))];

  const handleNotificationSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const payload = {
        title: title || `${notifType.charAt(0).toUpperCase() + notifType.slice(1)} Notification`,
        content: notifMsg,
        type: notifType,
        targetAudience: notifTarget,
        course,
        department,
        targetType,
        facultyName,
        facultyId
      };

      if (editId) {
        await api.put(`/admin/notifications/${editId}`, payload);
        setMsg("Notification updated successfully!");
      } else {
        await api.post('/admin/notifications', payload);
        setMsg(`Notification successfully sent to ${notifTarget}!`);
      }
      
      setNotifMsg("");
      setTitle("");
      setEditId(null);
      setCourse("");
      setDepartment("");
      setTargetType("all");
      setFacultyName("");
      setFacultyId("");
      fetchNotifications();
      setTimeout(() => {
        setMsg("");
        setShowForm(false);
      }, 2000);
    } catch (err) {
      console.error(err);
      setMsg(editId ? "Failed to update notification." : "Failed to send notification.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNotif = async (id) => {
    console.log("Attempting to delete notification with ID:", id);
    if (!window.confirm("Are you sure you want to delete this notification?")) return;
    try {
      const res = await api.delete(`/admin/notifications/${id}`);
      console.log("Delete response:", res.data);
      fetchNotifications();
    } catch (err) {
      console.error("Failed to delete notification:", err.response || err);
      alert(`Failed to delete notification: ${err.response?.data?.message || err.message}`);
    }
  };

  const handleEditNotif = (notif) => {
    setEditId(notif._id);
    setNotifTarget(notif.targetAudience);
    setNotifType(notif.type);
    setTitle(notif.title);
    setNotifMsg(notif.content);
    setCourse(notif.course || "");
    setDepartment(notif.department || "");
    setTargetType(notif.targetType || "all");
    setFacultyName(notif.facultyName || "");
    setFacultyId(notif.facultyId || "");
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setNotifMsg("");
    setTitle("");
    setCourse("");
    setDepartment("");
    setTargetType("all");
    setFacultyName("");
    setFacultyId("");
    setShowForm(false);
  };

  const getIcon = () => {
    switch(notifType) {
      case "exam": return <FaPaperPlane color="#8b5cf6" />;
      case "holiday": return <FaUsers color="#10b981" />;
      case "alert": return <FaExclamationTriangle color="#ef4444" />;
      case "results": return <FaChartPie color="#f59e0b" />;
      default: return <FaBullhorn color="#3b82f6" />;
    }
  };

  return (
    <div className="premium-wrapper fade-in" style={{ maxWidth: '900px', margin: '0 0 30px' }}>
      <div className="premium-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <h2 style={{ margin: 0 }}><FaBullhorn style={{ color: '#0ea5e9' }} /> Broadcast Panel</h2>
        <button 
          onClick={showForm ? handleCancelEdit : () => setShowForm(true)} 
          className="premium-btn" 
          style={{ background: showForm ? '#64748b' : 'linear-gradient(135deg, #0ea5e9, #3b82f6)', padding: '10px 20px', fontSize: '14px' }}
        >
          {showForm ? 'Cancel' : '+ Send Notification'}
        </button>
      </div>

      {!showForm ? (
        <div className="premium-glass-card fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
             <p style={{ color: '#64748b', margin: 0, fontSize: '14px' }}>History of sent notifications and announcements.</p>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#f8fafc', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>
                  <th style={{ padding: '12px 15px' }}>Type</th>
                  <th style={{ padding: '12px 15px' }}>Title</th>
                  <th style={{ padding: '12px 15px' }}>Audience</th>
                  <th style={{ padding: '12px 15px' }}>Date</th>
                  <th style={{ padding: '12px 15px', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sentNotifications.length > 0 ? (
                  sentNotifications.map((notif) => (
                    <tr key={notif._id} style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b' }}>
                      <td style={{ padding: '12px 15px' }}>
                        <span style={{ 
                          padding: '4px 10px', 
                          borderRadius: '20px', 
                          fontSize: '11px', 
                          fontWeight: 600, 
                          textTransform: 'uppercase',
                          background: notif.type === 'alert' ? '#fee2e2' : notif.type === 'exam' ? '#f3e8ff' : '#e0f2fe',
                          color: notif.type === 'alert' ? '#991b1b' : notif.type === 'exam' ? '#6b21a8' : '#0369a1' 
                        }}>
                          {notif.type}
                        </span>
                      </td>
                      <td style={{ padding: '12px 15px', fontWeight: 500 }}>{notif.title}</td>
                      <td style={{ padding: '12px 15px', textTransform: 'capitalize' }}>{notif.targetAudience}</td>
                      <td style={{ padding: '12px 15px', color: '#64748b' }}>
                        {new Date(notif.createdAt).toLocaleDateString()}
                      </td>
                      <td style={{ padding: '12px 15px', textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                          <button onClick={() => handleEditNotif(notif)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#4f46e5', fontSize: '16px' }} title="Edit"><FaEdit /></button>
                          <button onClick={() => handleDeleteNotif(notif._id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#ef4444', fontSize: '16px' }} title="Delete"><FaTrash /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ padding: '30px', textAlign: 'center', color: '#94a3b8' }}>No notifications sent yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="premium-glass-card fade-in" style={{ borderTop: '4px solid #0ea5e9', padding: '30px' }}>
          <p style={{ color: '#64748b', marginBottom: '25px', fontSize: '15px' }}>Send instant announcements, exams, results, and alerts to students and faculty.</p>

          {msg && (
            <div style={{ background: msg.includes("Failed") ? '#fee2e2' : '#dcfce7', color: msg.includes("Failed") ? '#991b1b' : '#166534', padding: '12px 15px', borderRadius: '8px', marginBottom: '20px', borderLeft: `4px solid ${msg.includes("Failed") ? '#ef4444' : '#22c55e'}`, fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaBullhorn /> {msg}
            </div>
          )}

          <form onSubmit={handleNotificationSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Target Audience</label>
                <select value={notifTarget} onChange={(e) => {
                  setNotifTarget(e.target.value);
                  if (e.target.value !== 'faculty') setTargetType('all');
                }} className="premium-input" style={{ margin: 0 }}>
                  <option value="all">All Users (Students & Faculty)</option>
                  <option value="students">Only Students</option>
                  <option value="faculty">Only Faculty</option>
                </select>
              </div>

              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Message Type</label>
                <select value={notifType} onChange={(e) => setNotifType(e.target.value)} className="premium-input" style={{ margin: 0 }}>
                  <option value="announcement">General Announcement</option>
                  <option value="exam">Exam Notification</option>
                  <option value="holiday">Holiday Notice</option>
                  <option value="alert">Security Alert</option>
                  <option value="results">Results Notification</option>
                </select>
              </div>
            </div>

            {/* COURSE & DEPT SELECTION */}
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Target Course (Optional)</label>
                <select value={course} onChange={(e) => {
                  setCourse(e.target.value);
                  setDepartment("");
                }} className="premium-input" style={{ margin: 0 }}>
                  <option value="">Specific Course (All if empty)</option>
                  {allCourses.map((c, i) => <option key={i} value={c}>{c}</option>)}
                </select>
              </div>

              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Target Department (Optional)</label>
                <select 
                  value={department} 
                  onChange={(e) => setDepartment(e.target.value)} 
                  className="premium-input" 
                  style={{ margin: 0, opacity: !course ? 0.6 : 1 }}
                  disabled={!course}
                >
                  <option value="">Specific Department (All if empty)</option>
                  {availableDepartments.map((d, i) => <option key={i} value={d}>{d}</option>)}
                </select>
              </div>
            </div>

            {/* FACULTY TARGETING */}
            {notifTarget === 'faculty' && (
              <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <label style={{ display: 'block', marginBottom: '15px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Faculty Targeting Option</label>
                <div style={{ display: 'flex', gap: '30px', marginBottom: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input type="radio" name="targetType" value="all" checked={targetType === 'all'} onChange={() => setTargetType('all')} />
                    All Faculty
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input type="radio" name="targetType" value="single" checked={targetType === 'single'} onChange={() => setTargetType('single')} />
                    Single Faculty
                  </label>
                </div>

                {targetType === 'single' && (
                  <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: '#64748b' }}>Faculty Name</label>
                      <input type="text" value={facultyName} onChange={(e) => setFacultyName(e.target.value)} className="premium-input" placeholder="Enter Full Name" style={{ margin: 0 }} />
                    </div>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: '#64748b' }}>Faculty ID</label>
                      <input type="text" value={facultyId} onChange={(e) => setFacultyId(e.target.value)} className="premium-input" placeholder="Enter Employee/Faculty ID" style={{ margin: 0 }} />
                    </div>
                  </div>
                )}
              </div>
            )}

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Message Title (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Mid-Term Results Published"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="premium-input"
                style={{ margin: 0 }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Message Content</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', top: '15px', left: '15px', opacity: 0.5 }}>
                  {getIcon()}
                </div>
                <textarea
                  rows="5"
                  placeholder="Write your notice here..."
                  required
                  value={notifMsg}
                  onChange={(e) => setNotifMsg(e.target.value)}
                  className="premium-input"
                  style={{ margin: 0, paddingLeft: '45px', resize: 'vertical' }}
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="premium-btn" style={{ background: 'linear-gradient(135deg, #0ea5e9, #3b82f6)', padding: '14px 24px', alignSelf: 'flex-start', fontSize: '16px', opacity: loading ? 0.7 : 1 }}>
              <FaPaperPlane /> {loading ? (editId ? 'Updating...' : 'Sending...') : (editId ? 'Update Notification' : 'Send Notification')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default NotificationModule;
