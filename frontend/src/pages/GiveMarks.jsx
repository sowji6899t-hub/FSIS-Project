import React, { useState, useEffect } from "react";
import { FaGraduationCap, FaPlus, FaSave, FaChartLine, FaMedal, FaUserCircle, FaBookOpen, FaBuilding, FaSearch } from "react-icons/fa";
import api from '../utils/api';
import './PremiumModules.css';

const GiveMarks = () => {
  const [courses, setCourses] = useState([]);
  const [allDepartments, setAllDepartments] = useState([]);
  const [filteredDepartments, setFilteredDepartments] = useState([]);
  
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedMid, setSelectedMid] = useState("");
  
  const [students, setStudents] = useState([]);
  const [allSubjects, setAllSubjects] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");
  const [marks, setMarks] = useState({});
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // New states for list & persistence
  const [showList, setShowList] = useState(false);
  const [historicalResults, setHistoricalResults] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    setHistoricalResults(JSON.parse(localStorage.getItem("generated_results") || "[]"));
    const fetchMetadata = async () => {
      try {
        const [coursesRes, deptsRes, subjectsRes] = await Promise.all([
          api.get('/academic/courses'),
          api.get('/academic/departments'),
          api.get('/academic/subjects')
        ]);
        setCourses(coursesRes.data.map(c => c.name));
        setAllDepartments(deptsRes.data);
        setAllSubjects(subjectsRes.data);
      } catch (err) {
        setCourses(JSON.parse(localStorage.getItem('added_courses') || '[]'));
        setAllDepartments(JSON.parse(localStorage.getItem('added_departments') || '[]'));
        setAllSubjects(JSON.parse(localStorage.getItem('added_subjects') || '[]'));
      }
    };
    fetchMetadata();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      // Filter departments that belong to the selected course
      const filtered = allDepartments.filter(d => d.course === selectedCourse).map(d => d.department);
      setFilteredDepartments(filtered);
      setSelectedDepartment(""); // reset department when course changes
      setStudents([]); // clear students list on re-select
    } else {
      setFilteredDepartments([]);
      setSelectedDepartment("");
    }
  }, [selectedCourse, allDepartments]);

  const fetchStudents = async () => {
    if (!selectedDepartment || !selectedMid) {
      alert("Please select a Department and Mid to fetch students.");
      return;
    }
    
    setLoading(true);
    try {
      const res = await api.get(`/faculty/students?department=${encodeURIComponent(selectedDepartment)}`);
      // Set the dynamic students array objects 
      setStudents(res.data);
      
      // Fetch and set department-specific subjects
      const deptSubjects = [...new Set(
        allSubjects
          .filter(s => s.department === selectedDepartment)
          .map(s => s.subjectName)
      )];
      
      setSubjects(deptSubjects);
      
      // Reset currently generated results if fetching new list
      setResults([]);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  // Add subject
  const handleAddSubject = () => {
    if (!newSubject.trim()) return;
    setSubjects([...subjects, newSubject]);
    setNewSubject("");
  };

  // Save results
  const handleSave = () => {
    if (subjects.length === 0) return alert("Please add at least one subject.");
    if (students.length === 0) return alert("No students available. Please fetch students first.");

    let res = students.map((student) => {
      let total = 0;

      subjects.forEach((sub) => {
        // use student._id to distinct marks correctly, fallback to name format for legacy
        const mark = Number(marks[student._id]?.[sub] || 0);
        total += mark;
      });

      const percentage = (total / (subjects.length * 100)) * 100;

      return {
        _id: student._id,
        name: student.name,
        total,
        percentage: percentage.toFixed(2),
      };
    });

    // Rank calculation
    res.sort((a, b) => b.total - a.total);
    res = res.map((r, i) => ({ ...r, rank: i + 1 }));

    setResults(res);

    // Construct persistence batch
    const newBatch = {
       id: editId || Date.now().toString(),
       date: new Date().toLocaleDateString(),
       course: selectedCourse,
       department: selectedDepartment,
       mid: selectedMid,
       subjects: subjects,
       students: students,
       marks: marks,
       results: res
    };

    const stored = JSON.parse(localStorage.getItem('generated_results') || '[]');
    let updatedHistory;
    if (editId) {
      updatedHistory = stored.map(b => b.id === editId ? newBatch : b);
    } else {
      updatedHistory = [...stored, newBatch];
    }
    
    localStorage.setItem('generated_results', JSON.stringify(updatedHistory));
    setHistoricalResults(updatedHistory);
    setEditId(null);
    alert(editId ? "Report successfully updated!" : "Report successfully generated and saved!");
  };

  const handleEdit = (batch) => {
    setEditId(batch.id);
    setSelectedCourse(batch.course);
    setSelectedDepartment(batch.department);
    setSelectedMid(batch.mid);
    setSubjects(batch.subjects);
    setStudents(batch.students);
    setMarks(batch.marks || {});
    setResults(batch.results || []);
    setShowList(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this result batch?")) return;
    const stored = JSON.parse(localStorage.getItem('generated_results') || '[]');
    const updated = stored.filter(b => b.id !== id);
    localStorage.setItem('generated_results', JSON.stringify(updated));
    setHistoricalResults(updated);
  };

  const getGradeInfo = (per) => {
    const p = parseFloat(per);
    if (p >= 90) return { grade: "O (Outstanding)", color: "#16a34a", bg: "#dcfce7" };
    if (p >= 80) return { grade: "A+ (Excellent)", color: "#16a34a", bg: "#dcfce7" };
    if (p >= 70) return { grade: "A (Very Good)", color: "#2563eb", bg: "#eff6ff" };
    if (p >= 60) return { grade: "B+ (Good)", color: "#d97706", bg: "#fef3c7" };
    if (p >= 50) return { grade: "B (Average)", color: "#d97706", bg: "#fef3c7" };
    if (p >= 40) return { grade: "C (Default)", color: "#f59e0b", bg: "#fef3c7" };
    return { grade: "Fail", color: "#dc2626", bg: "#fee2e2" };
  };

  return (
    <div className="premium-wrapper fade-in" style={{ maxWidth: '1000px' }}>
      <div className="premium-header" style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2><FaGraduationCap style={{ color: '#4f46e5' }} /> Report Card Entry</h2>
        <button 
           onClick={() => {
              setShowList(!showList);
              if (showList) setEditId(null);
           }} 
           className="premium-btn" 
           style={{ background: '#f1f5f9', color: '#4f46e5', border: '1px solid #cbd5e1', fontWeight: 'bold' }}
        >
           {showList ? "← Back to Entry" : "View List"}
        </button>
      </div>

      {showList ? (
        <div className="premium-glass-card fade-in" style={{ padding: "0", overflow: 'hidden', borderTop: "4px solid #4f46e5" }}>
           <h3 style={{ margin: "20px", color: "#1e293b" }}>Saved Report Cards</h3>
           {historicalResults.length === 0 ? (
             <div style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>
               No reports generated yet.
             </div>
           ) : (
             <div style={{ overflowX: 'auto' }}>
               <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                 <thead>
                   <tr style={{ background: "#f8fafc", color: "#475569", fontSize: "14px", textTransform: "uppercase" }}>
                     <th style={{ padding: "16px 20px" }}>Course & Dept</th>
                     <th style={{ padding: "16px 20px" }}>Mid Term</th>
                     <th style={{ padding: "16px 20px" }}>Date</th>
                     <th style={{ padding: "16px 20px" }}>Total Students</th>
                     <th style={{ padding: "16px 20px", textAlign: 'center' }}>Actions</th>
                   </tr>
                 </thead>
                 <tbody>
                   {historicalResults.map((batch, i) => (
                     <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                       <td style={{ padding: "16px 20px", fontWeight: "bold" }}>
                         {batch.course} <br />
                         <span style={{ fontSize: "12px", color: "#64748b", fontWeight: "normal" }}>{batch.department}</span>
                       </td>
                       <td style={{ padding: "16px 20px", color: "#4f46e5", fontWeight: "bold" }}>{batch.mid}</td>
                       <td style={{ padding: "16px 20px", color: "#64748b" }}>{batch.date}</td>
                       <td style={{ padding: "16px 20px" }}>{batch.results?.length || 0}</td>
                       <td style={{ padding: "16px 20px", textAlign: 'center' }}>
                         <button onClick={() => handleEdit(batch)} style={{ border: 'none', background: '#eff6ff', color: '#3b82f6', padding: '6px 12px', borderRadius: '6px', marginRight: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                           Edit
                         </button>
                         <button onClick={() => handleDelete(batch.id)} style={{ border: 'none', background: '#fef2f2', color: '#ef4444', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                           Delete
                         </button>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
           )}
        </div>
      ) : (
        <>
        {/* FILTER PANEL */}
        <div className="premium-glass-card" style={{ marginBottom: "25px", borderTop: "4px solid #4f46e5" }}>
        <h3 style={{ margin: "0 0 15px", fontSize: "16px", color: "#475569" }}>Select Criteria</h3>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
             <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}>Course (From Admin)</label>
             <select 
               value={selectedCourse} 
               onChange={e => setSelectedCourse(e.target.value)}
               className="premium-input" style={{ margin: 0 }}
             >
                <option value="">-- Select Course --</option>
                {courses.map((c, i) => <option key={i} value={c}>{c}</option>)}
             </select>
          </div>
          <div style={{ flex: 1, minWidth: '200px' }}>
             <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}>Department</label>
             <select 
               value={selectedDepartment} 
               onChange={e => setSelectedDepartment(e.target.value)}
               className="premium-input" style={{ margin: 0 }}
               disabled={!selectedCourse}
             >
                <option value="">-- Select Department --</option>
                {filteredDepartments.map((d, i) => <option key={i} value={d}>{d}</option>)}
             </select>
          </div>
          <div style={{ flex: 1, minWidth: '150px' }}>
             <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#475569', fontSize: '13px' }}>Mid Exam</label>
             <select 
               value={selectedMid} 
               onChange={e => setSelectedMid(e.target.value)}
               className="premium-input" style={{ margin: 0 }}
             >
                <option value="">-- Select Mid --</option>
                <option value="Mid 1">Mid 1</option>
                <option value="Mid 2">Mid 2</option>
             </select>
          </div>
          <button 
             onClick={fetchStudents} 
             disabled={!selectedDepartment || !selectedMid || loading}
             className="premium-btn" 
             style={{ background: 'linear-gradient(135deg, #10b981, #059669)', padding: '14px 24px', opacity: (!selectedDepartment || !selectedMid || loading) ? 0.6 : 1 }}
          >
             {loading ? 'Fetching...' : <><FaSearch /> Fetch Students</>}
          </button>
        </div>
      </div>

      {students.length > 0 && (
         <>
         <div className="premium-glass-card" style={{ marginBottom: "25px", padding: "15px 25px", display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <div>
             <span style={{ fontSize: '14px', color: '#64748b', fontWeight: 'bold' }}>Active Students Form:</span>
             <h3 style={{ margin: '5px 0 0', color: '#1e293b' }}>{selectedCourse} - {selectedDepartment} ({selectedMid})</h3>
           </div>
           
           <div className="premium-input-group" style={{ margin: 0, display: 'flex', gap: '10px' }}>
             <input
               value={newSubject}
               onChange={(e) => setNewSubject(e.target.value)}
               placeholder="Add new subject..."
               className="premium-input"
               style={{ margin: 0 }}
             />
             <button onClick={handleAddSubject} className="premium-btn" style={{ background: '#3b82f6', minWidth: '100px' }}>
               <FaPlus /> Subject
             </button>
           </div>
         </div>

         {/* MARKS ENTRY */}
         <div className="premium-glass-card fade-in" style={{ marginBottom: "35px", padding: 0, overflow: 'hidden' }}>
           <div style={{ overflowX: 'auto' }}>
             <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
               <thead>
                 <tr style={{ background: "#f8fafc", borderBottom: "2px solid #e2e8f0" }}>
                   <th style={{ padding: "16px 20px", color: "#475569", fontWeight: "600", fontSize: "14px", textTransform: "uppercase" }}>Student Profile</th>
                   {subjects.map((sub, i) => (
                     <th key={i} style={{ padding: "16px 20px", color: "#4f46e5", fontWeight: "600", fontSize: "14px", textAlign: 'center', minWidth: '120px' }}>
                       <FaBookOpen style={{ marginRight: '5px' }} /> {sub}
                     </th>
                   ))}
                 </tr>
               </thead>
               <tbody>
                 {students.map((student, i) => (
                   <tr key={i} style={{ borderBottom: "1px solid #f1f5f9", transition: "background 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                     <td style={{ padding: "16px 20px" }}>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                         <FaUserCircle size={28} color="#94a3b8" />
                         <div>
                           <div style={{ color: "#1e293b", fontWeight: "bold", fontSize: "15px" }}>{student.name}</div>
                           <div style={{ color: "#64748b", fontSize: "12px", fontFamily: "monospace" }}>{student.studentId || 'No ID'}</div>
                         </div>
                       </div>
                     </td>
                     {subjects.map((sub, j) => (
                       <td key={j} style={{ padding: "16px 20px", textAlign: 'center' }}>
                         <input
                           type="number"
                           placeholder="0"
                           max="100"
                           min="0"
                           value={marks[student._id]?.[sub] || ""}
                           className="premium-input"
                           style={{ margin: 0, width: "70px", textAlign: 'center', fontWeight: 'bold', color: '#334155' }}
                           onChange={(e) => {
                             setMarks({
                               ...marks,
                               [student._id]: {
                                 ...marks[student._id],
                                 [sub]: e.target.value,
                               },
                             });
                           }}
                         />
                       </td>
                     ))}
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>

           <div style={{ padding: '20px', background: '#f8fafc', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end' }}>
             <button onClick={handleSave} className="premium-btn" style={{ background: 'linear-gradient(135deg, #4f46e5, #3b82f6)', padding: '12px 30px', fontSize: '15px' }}>
               <FaChartLine /> Generate Class Report
             </button>
           </div>
         </div>
         </>
      )}

      {/* RESULTS DISPLAY */}
      {results.length > 0 && (
        <div className="fade-in">
          <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1e293b', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FaChartLine color="#f59e0b" /> Final Report Cards
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {results.map((r, i) => {
              const gradeInfo = getGradeInfo(r.percentage);
              return (
                <div key={i} className="premium-glass-card" style={{ padding: '25px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  {r.rank === 1 && (
                    <div style={{ position: 'absolute', top: '-15px', right: '-15px', background: '#fef3c7', color: '#d97706', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '24px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                      <FaMedal style={{ marginTop: '10px', marginLeft: '-10px' }} />
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px', borderBottom: '1px solid #f1f5f9', paddingBottom: '15px' }}>
                    <FaUserCircle size={40} color="#cbd5e1" />
                    <div>
                      <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a' }}>{r.name}</h3>
                      <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 'bold' }}>Rank: #{r.rank} in Class</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Total Marks</div>
                      <div style={{ fontSize: '24px', fontWeight: '900', color: '#1e293b' }}>{r.total} <span style={{ fontSize: '14px', color: '#94a3b8' }}>/ {subjects.length * 100}</span></div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Percentage</div>
                      <div style={{ fontSize: '24px', fontWeight: '900', color: '#4f46e5' }}>{r.percentage}%</div>
                    </div>
                  </div>

                  <div style={{
                    marginTop: 'auto', padding: '12px', borderRadius: '10px',
                    background: gradeInfo.bg, color: gradeInfo.color,
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 'bold'
                  }}>
                    <span>Overall Grade</span>
                    <span style={{ fontSize: '18px' }}>{gradeInfo.grade}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      </>
      )}
    </div>
  );
};

export default GiveMarks;