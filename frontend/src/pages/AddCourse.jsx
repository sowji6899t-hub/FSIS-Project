import React, { useState, useEffect } from "react";
import api from '../utils/api';
import { FaBookOpen, FaPlus, FaCheckCircle, FaGraduationCap, FaSearch, FaTrash, FaEdit } from "react-icons/fa";
import './PremiumModules.css';

const AddCourse = () => {
   const [courseList, setCourseList] = useState([]);
   const [search, setSearch] = useState("");
   const [showForm, setShowForm] = useState(false);
   const [editId, setEditId] = useState(null);
   const [courseType, setCourseType] = useState("");
   const [msg, setMsg] = useState("");
   const [loading, setLoading] = useState(false);

   useEffect(() => { fetchCourses(); }, []);

   const fetchCourses = async () => {
      try {
         const res = await api.get('/academic/courses');
         setCourseList(res.data);
         // Keep localStorage in sync for other modules
         localStorage.setItem('added_courses', JSON.stringify(res.data.map(c => c.name)));
      } catch (err) {
         console.error("Error fetching courses:", err);
         // Fallback to localStorage
         setCourseList(JSON.parse(localStorage.getItem('added_courses') || '[]').map(n => ({ name: n })));
      }
   };

   const openForm = () => { setEditId(null); setCourseType(""); setShowForm(true); };

   const handleEdit = (course) => {
      setEditId(course._id);
      setCourseType(course.name);
      setShowForm(true);
   };

   const handleAddCourse = async (e) => {
      e.preventDefault();
      if (!courseType.trim()) { alert("Please type a course to add."); return; }
      setLoading(true);
      try {
         if (editId) {
            await api.put(`/academic/courses/${editId}`, { name: courseType.trim() });
            setMsg(`Course updated successfully!`);
         } else {
            await api.post('/academic/courses', { name: courseType.trim() });
            setMsg(`Course '${courseType.trim()}' added successfully!`);
         }
         await fetchCourses();
      } catch (err) {
         alert(err.response?.data?.message || "Error saving course");
      } finally {
         setLoading(false);
         setTimeout(() => setMsg(""), 4000);
         setCourseType("");
         setEditId(null);
         setShowForm(false);
      }
   };

   const handleDelete = async (course) => {
      if (!window.confirm(`Are you sure you want to delete '${course.name}'?`)) return;
      try {
         await api.delete(`/academic/courses/${course._id}`);
         await fetchCourses();
      } catch (err) {
         alert("Error deleting course");
      }
   };

   const filteredCourses = courseList.filter(c =>
      (c.name || c).toLowerCase().includes(search.toLowerCase())
   );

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
               <h2><FaBookOpen style={{ color: '#8b5cf6' }} /> Course Program Management</h2>
               {!showForm && (
                  <button onClick={openForm} className="premium-btn"
                     style={{ background: '#8b5cf6', color: 'white', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                     <FaPlus /> Add Course
                  </button>
               )}
            </div>
            {!showForm && (
               <div className="search-container" style={{ width: '100%' }}>
                  <FaSearch className="search-icon" />
                  <input type="text" placeholder="Search courses..." value={search}
                     onChange={(e) => setSearch(e.target.value)} className="search-bar"
                     />
               </div>
            )}
         </div>

         {msg && (
            <div style={{ background: '#fdf4ff', color: '#86198f', padding: '15px 20px', borderRadius: '12px', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px', border: '1px solid #f0abfc' }}>
               <FaCheckCircle size={18} /> <strong>Success:</strong> {msg}
            </div>
         )}

         <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {showForm ? (
               <div className="premium-glass-card" style={{ borderTop: '4px solid #8b5cf6' }}>
                  <h3 style={{ margin: '0 0 25px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                     <FaGraduationCap color="#a855f7" /> Course Details
                  </h3>
                  <form onSubmit={handleAddCourse} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>Course Type / Level</label>
                        <input type="text" placeholder="Enter Course name" value={courseType}
                           onChange={(e) => setCourseType(e.target.value)} className="premium-input"
                           style={{ padding: '12px 15px', borderColor: courseType ? '#c084fc' : '#cbd5e1' }} required />
                     </div>
                     <button type="submit" className="premium-btn" disabled={loading}
                        style={{ width: '100%', padding: '16px', fontSize: '16px', background: 'linear-gradient(135deg, #8b5cf6, #d946ef)', boxShadow: '0 10px 15px -3px rgba(139, 92, 246, 0.3)' }}>
                        <FaPlus /> {loading ? 'Saving...' : editId ? "Update Course" : "Save Course"}
                     </button>
                  </form>
               </div>
            ) : (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b', margin: 0 }}>Available Courses</h3>
                     <span style={{ background: '#f3e8ff', color: '#7e22ce', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
                        Total: {courseList.length}
                     </span>
                  </div>
                  {filteredCourses.length === 0 ? (
                     <div style={{ padding: '40px', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', color: '#94a3b8', border: '2px dashed #e2e8f0' }}>
                        <FaBookOpen style={{ fontSize: '40px', marginBottom: '10px', opacity: 0.3 }} />
                        <p>No courses found. Add one using the button above.</p>
                     </div>
                  ) : (
                     <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#ffffff' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
                           <thead>
                              <tr style={{ background: '#f8fafc', color: '#475569', fontSize: '14px' }}>
                                 <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Course Name</th>
                                 <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Status</th>
                                 <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0', textAlign: 'center' }}>Actions</th>
                              </tr>
                           </thead>
                           <tbody>
                              {filteredCourses.map((c, index) => (
                                 <tr key={c._id || index} style={{ borderBottom: '1px solid #e2e8f0', background: index % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                                    <td style={{ padding: '16px' }}>
                                       <div style={{ fontWeight: '600', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                          <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#f3e8ff', color: '#a855f7', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                             <FaGraduationCap />
                                          </div>
                                          {c.name || c}
                                       </div>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                       <span style={{ background: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                                          ● Active
                                       </span>
                                    </td>
                                    <td style={{ padding: '16px', textAlign: 'center' }}>
                                       <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                                          <button onClick={() => handleEdit(c)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#eff6ff', color: '#3b82f6', border: '1px solid #bfdbfe', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>
                                             <FaEdit /> Edit
                                          </button>
                                          <button onClick={() => handleDelete(c)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>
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

export default AddCourse;
