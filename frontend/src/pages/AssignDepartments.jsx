import React, { useState, useEffect } from "react";
import api from '../utils/api';
import { FaBuilding, FaSearch, FaTrash, FaGraduationCap, FaPlus, FaEdit, FaCheckCircle } from "react-icons/fa";
import './PremiumModules.css';

const AssignDepartments = () => {
   const [departmentList, setDepartmentList] = useState([]);
   const [dynamicCourses, setDynamicCourses] = useState([]);
   const [search, setSearch] = useState("");
   const [showForm, setShowForm] = useState(false);
   const [deptData, setDeptData] = useState({ course: "", department: "" });
   const [editId, setEditId] = useState(null);
   const [msg, setMsg] = useState("");
   const [loading, setLoading] = useState(false);

   useEffect(() => {
      fetchCourses();
      fetchDepartments();
   }, []);

   const fetchCourses = async () => {
      try {
         const res = await api.get('/academic/courses');
         setDynamicCourses(res.data.map(c => c.name));
         localStorage.setItem('added_courses', JSON.stringify(res.data.map(c => c.name)));
      } catch {
         setDynamicCourses(JSON.parse(localStorage.getItem('added_courses') || '[]'));
      }
   };

   const fetchDepartments = async () => {
      try {
         const res = await api.get('/academic/departments');
         setDepartmentList(res.data);
         localStorage.setItem('added_departments', JSON.stringify(res.data));
      } catch {
         setDepartmentList(JSON.parse(localStorage.getItem('added_departments') || '[]'));
      }
   };

   const handleChange = (e) => {
      const { name, value } = e.target;
      setDeptData(name === "course" ? { course: value, department: "" } : { ...deptData, [name]: value });
   };

   const openForm = () => { setEditId(null); setDeptData({ course: "", department: "" }); setShowForm(true); };

   const handleEdit = (dept) => {
      setEditId(dept._id);
      setDeptData({ course: dept.course, department: dept.department });
      setShowForm(true);
   };

   const handleAssign = async () => {
      if (!deptData.course || !deptData.department.trim()) {
         alert("Please select a course and enter a department name.");
         return;
      }
      setLoading(true);
      try {
         if (editId) {
            await api.put(`/academic/departments/${editId}`, deptData);
            setMsg("Department updated successfully!");
         } else {
            await api.post('/academic/departments', deptData);
            setMsg("Department added successfully!");
         }
         await fetchDepartments();
      } catch (err) {
         alert(err.response?.data?.message || "Error saving department");
      } finally {
         setLoading(false);
         setTimeout(() => setMsg(""), 4000);
         setDeptData({ course: "", department: "" });
         setEditId(null);
         setShowForm(false);
      }
   };

   const handleDelete = async (dept) => {
      if (!window.confirm("Are you sure you want to remove this department?")) return;
      try {
         await api.delete(`/academic/departments/${dept._id}`);
         await fetchDepartments();
      } catch { alert("Error deleting department"); }
   };

   const filtered = departmentList.filter(d => {
      const term = search.toLowerCase();
      return d.department?.toLowerCase().includes(term) || d.course?.toLowerCase().includes(term);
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
               <h2><FaBuilding style={{ color: '#8b5cf6' }} /> Department Management</h2>
               {!showForm && (
                  <button onClick={openForm} className="premium-btn"
                     style={{ background: '#8b5cf6', color: 'white', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                     <FaPlus /> Add Department
                  </button>
               )}
            </div>
            {!showForm && (
               <div className="search-container" style={{ width: '100%' }}>
                  <FaSearch className="search-icon" />
                  <input type="text" placeholder="Search departments or courses..." value={search}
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
               <div className="premium-glass-card fade-in" style={{ borderTop: '4px solid #8b5cf6' }}>
                  <h3 style={{ margin: '0 0 20px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                     <FaPlus color="#a855f7" /> {editId ? "Edit Department" : "Map New Department"}
                  </h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginBottom: "20px" }}>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>
                           <FaGraduationCap /> Select Course
                        </label>
                        <select name="course" value={deptData.course} onChange={handleChange} className="premium-input"
                           style={{ borderColor: deptData.course ? '#c084fc' : '#cbd5e1', margin: 0 }}>
                           <option value="">Select Course</option>
                           {dynamicCourses.map((c, i) => <option key={i} value={c}>{c}</option>)}
                        </select>
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '14px' }}>
                           <FaBuilding /> Department Name
                        </label>
                        <input type="text" name="department" placeholder="Enter Department Name" value={deptData.department}
                           onChange={handleChange} className="premium-input"
                           style={{ borderColor: deptData.department ? '#c084fc' : '#cbd5e1', margin: 0 }}
                           disabled={!deptData.course} />
                     </div>
                  </div>
                  <button onClick={handleAssign} className="premium-btn" disabled={loading || !deptData.course || !deptData.department}
                     style={{ width: "100%", padding: '16px', fontSize: '16px', background: 'linear-gradient(135deg, #8b5cf6, #d946ef)', opacity: (!deptData.course || !deptData.department) ? 0.6 : 1 }}>
                     <FaPlus /> {loading ? 'Saving...' : editId ? "Update Department" : "Save Department"}
                  </button>
               </div>
            ) : (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b', margin: 0 }}>Configured Departments</h3>
                     <span style={{ background: '#f1f5f9', color: '#64748b', padding: '6px 14px', borderRadius: '12px', fontSize: '13px', fontWeight: 'bold' }}>
                        Total: {departmentList.length}
                     </span>
                  </div>
                  {filtered.length === 0 ? (
                     <div style={{ padding: '40px', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', color: '#94a3b8', border: '2px dashed #e2e8f0' }}>
                        <FaBuilding style={{ fontSize: '40px', marginBottom: '10px', opacity: 0.3 }} />
                        <p>No departments configured yet.</p>
                     </div>
                  ) : (
                     <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#ffffff' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
                           <thead>
                              <tr style={{ background: '#f8fafc', color: '#475569', fontSize: '14px' }}>
                                 <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Department Name</th>
                                 <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Associated Course</th>
                                 <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0', textAlign: 'center' }}>Actions</th>
                              </tr>
                           </thead>
                           <tbody>
                              {filtered.map((d, index) => (
                                 <tr key={d._id || index} style={{ borderBottom: '1px solid #e2e8f0', background: index % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                                    <td style={{ padding: '16px', fontWeight: '600', color: '#0f172a' }}>{d.department}</td>
                                    <td style={{ padding: '16px', color: '#64748b', fontSize: '14px' }}>
                                       <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#f8fafc', padding: '4px 10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                                          <FaGraduationCap style={{ opacity: 0.5 }} /> {d.course}
                                       </div>
                                    </td>
                                    <td style={{ padding: '16px', textAlign: 'center' }}>
                                       <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                                          <button onClick={() => handleEdit(d)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#eff6ff', color: '#3b82f6', border: '1px solid #bfdbfe', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>
                                             <FaEdit /> Edit
                                          </button>
                                          <button onClick={() => handleDelete(d)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>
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

export default AssignDepartments;