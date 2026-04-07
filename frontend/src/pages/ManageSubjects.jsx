import React, { useState, useEffect } from "react";
import { FaBook, FaBuilding, FaUserTie, FaSearch, FaTrash, FaPlusCircle, FaNetworkWired, FaEdit } from "react-icons/fa";
import api from "../utils/api";
import './PremiumModules.css';

const ManageSubjects = ({ searchQuery = "" }) => {
   const [subjectList, setSubjectList] = useState(() => JSON.parse(localStorage.getItem("mapped_subjects") || "[]"));
   const [faculties, setFaculties] = useState([]);
   const [search, setSearch] = useState("");
   const [showForm, setShowForm] = useState(false);

   const [mapping, setMapping] = useState({
      courseType: "",
      department: "",
      faculty: "",
      subjectName: "",
   });
   const [editIndex, setEditIndex] = useState(null);

   const [dynamicCourses, setDynamicCourses] = useState([]);
   const [allSubjects, setAllSubjects] = useState([]);

   useEffect(() => {
      const fetchFaculties = async () => {
         try {
            const res = await api.get('/admin/users?role=faculty');
            setFaculties(res.data);
         } catch (err) {
            console.error("Error fetching faculties linking", err);
         }
      };
      fetchFaculties();

      const fetchMetadata = async () => {
         try {
            const [coursesRes, subjectsRes] = await Promise.all([
               api.get('/academic/courses'),
               api.get('/academic/subjects')
            ]);
            setDynamicCourses(coursesRes.data.map(c => c.name));
            setAllSubjects(subjectsRes.data);
         } catch (err) {
            setDynamicCourses(JSON.parse(localStorage.getItem('added_courses') || '[]'));
            setAllSubjects(JSON.parse(localStorage.getItem('added_subjects') || '[]'));
         }
      };
      fetchMetadata();
   }, []);

   const availableDepartments = [...new Set(allSubjects.filter(s => s.course === mapping.courseType).map(s => s.department))];
   const availableSubjectNames = [...new Set(allSubjects.filter(s => s.course === mapping.courseType && s.department === mapping.department).map(s => s.subjectName))];

   const handleChange = (e) => {
      const { name, value } = e.target;
      if (name === "courseType") {
         setMapping({ ...mapping, courseType: value, department: "", subjectName: "" });
      } else if (name === "department") {
         setMapping({ ...mapping, department: value, subjectName: "" });
      } else {
         setMapping({ ...mapping, [name]: value });
      }
   };

   const openForm = () => {
      setEditIndex(null);
      setMapping({ courseType: "", department: "", faculty: "", subjectName: "" });
      setShowForm(true);
   };

   const handleEdit = (index) => {
      setEditIndex(index);
      setMapping(subjectList[index]);
      setShowForm(true);
   };

   const handleAddSubject = () => {
      if (!mapping.courseType || !mapping.department || !mapping.faculty || !mapping.subjectName) {
         alert("Please complete the entire mapping trace (Course -> Dept -> Faculty -> Subject).");
         return;
      }

      let newList;
      if (editIndex !== null) {
         newList = [...subjectList];
         newList[editIndex] = mapping;
         alert("Mapping Updated Successfully!");
      } else {
         newList = [...subjectList, mapping];
         alert("Mapping Established Successfully!");
      }

      setSubjectList(newList);
      localStorage.setItem('mapped_subjects', JSON.stringify(newList));

      setMapping({
         courseType: "",
         department: "",
         faculty: "",
         subjectName: "",
      });
      setEditIndex(null);
      setShowForm(false);
   };

   const handleDelete = (index) => {
      if (!window.confirm("Are you sure you want to destroy this mapping?")) return;
      const newList = subjectList.filter((_, i) => i !== index);
      setSubjectList(newList);
      localStorage.setItem('mapped_subjects', JSON.stringify(newList));
   };

   const filtered = subjectList.filter((s) => {
      const term = (searchQuery || search).toLowerCase();
      return (
         (s.subjectName && s.subjectName.toLowerCase().includes(term)) ||
         (s.courseType && s.courseType.toLowerCase().includes(term)) ||
         (s.department && s.department.toLowerCase().includes(term)) ||
         (s.faculty && s.faculty.toLowerCase().includes(term))
      );
   });

   return (
      <div className="premium-wrapper fade-in" style={{ maxWidth: '1200px' }}>
         <div className="premium-header" style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
            {showForm && (
               <div style={{ marginBottom: '-5px' }}>
                  <button 
                     onClick={() => setShowForm(false)} 
                     className="premium-btn" 
                     style={{ background: '#f1f5f9', color: '#475569', boxShadow: 'none', padding: '6px 14px', display: 'inline-flex', alignItems: 'center', border: '1px solid #cbd5e1', fontSize: '14px' }}
                  >
                     ← Back
                  </button>
               </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
               <h2><FaNetworkWired style={{ color: '#d946ef' }} /> Map Course</h2>
               {!showForm && (
                  <button 
                     onClick={openForm} 
                     className="premium-btn" 
                     style={{ background: '#d946ef', color: 'white', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                     <FaPlusCircle /> Add Mapping
                  </button>
               )}
            </div>

            {!showForm && (
               <div className="search-container" style={{ width: '100%' }}>
                  <FaSearch className="search-icon" />
                  <input
                     type="text"
                     placeholder="Search mappings..."
                     value={search}
                     onChange={(e) => setSearch(e.target.value)}
                     className="search-bar"
                  />
               </div>
            )}
         </div>

         <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {showForm ? (
               <div className="premium-glass-card fade-in" style={{ borderTop: '4px solid #d946ef' }}>
                  <h3 style={{ margin: '0 0 25px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                     <FaPlusCircle color="#d946ef" /> Create New Map Trace
                  </h3>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaBook /> Course Type</label>
                        <select name="courseType" value={mapping.courseType} onChange={handleChange} className="premium-input" style={{ margin:0, borderColor: mapping.courseType ? '#f472b6' : '#cbd5e1' }}>
                           <option value="">Select Course</option>
                           {dynamicCourses.map((c, i) => <option key={i} value={c}>{c}</option>)}
                        </select>
                     </div>

                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaBuilding /> Department</label>
                        <select
                           name="department"
                           value={mapping.department}
                           onChange={handleChange}
                           className="premium-input"
                           disabled={!mapping.courseType}
                           style={{ margin:0, borderColor: mapping.department ? '#f472b6' : '#cbd5e1', opacity: !mapping.courseType ? 0.6 : 1 }}
                        >
                           <option value="">Select Department</option>
                           {availableDepartments.map((d, i) => <option key={i} value={d}>{d}</option>)}
                        </select>
                     </div>

                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaUserTie /> Assign Faculty</label>
                        <select name="faculty" value={mapping.faculty} onChange={handleChange} className="premium-input" style={{ margin:0, borderColor: mapping.faculty ? '#f472b6' : '#cbd5e1' }}>
                           <option value="">Select Faculty</option>
                           {faculties.map((f) => <option key={f._id} value={f.name}>{f.name} {f.employeeId && `(${f.employeeId})`}</option>)}
                        </select>
                     </div>

                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaBook /> Subject</label>
                        <select
                           name="subjectName"
                           value={mapping.subjectName}
                           onChange={handleChange}
                           className="premium-input"
                           disabled={!mapping.department}
                           style={{ margin:0, borderColor: mapping.subjectName ? '#f472b6' : '#cbd5e1', opacity: !mapping.department ? 0.6 : 1 }}
                        >
                           <option value="">Select Subject</option>
                           {availableSubjectNames.map((s, i) => <option key={i} value={s}>{s}</option>)}
                        </select>
                     </div>
                  </div>

                  <hr style={{ border: 'none', borderTop: '1px dashed #cbd5e1', margin: '25px 0' }} />

                  <button 
                     onClick={handleAddSubject} 
                     className="premium-btn" 
                     style={{ width: "100%", padding: '16px', fontSize: '16px', background: 'linear-gradient(135deg, #d946ef, #8b5cf6)', boxShadow: '0 4px 15px rgba(217, 70, 239, 0.4)' }}
                  >
                     <FaPlusCircle /> {editIndex !== null ? "Update Mapping Trace" : "Establish Mapping"}
                  </button>
               </div>
            ) : (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b', margin: 0 }}>Active Integrations</h3>
                     <span style={{ background: '#fae8ff', color: '#a21caf', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        Total: {subjectList.length}
                     </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                     {filtered.length === 0 ? (
                        <div style={{ padding: '40px', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', color: '#94a3b8', border: '2px dashed #e2e8f0' }}>
                           <FaNetworkWired style={{ fontSize: '40px', marginBottom: '10px', opacity: 0.3 }} />
                           <p>No active mappings established yet match your criteria.</p>
                        </div>
                     ) : (
                        <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#ffffff' }}>
                           <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
                              <thead>
                                 <tr style={{ background: '#f8fafc', color: '#475569', fontSize: '14px' }}>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Subject Details</th>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Faculty Assigned</th>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0', textAlign: 'center' }}>Actions</th>
                                 </tr>
                              </thead>
                              <tbody>
                                 {filtered.map((s, index) => (
                                    <tr key={index} style={{ borderBottom: '1px solid #e2e8f0', transition: 'background 0.2s', ...((index % 2 === 0) ? { background: '#ffffff' } : { background: '#f8fafc' }) }}>
                                       <td style={{ padding: '16px' }}>
                                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                                             <span style={{ background: '#f3e8ff', color: '#7e22ce', padding: '4px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold' }}>{s.courseType}</span>
                                             <span style={{ background: '#f1f5f9', color: '#475569', padding: '4px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold' }}>{s.department}</span>
                                          </div>
                                          <h4 style={{ margin: 0, fontSize: '16px', color: '#0f172a' }}>{s.subjectName}</h4>
                                       </td>
                                       <td style={{ padding: '16px', color: '#64748b', fontSize: '14px' }}>
                                          <FaUserTie style={{ marginRight: '5px', opacity: 0.5 }} /> {s.faculty}
                                       </td>
                                       <td style={{ padding: '16px', textAlign: 'center', width: '200px' }}>
                                          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                                             <button onClick={() => handleEdit(index)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#eff6ff', color: '#3b82f6', border: '1px solid #bfdbfe', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', transition: '0.2s' }}>
                                                <FaEdit /> Edit
                                             </button>
                                             <button onClick={() => handleDelete(index)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', transition: '0.2s' }}>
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
               </div>
            )}
         </div>
      </div>
   );
};

export default ManageSubjects;