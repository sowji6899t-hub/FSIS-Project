import React, { useState, useEffect } from "react";
import { FaUserTie, FaUserPlus, FaSearch, FaTrash, FaIdBadge, FaEnvelope, FaPhone, FaTransgender, FaBriefcase, FaGraduationCap, FaHistory, FaCalendarAlt, FaMapMarkerAlt, FaEdit } from "react-icons/fa";
import api from "../utils/api";
import './PremiumModules.css';

const AddFaculty = () => {
   const [facultyList, setFacultyList] = useState([]);
   const [search, setSearch] = useState("");
   const [showForm, setShowForm] = useState(false);

   const [faculty, setFaculty] = useState({
      name: "", email: "", mobile: "", gender: "",
      designation: "", employeeId: "", address: "", qualification: "",
      experience: "", dob: ""
   });
   const [editId, setEditId] = useState(null);

   const [otherInputs, setOtherInputs] = useState({
      gender: "", designation: ""
   });

   const handleChange = (e) => setFaculty({ ...faculty, [e.target.name]: e.target.value });
   const handleOtherChange = (e) => setOtherInputs({ ...otherInputs, [e.target.name]: e.target.value });

   useEffect(() => {
      fetchFaculty();
   }, []);

   const fetchFaculty = async () => {
      try {
         const res = await api.get('/admin/users?role=faculty');
         setFacultyList(res.data);
      } catch (err) {
         console.error(err);
      }
   };

   const openForm = () => {
      setEditId(null);
      setFaculty({ name: "", email: "", mobile: "", gender: "", designation: "", employeeId: "", address: "", qualification: "", experience: "", dob: "" });
      setOtherInputs({ gender: "", designation: "" });
      setShowForm(true);
   };

   const handleEdit = (f) => {
      setEditId(f._id);
      
      const isOtherGender = ["Male", "Female"].includes(f.gender) === false && f.gender !== "";
      const isOtherDesignation = ["Professor", "Assistant Professor", "Associate Professor", "Lecturer"].includes(f.designation) === false && f.designation !== "";

      setFaculty({
         name: f.name || "", email: f.email || "", mobile: f.mobile || "", 
         gender: isOtherGender ? "Other" : (f.gender || ""), 
         designation: isOtherDesignation ? "Other" : (f.designation || ""), 
         employeeId: f.employeeId || "", address: f.address || "", 
         qualification: f.qualification || "", experience: f.experience || "", 
         dob: f.dob ? f.dob.split('T')[0] : ""
      });
      setOtherInputs({
         gender: isOtherGender ? f.gender : "",
         designation: isOtherDesignation ? f.designation : ""
      });
      setShowForm(true);
   };

   const handleAddFaculty = async () => {
      const finalFaculty = { ...faculty };
      if (finalFaculty.gender === "Other" && otherInputs.gender) finalFaculty.gender = otherInputs.gender;
      if (finalFaculty.designation === "Other" && otherInputs.designation) finalFaculty.designation = otherInputs.designation;

      const requiredFields = ['name', 'email', 'mobile', 'gender', 'designation', 'employeeId', 'address', 'qualification', 'experience', 'dob'];
      for (let field of requiredFields) {
         if (!finalFaculty[field]) {
            alert("Please fill all necessary fields before submitting.");
            return;
         }
      }

      try {
         if (editId) {
            await api.put(`/admin/users/${editId}`, finalFaculty);
            alert("Faculty Updated Successfully!");
         } else {
            await api.post('/admin/add-faculty', finalFaculty);
            alert("Faculty Added! Setup email sent to the faculty's email address.");
         }
         fetchFaculty();
         setFaculty({ name: "", email: "", mobile: "", gender: "", designation: "", employeeId: "", address: "", qualification: "", experience: "", dob: "" });
         setOtherInputs({ gender: "", designation: "" });
         setEditId(null);
         setShowForm(false);
      } catch (err) {
         alert(err.response?.data?.message || "Error saving faculty");
      }
   };

   const handleDelete = async (id) => {
      if (!window.confirm("Are you sure you want to delete this faculty member?")) return;
      try {
         await api.delete(`/admin/users/${id}`);
         fetchFaculty();
      } catch (err) {
         alert("Error deleting faculty");
      }
   };

   const filtered = facultyList.filter((f) => {
      const term = search.toLowerCase();
      return (
         (f.name && f.name.toLowerCase().includes(term)) ||
         (f.email && f.email.toLowerCase().includes(term)) ||
         (f.employeeId && f.employeeId.toLowerCase().includes(term)) ||
         (f.designation && f.designation.toLowerCase().includes(term))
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
               <h2><FaUserTie style={{ color: '#8b5cf6' }} /> Faculty Onboarding</h2>
               {!showForm && (
                  <button 
                     onClick={openForm} 
                     className="premium-btn" 
                     style={{ background: '#8b5cf6', color: 'white', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                     <FaUserPlus /> Add Faculty
                  </button>
               )}
            </div>

            {!showForm && (
               <div className="search-container" style={{ width: '100%' }}>
                  <FaSearch className="search-icon" />
                  <input
                     type="text"
                     placeholder="Search by name, email, ID..."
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
                     <FaUserPlus color="#a855f7" /> Registration Details
                  </h3>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaUserTie /> Full Name</label>
                        <input name="name" placeholder="John Doe" value={faculty.name} onChange={handleChange} className="premium-input" style={{ margin: 0, borderColor: faculty.name ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaIdBadge /> Employee ID</label>
                        <input name="employeeId" placeholder="FAC-2026-###" value={faculty.employeeId} onChange={handleChange} className="premium-input" style={{ margin: 0, borderColor: faculty.employeeId ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaEnvelope /> Email Address</label>
                        <input type="email" name="email" placeholder="john.doe@university.edu" value={faculty.email} onChange={handleChange} className="premium-input" style={{ margin: 0, borderColor: faculty.email ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaPhone /> Mobile Number</label>
                        <input type="tel" name="mobile" placeholder="+1 (555) 000-0000" value={faculty.mobile} onChange={handleChange} className="premium-input" style={{ margin: 0, borderColor: faculty.mobile ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaTransgender /> Gender</label>
                        <select name="gender" value={faculty.gender} onChange={handleChange} className="premium-input" style={{ margin: 0, borderColor: faculty.gender ? '#c084fc' : '#cbd5e1' }}>
                           <option value="">Select Gender</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
                        </select>
                        {faculty.gender === "Other" && <input name="gender" placeholder="Specify Gender" value={otherInputs.gender} onChange={handleOtherChange} className="premium-input fade-in" style={{ margin: '10px 0 0', borderColor: '#c084fc' }} />}
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaCalendarAlt /> Date of Birth</label>
                        <input type="date" name="dob" value={faculty.dob} onChange={handleChange} className="premium-input" style={{ margin: 0, borderColor: faculty.dob ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaBriefcase /> Designation</label>
                        <select name="designation" value={faculty.designation} onChange={handleChange} className="premium-input" style={{ margin: 0, borderColor: faculty.designation ? '#c084fc' : '#cbd5e1' }}>
                           <option value="">Select Designation</option><option value="Professor">Professor</option><option value="Assistant Professor">Assistant Professor</option><option value="Associate Professor">Associate Professor</option><option value="Lecturer">Lecturer</option><option value="Other">Other</option>
                        </select>
                        {faculty.designation === "Other" && <input name="designation" placeholder="Specify Designation" value={otherInputs.designation} onChange={handleOtherChange} className="premium-input fade-in" style={{ margin: '10px 0 0', borderColor: '#c084fc' }} />}
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaGraduationCap /> Qualification</label>
                        <input name="qualification" placeholder="e.g. Ph.D. in Computer Science" value={faculty.qualification} onChange={handleChange} className="premium-input" style={{ margin: 0, borderColor: faculty.qualification ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaHistory /> Experience (Years)</label>
                        <input type="number" name="experience" placeholder="e.g. 10" value={faculty.experience} onChange={handleChange} className="premium-input" style={{ margin: 0, borderColor: faculty.experience ? '#c084fc' : '#cbd5e1' }} />
                     </div>
                     <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}><FaMapMarkerAlt /> Permanent Address</label>
                        <textarea name="address" placeholder="Full residential address..." value={faculty.address} onChange={handleChange} className="premium-input" style={{ margin: 0, borderColor: faculty.address ? '#c084fc' : '#cbd5e1', minHeight: '80px', resize: 'vertical' }} />
                     </div>
                  </div>

                  <hr style={{ border: 'none', borderTop: '1px dashed #cbd5e1', margin: '25px 0' }} />

                  <button
                     onClick={handleAddFaculty}
                     className="premium-btn"
                     style={{ width: "100%", padding: '16px', fontSize: '16px', background: 'linear-gradient(135deg, #8b5cf6, #d946ef)', boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)' }}
                  >
                     <FaUserPlus /> {editId ? "Update Faculty Info" : "Authorize & Send Invite"}
                  </button>
               </div>
            ) : (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* FACULTY DIRECTORY */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b', margin: 0 }}>Faculty Directory</h3>
                     <span style={{ background: '#f3e8ff', color: '#7e22ce', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        Total: {facultyList.length}
                     </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                     {filtered.length === 0 ? (
                        <div style={{ padding: '40px', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', color: '#94a3b8', border: '2px dashed #e2e8f0' }}>
                           <FaUserTie style={{ fontSize: '40px', marginBottom: '10px', opacity: 0.3 }} />
                           <p>No faculty members found.</p>
                        </div>
                     ) : (
                        <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#ffffff' }}>
                           <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
                              <thead>
                                 <tr style={{ background: '#f8fafc', color: '#475569', fontSize: '14px' }}>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Faculty</th>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Employee ID</th>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Designation</th>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0' }}>Contact Info</th>
                                    <th style={{ padding: '16px', borderBottom: '2px solid #e2e8f0', textAlign: 'center' }}>Actions</th>
                                 </tr>
                              </thead>
                              <tbody>
                                 {filtered.map((f, index) => (
                                    <tr key={index} style={{ borderBottom: '1px solid #e2e8f0', transition: 'background 0.2s', ...((index % 2 === 0) ? { background: '#ffffff' } : { background: '#f8fafc' }) }}>
                                       <td style={{ padding: '16px' }}>
                                          <div style={{ fontWeight: '600', color: '#0f172a' }}>{f.name}</div>
                                       </td>
                                       <td style={{ padding: '16px', color: '#64748b', fontSize: '14px' }}>
                                          {f.employeeId || 'N/A'}
                                       </td>
                                       <td style={{ padding: '16px', color: '#64748b', fontSize: '14px' }}>
                                          {f.designation || 'N/A'}
                                       </td>
                                       <td style={{ padding: '16px', color: '#475569', fontSize: '13px' }}>
                                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}><FaEnvelope color="#94a3b8" /> {f.email}</div>
                                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FaPhone color="#94a3b8" /> {f.mobile || 'N/A'}</div>
                                       </td>
                                       <td style={{ padding: '16px', textAlign: 'center' }}>
                                          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                                             <button onClick={() => handleEdit(f)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#eff6ff', color: '#3b82f6', border: '1px solid #bfdbfe', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', transition: '0.2s' }}>
                                                <FaEdit /> Edit
                                             </button>
                                             <button onClick={() => handleDelete(f._id)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', transition: '0.2s' }}>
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

export default AddFaculty;