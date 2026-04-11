import React, { useState, useEffect } from "react";
import { FaBullhorn, FaSearch, FaExclamationTriangle, FaBell, FaThumbtack, FaTrash, FaEdit, FaCheckCircle, FaCalendarAlt } from "react-icons/fa";
import api from "../utils/api";
import './PremiumModules.css';

const CreateAnnouncements = () => {
  const [msg, setMsg] = useState("");
  const [list, setList] = useState([]);
  const [priority, setPriority] = useState("normal");
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [popup, setPopup] = useState("");
  const [departments, setDepartments] = useState([]);
  const [targetDept, setTargetDept] = useState("All Departments");
  const [targetYear, setTargetYear] = useState("All Years");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const fetchDepts = async () => {
      try {
        const res = await api.get('/academic/departments');
        setDepartments(res.data);
      } catch (err) {
        console.error("Failed to fetch departments", err);
      }
    };
    fetchDepts();
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const res = await api.get('/faculty/announcements');
      // Convert backend structure to the one used by the frontend
      const mapped = res.data.map(ann => ({
        id: ann._id,
        text: ann.content,
        priority: ann.priority || 'normal', // The backend Announcement model might not have priority, but we used it in the controller
        time: ann.createdAt,
        pinned: false // Local UI state
      }));
      setList(mapped);
    } catch (err) {
      console.error("Failed to fetch announcements", err);
    }
  };

  const handleAdd = async () => {
    if (!msg.trim()) return;

    try {
      if (editIndex !== null) {
        const updated = [...list];
        updated[editIndex].text = msg;
        updated[editIndex].priority = priority;
        setList(updated);
        setEditIndex(null);
        setPopup("Announcement updated");
      } else {
        // Send to backend to trigger Student Notification
        await api.post('/faculty/announcements', {
          title: priority === 'urgent' ? 'Urgent Update' : 'New Announcement',
          content: msg,
          priority,
          department: targetDept === "All Departments" ? "" : targetDept,
          year: targetYear === "All Years" ? "" : targetYear
        });

        // Add locally to update UI instantly
        const newItem = {
          text: msg,
          priority,
          time: new Date(),
          pinned: false
        };
        setList([newItem, ...list]);
        setPopup("Announcement posted successfully!");
      }

      setMsg("");
      setPriority("normal");
      setShowForm(false);
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.message || "Error posting announcement to the server.";
      alert(errorMsg);
    }
  };

  // 🔔 Auto popup close
  useEffect(() => {
    if (popup) {
      const timer = setTimeout(() => setPopup(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [popup]);

  const handleDelete = (index) => {
    setList(list.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setMsg(list[index].text);
    setPriority(list[index].priority);
    setEditIndex(index);
    setShowForm(true);
  };

  const togglePin = (index) => {
    const updated = [...list];
    updated[index].pinned = !updated[index].pinned;
    setList(updated);
  };

  // 🔍 Filter
  const filtered = list.filter((item) =>
    item.text.toLowerCase().includes(search.toLowerCase())
  );

  // 📌 Sort pinned first
  const sorted = [...filtered].sort((a, b) => b.pinned - a.pinned);

  // 📊 Stats
  const total = list.length;
  const urgent = list.filter(i => i.priority === "urgent").length;
  const pinned = list.filter(i => i.pinned).length;

  // ⏳ Auto expiry (24 hours)
  const isExpired = (time) => {
    return (new Date() - new Date(time)) > (24 * 60 * 60 * 1000);
  };

  return (
    <div className="premium-wrapper fade-in" style={{ maxWidth: '900px' }}>
      <div className="premium-header" style={{ marginBottom: '10px' }}>
        <h2><FaBullhorn style={{ color: '#4f46e5' }} /> Announcements</h2>
      </div>

      {!showForm && (
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '25px' }}>
          <div className="search-container" style={{ flex: 1, margin: 0, position: 'relative' }}>
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search active broadcasts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-bar"
              style={{ width: '100%' }}
            />
          </div>
          <button 
            onClick={() => setShowForm(true)}
            className="premium-btn"
            style={{ padding: '12px 25px', borderRadius: '12px', whiteSpace: 'nowrap' }}
          >
            <FaBullhorn /> Post Announcement
          </button>
        </div>
      )}

      {/* 🔔 POPUP */}
      {popup && (
        <div style={{
          background: '#dcfce7', color: '#166534', padding: '15px 20px', borderRadius: '12px',
          marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px',
          border: '1px solid #bbf7d0', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', animation: 'fadeIn 0.3s ease-out'
        }}>
          <FaCheckCircle size={18} /> <strong>Success:</strong> {popup}
        </div>
      )}



      {/* INPUT EDITOR (Form View) */}
      {showForm && (
        <div className="premium-glass-card" style={{ marginBottom: "35px", animation: 'fadeIn 0.3s ease-out' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ margin: 0, color: '#1e293b', fontSize: '18px' }}>
              {editIndex !== null ? 'Edit Announcement' : 'Compose Message'}
            </h3>
            <button 
              onClick={() => { setShowForm(false); setEditIndex(null); setMsg(""); }}
              style={{ background: '#f1f5f9', color: '#475569', border: 'none', padding: '8px 15px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}
            >
              Back to List
            </button>
          </div>

          {/* 🎯 TARGETING CONTROLS */}
          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase' }}>Target Department</label>
              <select
                value={targetDept}
                onChange={(e) => {
                  setTargetDept(e.target.value);
                  setTargetYear("All Years"); // Reset year when department changes
                }}
                className="premium-input"
                style={{ margin: 0 }}
              >
                <option>All Departments</option>
                {departments.map((d, i) => (
                  <option key={i} value={d.department}>{d.department}</option>
                ))}
              </select>
            </div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase' }}>Target Year</label>
              <select
                value={targetYear}
                onChange={(e) => setTargetYear(e.target.value)}
                className="premium-input"
                style={{ margin: 0 }}
              >
                <option>All Years</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                {targetDept !== "MCA" && (
                  <>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                  </>
                )}
              </select>
            </div>
          </div>

          <textarea
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Type your announcement here..."
            className="premium-input"
            style={{ minHeight: '120px', resize: 'vertical', width: '100%', marginBottom: '15px' }}
          />

          <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="premium-input"
                style={{ margin: 0, fontWeight: 'bold', color: priority === 'urgent' ? '#ef4444' : '#3b82f6' }}
              >
                <option value="normal">🔵 Normal Priority</option>
                <option value="urgent">🔴 Urgent / High Priority</option>
              </select>
            </div>
            <button
              onClick={handleAdd}
              disabled={!msg.trim()}
              className="premium-btn"
              style={{
                padding: '12px 30px',
                opacity: !msg.trim() ? 0.6 : 1,
                background: editIndex !== null ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #4f46e5, #3b82f6)'
              }}
            >
              {editIndex !== null ? <><FaEdit /> Update Post</> : <><FaBullhorn /> Publish Now</>}
            </button>
          </div>
        </div>
      )}

      {!showForm && (
        <>
          <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1e293b', marginBottom: '20px' }}>Active Broadcasts</h3>

          {/* LIST */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {sorted.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', color: '#94a3b8', border: '2px dashed #e2e8f0' }}>
            <FaBell style={{ fontSize: '40px', marginBottom: '10px', opacity: 0.3 }} />
            <p>No active announcements matching your criteria.</p>
          </div>
        ) : (
          sorted.map((item, i) => {
            if (isExpired(item.time)) return null; // ⏳ hide old

            const isUrgent = item.priority === "urgent";
            const isPinned = item.pinned;

            return (
              <div
                key={i}
                className="premium-glass-card premium-glass-card-hoverable"
                style={{
                  padding: '20px',
                  borderLeft: `5px solid ${isUrgent ? '#ef4444' : '#4f46e5'}`,
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {isPinned && <div style={{ position: 'absolute', top: '-10px', right: '-10px', fontSize: '30px', color: '#f59e0b', opacity: 0.8, transform: 'rotate(20deg)' }}><FaThumbtack /></div>}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px', paddingRight: '25px' }}>
                  <div style={{ fontSize: '15px', color: '#1e293b', lineHeight: 1.5, fontWeight: '500', whiteSpace: 'pre-wrap' }}>
                    {item.text}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <span style={{
                      padding: "4px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: "bold", textTransform: 'uppercase',
                      background: isUrgent ? "#fee2e2" : "#e0e7ff", color: isUrgent ? "#dc2626" : "#4f46e5",
                      display: 'flex', alignItems: 'center', gap: '5px'
                    }}>
                      {isUrgent ? <FaExclamationTriangle /> : <FaBell />} {item.priority}
                    </span>
                    <span style={{ fontSize: "12px", color: "#64748b", display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <FaCalendarAlt /> {new Date(item.time).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      onClick={() => togglePin(i)}
                      style={{ background: isPinned ? '#fef3c7' : '#f1f5f9', color: isPinned ? '#d97706' : '#64748b', border: 'none', width: '32px', height: '32px', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s' }}
                      title={isPinned ? "Unpin" : "Pin Announcement"}
                    >
                      <FaThumbtack size={12} />
                    </button>
                    <button
                      onClick={() => handleEdit(i)}
                      style={{ background: '#f1f5f9', color: '#3b82f6', border: 'none', width: '32px', height: '32px', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s' }}
                      title="Edit"
                    >
                      <FaEdit size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(i)}
                      style={{ background: '#fee2e2', color: '#ef4444', border: 'none', width: '32px', height: '32px', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s' }}
                      title="Delete"
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
          </div>
      </>
    )}
    </div>
  );
};

export default CreateAnnouncements;