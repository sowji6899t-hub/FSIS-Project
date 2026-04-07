import React, { useState, useEffect } from "react";
import api from "../utils/api";
import { FaTasks, FaPlus, FaCalendarAlt, FaClock, FaBook, FaBuilding, FaGraduationCap, FaTimes, FaEdit, FaTrash, FaSave } from "react-icons/fa";
import './PremiumModules.css';

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const PostAssignment = () => {
  const [list, setList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [task, setTask] = useState("");
  const [desc, setDesc] = useState("");
  const [deadline, setDeadline] = useState("");
  const [course, setCourse] = useState("");
  const [department, setDepartment] = useState("");
  const [subject, setSubject] = useState("");

  const [timeNow, setTimeNow] = useState(new Date());

  // Admin-added lists from localStorage
  const [adminCourses, setAdminCourses] = useState([]);
  const [adminDepartments, setAdminDepartments] = useState([]);
  const [adminSubjects, setAdminSubjects] = useState([]);

  const fetchAssignments = async () => {
    try {
      const res = await api.get('/faculty/assignments');
      setList(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAssignments();
    // Load all admin-added data from the database (with localStorage as fallback)
    const loadAcademicData = async () => {
      try {
        const [coursesRes, deptsRes, subjectsRes] = await Promise.all([
          api.get('/academic/courses'),
          api.get('/academic/departments'),
          api.get('/academic/subjects')
        ]);
        setAdminCourses(coursesRes.data.map(c => c.name));
        setAdminDepartments(deptsRes.data);
        setAdminSubjects(subjectsRes.data);
        // Keep localStorage in sync for other modules
        localStorage.setItem('added_courses', JSON.stringify(coursesRes.data.map(c => c.name)));
        localStorage.setItem('added_departments', JSON.stringify(deptsRes.data));
        localStorage.setItem('added_subjects', JSON.stringify(subjectsRes.data));
      } catch {
        // Fallback to localStorage if API fails
        setAdminCourses(JSON.parse(localStorage.getItem('added_courses') || '[]'));
        setAdminDepartments(JSON.parse(localStorage.getItem('added_departments') || '[]'));
        setAdminSubjects(JSON.parse(localStorage.getItem('added_subjects') || '[]'));
      }
    };
    loadAcademicData();

    const timer = setInterval(() => setTimeNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Cascading filters based on selected values
  const filteredDepts = adminDepartments
    .filter(d => d.course === course)
    .map(d => d.department);

  const filteredSubjects = adminSubjects
    .filter(s => s.course === course && s.department === department)
    .map(s => s.subjectName);

  const resetForm = () => {
    setTask(""); setDesc(""); setDeadline("");
    setCourse(""); setDepartment(""); setSubject("");
    setEditId(null);
    setShowForm(false);
  };

  const handleAdd = async () => {
    if (!task || !desc || !deadline || !course || !department) {
      return alert("Please fill all required fields.");
    }
    try {
      if (editId) {
        // Update (via PUT if available, else re-post)
        await api.put(`/faculty/assignments/${editId}`, {
          title: task, description: desc, deadline: new Date(deadline),
          course, department, subject
        });
        alert("Assignment updated successfully!");
      } else {
        await api.post('/faculty/assignments', {
          title: task, description: desc, deadline: new Date(deadline),
          course, department, subject
        });
        alert("Assignment posted successfully!");
      }
      fetchAssignments();
      resetForm();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving assignment. Please try again.");
    }
  };

  const handleEdit = (a) => {
    setEditId(a._id);
    setTask(a.title);
    setDesc(a.description);
    setDeadline(a.deadline ? new Date(a.deadline).toISOString().slice(0, 16) : "");
    setCourse(a.course || "");
    setDepartment(a.department || "");
    setSubject(a.subject || "");
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this assignment?")) return;
    try {
      await api.delete(`/faculty/assignments/${id}`);
      fetchAssignments();
    } catch (err) {
      alert("Error deleting assignment. Please try again.");
    }
  };

  const getTimeLeft = (deadlineVal) => {
    const diff = new Date(deadlineVal) - timeNow;
    if (diff <= 0) return "Deadline Over ❌";
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    return `${days}d ${hours}h ${mins}m left`;
  };

  const formatPostedOn = (dateStr) => {
    const d = new Date(dateStr);
    const day = DAY_NAMES[d.getDay()];
    const date = d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    const time = d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
    return { day, date, time };
  };

  return (
    <div className="premium-wrapper fade-in" style={{ maxWidth: '1050px' }}>

      {/* HEADER ROW */}
      <div className="premium-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2><FaTasks style={{ color: '#6366f1' }} /> {editId ? "Edit Assignment" : "Add Assignment"}</h2>
        <button
          onClick={() => { if (showForm) resetForm(); else setShowForm(true); }}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: showForm ? '#ef4444' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: 'white', border: 'none', borderRadius: '12px',
            padding: '12px 22px', fontWeight: 700, fontSize: '15px',
            cursor: 'pointer', boxShadow: '0 8px 20px rgba(99, 102, 241, 0.3)',
            transition: 'all 0.3s ease'
          }}
        >
          {showForm ? <><FaTimes /> Cancel</> : <><FaPlus /> Post Assignment</>}
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="premium-glass-card fade-in" style={{ marginBottom: '30px', borderLeft: '5px solid #6366f1' }}>
          <h3 style={{ margin: '0 0 20px 0', color: '#1e293b', fontSize: '17px', fontWeight: 700 }}>
            {editId ? "✏️ Edit Assignment Details" : "📋 New Assignment Details"}
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>

            <div className="premium-input-group" style={{ gridColumn: "1 / -1", margin: 0 }}>
              <label>Assignment Title</label>
              <input value={task} onChange={(e) => setTask(e.target.value)} placeholder="e.g. Midterm Software Project" className="premium-input" />
            </div>

            <div className="premium-input-group" style={{ gridColumn: "1 / -1", margin: 0 }}>
              <label>Description</label>
              <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Detailed instructions..." className="premium-input" rows={3} style={{ resize: 'vertical' }} />
            </div>

            {/* COURSE — from admin localStorage */}
            <div className="premium-input-group" style={{ margin: 0 }}>
              <label>Course</label>
              <select value={course} onChange={(e) => { setCourse(e.target.value); setDepartment(""); }} className="premium-input">
                <option value="">Select Course</option>
                {adminCourses.length === 0
                  ? <option disabled>No courses added by admin yet</option>
                  : adminCourses.map((c) => <option key={c} value={c}>{c}</option>)
                }
              </select>
            </div>

            {/* DEPARTMENT — filtered from admin localStorage by selected course */}
            <div className="premium-input-group" style={{ margin: 0 }}>
              <label>Department</label>
              <select value={department} onChange={(e) => { setDepartment(e.target.value); setSubject(""); }} className="premium-input" disabled={!course}>
                <option value="">Select Department</option>
                {filteredDepts.length === 0
                  ? <option disabled>No departments for this course</option>
                  : filteredDepts.map((d) => <option key={d} value={d}>{d}</option>)
                }
              </select>
            </div>

            {/* SUBJECT — filtered from admin localStorage by selected course + department */}
            <div className="premium-input-group" style={{ margin: 0 }}>
              <label>Subject <span style={{ color: '#94a3b8', fontWeight: 400 }}>(Optional)</span></label>
              <select value={subject} onChange={(e) => setSubject(e.target.value)} className="premium-input" disabled={!department}>
                <option value="">Select Subject</option>
                {filteredSubjects.length === 0
                  ? <option disabled>No subjects for this department</option>
                  : filteredSubjects.map((s) => <option key={s} value={s}>{s}</option>)
                }
              </select>
            </div>

            <div className="premium-input-group" style={{ margin: 0 }}>
              <label>Deadline</label>
              <input type="datetime-local" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="premium-input" />
            </div>
          </div>

          <button onClick={handleAdd} className="premium-btn" style={{ width: "100%", padding: "16px", fontSize: "16px", marginTop: '25px' }}>
            {editId ? <><FaSave /> Update Assignment</> : <><FaPlus /> Post Assignment</>}
          </button>
        </div>
      )}

      {/* LIST HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '19px', fontWeight: 800, color: '#1e293b', margin: 0 }}>📋 Posted Assignments</h3>
        <span style={{ background: '#eef2ff', color: '#6366f1', padding: '5px 14px', borderRadius: '20px', fontWeight: 700, fontSize: '13px' }}>
          {list.length} Total
        </span>
      </div>

      {/* ASSIGNMENT CARDS */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {list.length === 0 ? (
          <div style={{ padding: '60px', textAlign: 'center', background: '#f8fafc', borderRadius: '16px', color: '#94a3b8', border: '2px dashed #e2e8f0' }}>
            <FaTasks style={{ fontSize: '48px', marginBottom: '12px', opacity: 0.25 }} />
            <p style={{ fontWeight: 600, margin: 0 }}>No assignments posted yet</p>
            <p style={{ fontSize: '13px', marginTop: '6px' }}>Click "Post Assignment" to get started.</p>
          </div>
        ) : (
          list.map((a, i) => {
            const isExpired = new Date(a.deadline) <= timeNow;
            const { day, date, time } = formatPostedOn(a.createdAt || new Date());
            return (
              <div key={i} style={{
                background: '#ffffff', borderRadius: '18px', padding: '22px 25px',
                boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
                borderLeft: `5px solid ${isExpired ? '#ef4444' : '#6366f1'}`,
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.06)'; }}
              >
                {/* TITLE + DEADLINE BADGE */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px', gap: '10px' }}>
                  <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 800, color: '#0f172a', flex: 1 }}>{a.title}</h3>
                  <span style={{
                    padding: "7px 14px", borderRadius: "10px", fontWeight: 700, fontSize: "12px", whiteSpace: 'nowrap',
                    color: isExpired ? "#dc2626" : "#16a34a",
                    background: isExpired ? "#fee2e2" : "#dcfce7"
                  }}>
                    {getTimeLeft(a.deadline)}
                  </span>
                </div>

                {/* COURSE, DEPT, SUBJECT TAGS */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  {a.course && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#eef2ff', color: '#4f46e5', padding: '5px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 700 }}>
                      <FaGraduationCap /> {a.course}
                    </span>
                  )}
                  {a.department && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#fef3c7', color: '#d97706', padding: '5px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 700 }}>
                      <FaBuilding /> {a.department}
                    </span>
                  )}
                  {a.subject && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#dcfce7', color: '#16a34a', padding: '5px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 700 }}>
                      <FaBook /> {a.subject}
                    </span>
                  )}
                </div>

                {/* DESCRIPTION */}
                <p style={{ margin: '0 0 14px 0', fontSize: '14px', color: '#475569', lineHeight: 1.6 }}>{a.description}</p>

                {/* METADATA: Time, Day, Date, Deadline */}
                <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', paddingTop: '12px', borderTop: '1px solid #f1f5f9', marginBottom: '14px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
                    <FaClock style={{ color: '#6366f1' }} /> {time}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
                    📅 {day}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
                    <FaCalendarAlt style={{ color: '#f59e0b' }} /> {date}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
                    ⏰ Due: {new Date(a.deadline).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                  </span>
                </div>

                {/* EDIT / DELETE ACTIONS */}
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => handleEdit(a)}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#eff6ff', color: '#3b82f6', border: '1px solid #bfdbfe', padding: '8px 16px', borderRadius: '10px', cursor: 'pointer', fontSize: '13px', fontWeight: 700, transition: '0.2s' }}
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(a._id)}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#fff1f2', color: '#ef4444', border: '1px solid #fecaca', padding: '8px 16px', borderRadius: '10px', cursor: 'pointer', fontSize: '13px', fontWeight: 700, transition: '0.2s' }}
                  >
                    <FaTrash /> Delete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default PostAssignment;