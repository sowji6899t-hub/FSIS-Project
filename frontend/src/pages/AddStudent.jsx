import React, { useState, useEffect } from "react";
import { FaUserGraduate, FaIdCard, FaEnvelope, FaPhone, FaBookReader, FaCalendarCheck, FaTransgender, FaBuilding, FaMapMarkerAlt, FaSearch, FaTrash, FaUserPlus, FaEdit } from "react-icons/fa";
import api from "../utils/api";
import './PremiumModules.css';

const AddStudent = () => {
   const [studentList, setStudentList] = useState([]);
   const [search, setSearch] = useState("");
   const [showForm, setShowForm] = useState(false);

   const [student, setStudent] = useState({
      studentId: "", name: "", email: "", phone: "", course: "",
      year: "", gender: "", department: "", address: "",
   });
   const [editId, setEditId] = useState(null);
   const [addedCourses, setAddedCourses] = useState([]);
   const [addedDepartments, setAddedDepartments] = useState([]);

   const handleChange = (e) => setStudent({ ...student, [e.target.name]: e.target.value });

   useEffect(() => {
      fetchStudents();
      loadMetadata();
   }, []);

   const loadMetadata = async () => {
      try {
         const [coursesRes, deptsRes] = await Promise.all([
            api.get('/academic/courses'),
            api.get('/academic/departments')
         ]);
         setAddedCourses(coursesRes.data.map(c => c.name));
         setAddedDepartments(deptsRes.data);
      } catch (err) {
         setAddedCourses(JSON.parse(localStorage.getItem('added_courses') || '[]'));
         setAddedDepartments(JSON.parse(localStorage.getItem('added_departments') || '[]'));
      }
   };

   const fetchStudents = async () => {
      try {
         const res = await api.get('/admin/users?role=student');
         setStudentList(res.data);
      } catch (err) {
         console.error(err);
      }
   };

   const openForm = () => {
      setEditId(null);
      setStudent({ studentId: "", name: "", email: "", phone: "", course: "", year: "", gender: "", department: "", address: "" });
      setShowForm(true);
   };

   const handleEdit = (s) => {
      setEditId(s._id);
      setStudent({
         studentId: s.studentId || "", name: s.name || "", email: s.email || "",
         phone: s.phone || "", course: s.course || "", year: s.year || "",
         gender: s.gender || "", department: s.department || "", address: s.address || ""
      });
      setShowForm(true);
   };

   const handleAddStudent = async () => {
      if (!student.name || !student.email || !student.department) {
         alert("Please fill name, email and department");
         return;
      }

      try {
         if (editId) {
            await api.put(`/admin/users/${editId}`, student);
            alert("Student Updated Successfully!");
         } else {
            await api.post('/auth/register', {
               name: student.name,
               email: student.email,
               password: "password123", // default password for testing
               role: "student",
               department: student.department,
               studentId: student.studentId,
               phone: student.phone,
               course: student.course,
               year: student.year,
               gender: student.gender,
               address: student.address
            });
            alert("Student Added! Default password is 'password123'");
         }
         fetchStudents();
         setStudent({ studentId: "", name: "", email: "", phone: "", course: "", year: "", gender: "", department: "", address: "" });
         setEditId(null);
         setShowForm(false);
      } catch (err) {
         alert(err.response?.data?.message || "Error saving student");
      }
   };

   const handleDelete = async (id) => {
      if (!window.confirm("Are you sure you want to remove this student?")) return;
      try {
         await api.delete(`/admin/users/${id}`);
         fetchStudents();
      } catch (err) {
         alert("Error deleting student");
      }
   };

   const filteredStudents = studentList.filter((s) =>
      (s.name && s.name.toLowerCase().includes(search.toLowerCase())) ||
      (s.studentId && s.studentId.toLowerCase().includes(search.toLowerCase())) ||
      (s.email && s.email.toLowerCase().includes(search.toLowerCase()))
   );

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
               <h2><FaUserGraduate style={{ color: '#8b5cf6' }} /> Student Enrollment</h2>
               {!showForm && (
                  <button 
                     onClick={openForm} 
                     className="premium-btn" 
                     style={{ background: '#8b5cf6', color: 'white', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                     <FaUserPlus /> Add Student
                  </button>
               )}
            </div>

            {!showForm && (
               <div className="search-container" style={{ width: '100%' }}>
                  <FaSearch className="search-icon" />
                  <input
                     type="text"
                     placeholder="Search by name, ID, or email..."
                     value={search}
                     onChange={(e) => setSearch(e.target.value)}
                     className="search-bar"
                  />
               </div>
            )}
         </div>

         <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {showForm ? (
               <div className="premium-glass-card" style={{ borderTop: '4px solid #8b5cf6' }}>
                  
                  {/* REGISTRATION FORM */}
                  <h3 style={{ margin: '0 0 25px', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                     <FaUserPlus color="#a855f7" /> Enrollment Details
                  </h3>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaIdCard /> Student ID</label>
                        <input name="studentId" placeholder="e.g. STU2026-###" value={student.studentId} onChange={handleChange} className="premium-input" style={{ margin:0, borderColor: student.studentId ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaUserGraduate /> Full Name</label>
                        <input name="name" placeholder="Alice Smith" value={student.name} onChange={handleChange} className="premium-input" style={{ margin:0, borderColor: student.name ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaEnvelope /> Email Address</label>
                        <input type="email" name="email" placeholder="alice@student.edu" value={student.email} onChange={handleChange} className="premium-input" style={{ margin:0, borderColor: student.email ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaPhone /> Phone Number</label>
                        <input type="tel" name="phone" placeholder="+1 (555) 000-0000" value={student.phone} onChange={handleChange} className="premium-input" style={{ margin:0, borderColor: student.phone ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaBookReader /> Course</label>
                        <select 
                           name="course" 
                           value={student.course} 
                           onChange={(e) => setStudent({ ...student, course: e.target.value, department: "" })} 
                           className="premium-input" 
                           style={{ margin:0, borderColor: student.course ? '#c084fc' : '#cbd5e1' }}
                        >
                           <option value="">Select Course</option>
                           {addedCourses.map((c, i) => (
                              <option key={i} value={c}>{c}</option>
                           ))}
                        </select>
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaBuilding /> Department</label>
                        <select 
                           name="department" 
                           value={student.department} 
                           onChange={handleChange} 
                           className="premium-input" 
                           style={{ margin:0, borderColor: student.department ? '#c084fc' : '#cbd5e1', opacity: !student.course ? 0.6 : 1 }}
                           disabled={!student.course}
                        >
                           <option value="">Select Department</option>
                           {addedDepartments
                              .filter(d => d.course === student.course)
                              .map((d, i) => (
                                 <option key={i} value={d.department}>{d.department}</option>
                              ))
                           }
                        </select>
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaCalendarCheck /> Academic Year</label>
                        <input name="year" placeholder="e.g. 1st Year" value={student.year} onChange={handleChange} className="premium-input" style={{ margin:0, borderColor: student.year ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaTransgender /> Gender</label>
                        <select name="gender" value={student.gender} onChange={handleChange} className="premium-input" style={{ margin:0, borderColor: student.gender ? '#c084fc' : '#cbd5e1' }}>
                           <option value="">Select Gender</option><option>Male</option><option>Female</option><option>Other</option>
                        </select>
                     </div>
                     <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaMapMarkerAlt /> Permanent Address</label>
                        <textarea name="address" placeholder="Full residential address..." value={student.address} onChange={handleChange} className="premium-input" style={{ margin:0, borderColor: student.address ? '#c084fc' : '#cbd5e1', minHeight: '80px', resize: 'vertical' }} />
                     </div>
                  </div>

                  <hr style={{ border: 'none', borderTop: '1px dashed #cbd5e1', margin: '25px 0' }} />

                  <button 
                     onClick={handleAddStudent} 
                     className="premium-btn" 
                     style={{ width: "100%", padding: '16px', fontSize: '16px', background: 'linear-gradient(135deg, #8b5cf6, #d946ef)', boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)' }}
                  >
                     <FaUserPlus /> {editId ? "Update Enrollment" : "Authorize Enrollment"}
                  </button>
               </div>
            ) : (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* STUDENT DIRECTORY */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b', margin: 0 }}>Enrolled Students</h3>
                     <span style={{ background: '#f3e8ff', color: '#7e22ce', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        Total: {studentList.length}
                     </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                     {filteredStudents.length === 0 ? (
                        <div style={{ padding: '40px', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', color: '#94a3b8', border: '2px dashed #e2e8f0' }}>
                           <FaUserGraduate style={{ fontSize: '40px', marginBottom: '10px', opacity: 0.3 }} />
                           <p>No students match your criteria.</p>
                        </div>
                     ) : (
                        <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#ffffff' }}>
                           <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
                              <thead>
                                 <tr style={{ background: '#f8fafc', color: '#475569', fontSize: '14px' }}>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Student Name</th>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Student ID</th>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Department</th>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Contact Info</th>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0', textAlign: 'center' }}>Actions</th>
                                 </tr>
                              </thead>
                              <tbody>
                                 {filteredStudents.map((s, index) => (
                                    <tr key={index} style={{ borderBottom: '1px solid #e2e8f0', transition: 'background 0.2s', ...((index % 2 === 0) ? { background: '#ffffff' } : { background: '#f8fafc' }) }}>
                                       <td style={{ padding: '16px' }}>
                                          <div style={{ fontWeight: '600', color: '#0f172a' }}>{s.name}</div>
                                       </td>
                                       <td style={{ padding: '16px', color: '#64748b', fontSize: '14px' }}>
                                          {s.studentId || 'N/A'}
                                       </td>
                                       <td style={{ padding: '16px', color: '#64748b', fontSize: '14px' }}>
                                          {s.department || 'N/A'}
                                       </td>
                                       <td style={{ padding: '16px', color: '#475569', fontSize: '13px' }}>
                                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}><FaEnvelope color="#94a3b8" /> {s.email}</div>
                                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FaPhone color="#94a3b8" /> {s.phone || 'N/A'}</div>
                                       </td>
                                       <td style={{ padding: '16px', textAlign: 'center' }}>
                                          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                                             <button onClick={() => handleEdit(s)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#eff6ff', color: '#3b82f6', border: '1px solid #bfdbfe', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', transition: '0.2s' }}>
                                                <FaEdit /> Edit
                                             </button>
                                             <button onClick={() => handleDelete(s._id)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', transition: '0.2s' }}>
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

export default AddStudent;