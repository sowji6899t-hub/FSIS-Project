import React, { useState } from "react";
import api from '../utils/api';
import { FaBook, FaPlus, FaSearch, FaTrash, FaGraduationCap, FaBuilding, FaAsterisk, FaEdit } from "react-icons/fa";
import './PremiumModules.css';

const AddSubject = () => {
   const [subjectList, setSubjectList] = useState([]);
   const [search, setSearch] = useState("");
   const [showForm, setShowForm] = useState(false);
   const [courseType, setCourseType] = useState("");
   const [deptType, setDeptType] = useState("");
   const [subjectName, setSubjectName] = useState("");
   const [editId, setEditId] = useState(null);
   const [dynamicCourses, setDynamicCourses] = useState([]);
   const [allDepartments, setAllDepartments] = useState([]);
   const [loading, setLoading] = useState(false);

   React.useEffect(() => {
      fetchAll();
   }, []);

   const fetchAll = async () => {
      try {
         const [coursesRes, deptsRes, subjectsRes] = await Promise.all([
            api.get('/academic/courses'),
            api.get('/academic/departments'),
            api.get('/academic/subjects')
         ]);
         setDynamicCourses(coursesRes.data.map(c => c.name));
         setAllDepartments(deptsRes.data);
         setSubjectList(subjectsRes.data);
         // Keep localStorage in sync
         localStorage.setItem('added_courses', JSON.stringify(coursesRes.data.map(c => c.name)));
         localStorage.setItem('added_departments', JSON.stringify(deptsRes.data));
         localStorage.setItem('added_subjects', JSON.stringify(subjectsRes.data));
      } catch {
         setDynamicCourses(JSON.parse(localStorage.getItem('added_courses') || '[]'));
         setAllDepartments(JSON.parse(localStorage.getItem('added_departments') || '[]'));
         setSubjectList(JSON.parse(localStorage.getItem('added_subjects') || '[]'));
      }
   };

   const availableDepartments = [...new Set(allDepartments.filter(d => d.course === courseType).map(d => d.department))];

   const openForm = () => { setEditId(null); setCourseType(""); setDeptType(""); setSubjectName(""); setShowForm(true); };

   const handleEdit = (s) => {
      setEditId(s._id);
      setCourseType(s.course);
      setDeptType(s.department);
      setSubjectName(s.subjectName);
      setShowForm(true);
   };

   const handleAdd = async () => {
      if (!courseType || !deptType.trim() || !subjectName.trim()) {
         alert("Please fill all fields: select course, department, and enter a subject name.");
         return;
      }
      setLoading(true);
      try {
         if (editId) {
            await api.put(`/academic/subjects/${editId}`, { course: courseType, department: deptType, subjectName });
         } else {
            await api.post('/academic/subjects', { course: courseType, department: deptType, subjectName });
         }
         await fetchAll();
         setSubjectName(""); setEditId(null); setDeptType(""); setCourseType(""); setShowForm(false);
      } catch (err) {
         alert(err.response?.data?.message || "Error saving subject");
      } finally {
         setLoading(false);
      }
   };

   const handleDelete = async (s) => {
      if (!window.confirm("Are you sure you want to remove this subject?")) return;
      try {
         await api.delete(`/academic/subjects/${s._id}`);
         await fetchAll();
      } catch { alert("Error deleting subject"); }
   };

   const filtered = subjectList.filter(s => {
      const term = search.toLowerCase();
      return s.subjectName?.toLowerCase().includes(term) || s.department?.toLowerCase().includes(term) || s.course?.toLowerCase().includes(term);
   });

   return (
      <div className="premium-wrapper fade-in" style={{ maxWidth: '1200px' }}>
         <div className="premium-header" style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
            {showForm && (
               <div style={{ marginBottom: '-5px' }}>
                  <button onClick={() => setShowForm(false)} className="premium-btn"
                     style={{ background: '#f1f5f9', color: '#475569', boxShadow: 'none', padding: '6px 14px', display: 'inline-flex', alignItems: 'center', border: '1px solid #cbd5e1', fontSize: '14px' }}>
                     ← Back
                  </button>
               </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
               <h2><FaBook style={{ color: '#8b5cf6' }} /> Subject Management</h2>
               {!showForm && (
                  <button onClick={openForm} className="premium-btn"
                     style={{ background: '#8b5cf6', color: 'white', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                     <FaPlus /> Add Subject
                  </button>
               )}
            </div>
            {!showForm && (
               <div className="search-container" style={{ width: '100%' }}>
                  <FaSearch className="search-icon" />
                  <input type="text" placeholder="Search subjects..." value={search}
                     onChange={(e) => setSearch(e.target.value)} className="search-bar"
                     />
               </div>
            )}
         </div>

         <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {showForm ? (
               <div className="premium-glass-card" style={{ borderTop: '4px solid #8b5cf6' }}>
                  <h3 style={{ margin: '0 0 20px', color: '#1e293b', fontSize: '18px' }}>
                     <FaPlus color="#a855f7" /> {editId ? "Edit Subject" : "Add New Subject"}
                  </h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginBottom: "20px" }}>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}><FaGraduationCap /> Select Course Program</label>
                        <select value={courseType} onChange={(e) => { setCourseType(e.target.value); setDeptType(""); }} className="premium-input" style={{ margin: 0 }}>
                           <option value="">-- Select Course --</option>
                           {dynamicCourses.map((c, i) => <option key={i} value={c}>{c}</option>)}
                        </select>
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}><FaBuilding /> Select Department</label>
                        <select value={deptType} onChange={(e) => setDeptType(e.target.value)} className="premium-input" disabled={!courseType} style={{ margin: 0 }}>
                           <option value="">-- Select Department --</option>
                           {availableDepartments.map((d, i) => <option key={i} value={d}>{d}</option>)}
                        </select>
                     </div>
                  </div>
                  <div style={{ marginBottom: '20px' }}>
                     <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}><FaAsterisk /> Subject Name</label>
                     <input type="text" placeholder="e.g. Data Structures and Algorithms" value={subjectName}
                        onChange={(e) => setSubjectName(e.target.value)} className="premium-input" disabled={!deptType} style={{ margin: 0 }} />
                  </div>
                  <button onClick={handleAdd} className="premium-btn" disabled={loading || !courseType || !deptType || !subjectName.trim()}
                     style={{ width: "100%", padding: '16px', fontSize: '16px', background: 'linear-gradient(135deg, #8b5cf6, #d946ef)', opacity: (!courseType || !deptType || !subjectName.trim()) ? 0.6 : 1 }}>
                     <FaPlus /> {loading ? 'Saving...' : editId ? "Update Subject" : "Register Subject"}
                  </button>
               </div>
            ) : (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b', margin: 0 }}>Subject Catalog</h3>
                     <span style={{ background: '#f3e8ff', color: '#7e22ce', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
                        Total: {subjectList.length}
                     </span>
                  </div>
                  {filtered.length === 0 ? (
                     <div style={{ padding: '40px', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', color: '#94a3b8', border: '2px dashed #e2e8f0' }}>
                        <FaBook style={{ fontSize: '40px', marginBottom: '10px', opacity: 0.3 }} />
                        <p>No subjects found.</p>
                     </div>
                  ) : (
                     <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#ffffff' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
                           <thead>
                              <tr style={{ background: '#f8fafc', color: '#475569', fontSize: '14px' }}>
                                 <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Subject Name</th>
                                 <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Department</th>
                                 <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Course</th>
                                 <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0', textAlign: 'center' }}>Actions</th>
                              </tr>
                           </thead>
                           <tbody>
                              {filtered.map((s, index) => (
                                 <tr key={s._id || index} style={{ borderBottom: '1px solid #e2e8f0', background: index % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                                    <td style={{ padding: '16px', fontWeight: '600', color: '#0f172a' }}>{s.subjectName}</td>
                                    <td style={{ padding: '16px', color: '#64748b', fontSize: '14px' }}><FaBuilding style={{ marginRight: '4px', opacity: 0.5 }} />{s.department}</td>
                                    <td style={{ padding: '16px', color: '#64748b', fontSize: '14px' }}><FaGraduationCap style={{ marginRight: '4px', opacity: 0.5 }} />{s.course}</td>
                                    <td style={{ padding: '16px', textAlign: 'center' }}>
                                       <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                                          <button onClick={() => handleEdit(s)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#eff6ff', color: '#3b82f6', border: '1px solid #bfdbfe', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>
                                             <FaEdit /> Edit
                                          </button>
                                          <button onClick={() => handleDelete(s)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>
                                             <FaTrash /> Delete
                                          </button>
                                       </div>
                                    </td>
                                 </tr>
                              ))}
                           </tbody>
                        </table>
                     </div>
                  )}
               </div>
            )}
         </div>
      </div>
   );
};

export default AddSubject;
