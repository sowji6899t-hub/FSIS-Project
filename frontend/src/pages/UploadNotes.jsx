import React, { useState, useEffect } from "react";
import api from "../utils/api";
import { FaCloudUploadAlt, FaSearch, FaBookOpen, FaTrash, FaPaperclip, FaClock, FaPlus, FaBuilding, FaBook, FaArrowLeft } from "react-icons/fa";
import './PremiumModules.css';

const UploadNotes = () => {
  const [notes, setNotes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  
  // Form fields
  const [title, setTitle] = useState("");
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [file, setFile] = useState(null);

  // Metadata from Admin
  const [addedDepartments, setAddedDepartments] = useState([]);
  const [addedSubjects, setAddedSubjects] = useState([]);

  useEffect(() => {
    fetchNotes();
    loadMetadata();
  }, []);

  const loadMetadata = async () => {
    try {
      const [deptsRes, subjectsRes] = await Promise.all([
         api.get('/academic/departments'),
         api.get('/academic/subjects')
      ]);
      setAddedDepartments(deptsRes.data);
      setAddedSubjects(subjectsRes.data);
    } catch (err) {
      setAddedDepartments(JSON.parse(localStorage.getItem('added_departments') || '[]'));
      setAddedSubjects(JSON.parse(localStorage.getItem('added_subjects') || '[]'));
    }
  };

  const fetchNotes = async () => {
    try {
      const res = await api.get('/faculty/notes');
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!title || !file || !selectedDept || !selectedSubject) {
      return alert("Please fill all fields and select a file.");
    }

    try {
      await api.post('/faculty/notes', {
        title,
        department: selectedDept,
        subject: selectedSubject,
        fileUrl: file.name // mock file handling for now
      });
      alert('Note uploaded successfully!');
      fetchNotes();
      resetForm();
      setShowForm(false);
    } catch (err) {
      alert("Error uploading note");
    }
  };

  const resetForm = () => {
    setTitle("");
    setSelectedDept("");
    setSelectedSubject("");
    setFile(null);
  };

  const handleDelete = (id) => {
    alert("Delete functionality coming soon!");
  };

  const filteredNotes = notes.filter((n) =>
    (n.title && n.title.toLowerCase().includes(search.toLowerCase())) ||
    (n.department && n.department.toLowerCase().includes(search.toLowerCase())) ||
    (n.subject && n.subject.toLowerCase().includes(search.toLowerCase()))
  );

  // Get unique departments for the dropdown
  const uniqueDepts = [...new Set(addedDepartments.map(d => d.department))];
  
  // Filter subjects based on selected department
  const filteredSubjects = addedSubjects.filter(s => s.department === selectedDept);

  return (
    <div className="premium-wrapper fade-in" style={{ maxWidth: '1000px' }}>
      
      {/* HEADER SECTION */}
      <div className="premium-header" style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '25px' }}>
        {showForm && (
           <div style={{ marginBottom: '-5px' }}>
              <button 
                 onClick={() => setShowForm(false)} 
                 className="premium-btn" 
                 style={{ background: '#f1f5f9', color: '#475569', boxShadow: 'none', padding: '6px 14px', display: 'inline-flex', alignItems: 'center', border: '1px solid #cbd5e1', fontSize: '14px' }}
              >
                 <FaArrowLeft style={{ marginRight: '5px' }} /> Back
              </button>
           </div>
        )}
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
          <h2><FaBookOpen style={{ color: '#3b82f6' }} /> Upload Notes</h2>
          {!showForm && (
            <button 
              onClick={() => setShowForm(true)} 
              className="premium-btn"
              style={{ background: '#3b82f6', color: 'white', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
            >
              <FaPlus /> Upload Notes
            </button>
          )}
        </div>

        {!showForm && (
          <div className="search-container" style={{ width: '100%' }}>
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by title, department or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-bar"
            />
          </div>
        )}
      </div>

      {/* UPLOAD FORM (Form shown when showForm is true) */}
      {showForm ? (
        <div className="premium-glass-card fade-in" style={{ borderTop: '4px solid #3b82f6' }}>
          <h3 style={{ margin: '0 0 25px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <FaCloudUploadAlt color="#3b82f6" /> Add New Material
          </h3>
          
          <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}>Note Title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Introduction to React"
                  className="premium-input"
                  style={{ margin: 0, borderColor: title ? '#3b82f6' : '#cbd5e1' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}>Department</label>
                <select
                  value={selectedDept}
                  onChange={(e) => { setSelectedDept(e.target.value); setSelectedSubject(""); }}
                  className="premium-input"
                  style={{ margin: 0, borderColor: selectedDept ? '#3b82f6' : '#cbd5e1' }}
                  required
                >
                  <option value="">-- Select Department --</option>
                  {uniqueDepts.map((d, i) => <option key={i} value={d}>{d}</option>)}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}>Subject</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="premium-input"
                  style={{ margin: 0, borderColor: selectedSubject ? '#3b82f6' : '#cbd5e1' }}
                  disabled={!selectedDept}
                  required
                >
                  <option value="">-- Select Subject --</option>
                  {filteredSubjects.map((s, i) => <option key={i} value={s.subjectName}>{s.subjectName}</option>)}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}>Choose File</label>
                <div style={{ display: 'flex', alignItems: 'center', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px 15px' }}>
                   <input
                     type="file"
                     onChange={(e) => setFile(e.target.files[0])}
                     style={{ width: '100%', outline: 'none' }}
                     required
                   />
                </div>
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px dashed #cbd5e1', margin: '10px 0' }} />

            <button 
              type="submit" 
              className="premium-btn"
              style={{ width: '100%', padding: '16px', fontSize: '16px', background: 'linear-gradient(135deg, #3b82f6, #0ea5e9)', boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)' }}
            >
              <FaCloudUploadAlt /> Start Upload
            </button>
          </form>
        </div>
      ) : (
        /* NOTES LIST (Visible when showForm is false) */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {filteredNotes.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', color: '#94a3b8', border: '2px dashed #e2e8f0' }}>
              <FaBookOpen style={{ fontSize: '40px', marginBottom: '10px', opacity: 0.3 }} />
              <p>No materials found. Upload your first note to get started!</p>
            </div>
          ) : (
            filteredNotes.map((n, i) => (
              <div key={i} className="premium-glass-card premium-glass-card-hoverable" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '4px solid #0ea5e9' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <h4 style={{ margin: 0, color: '#0f172a', fontSize: '17px' }}>{n.title}</h4>
                    <span style={{ fontSize: '11px', background: '#e0f2fe', color: '#0369a1', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' }}>{n.subject}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '20px', fontSize: '13px', color: '#64748b' }}>
                     <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <FaBuilding size={12} /> {n.department}
                     </span>
                     <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#3b82f6' }}>
                        <FaPaperclip size={12} /> {n.fileUrl}
                     </span>
                     <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <FaClock size={12} /> {new Date(n.createdAt).toLocaleDateString()}
                     </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => handleDelete(n._id)}
                    style={{ background: '#fee2e2', color: '#ef4444', border: 'none', width: '35px', height: '35px', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', transition: '0.2s' }}
                    title="Delete File"
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <FaTrash size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
};

export default UploadNotes;