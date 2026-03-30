import React, { useState } from 'react';
import './SettingsModule.css';

function SetDeadline() {
  const [course, setCourse] = useState('');
  const [assignmentName, setAssignmentName] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    if (!course || !assignmentName || !deadline) return;
    alert(`Deadline set for ${course}: ${assignmentName} by ${deadline} 📅`);
    setCourse('');
    setAssignmentName('');
    setDeadline('');
  };

  return (
    <div className="settings-panel">
      <h2>Set Assignment Deadline</h2>
      <form onSubmit={handleSave} className="settings-form">
        <label>Course Name</label>
        <input 
          type="text" 
          value={course} 
          onChange={(e) => setCourse(e.target.value)} 
          placeholder="e.g. Computer Graphics" 
          required 
        />
        
        <label>Assignment Title</label>
        <input 
          type="text" 
          value={assignmentName} 
          onChange={(e) => setAssignmentName(e.target.value)} 
          placeholder="e.g. Assignment 3" 
          required 
        />

        <label>Deadline Date</label>
        <input 
          type="date" 
          value={deadline} 
          onChange={(e) => setDeadline(e.target.value)} 
          required 
        />

        <button type="submit" className="save-btn">Confirm Deadline</button>
      </form>
    </div>
  );
}

export default SetDeadline;
