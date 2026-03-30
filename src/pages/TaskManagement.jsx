import React, { useState } from 'react';
import './SettingsModule.css';

function TaskManagement() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Complete React Dashboard', status: 'In Progress' },
    { id: 2, title: 'Upload Assignment 1', status: 'Pending' }
  ]);
  const [newTask, setNewTask] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask) return;
    setTasks([...tasks, { id: Date.now(), title: newTask, status: 'Pending' }]);
    setNewTask("");
    alert("Task Added Successfully! ✅");
  };

  const updateStatus = (id, newStatus) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  return (
    <div className="settings-panel">
      <h2>Task Management</h2>
      <form onSubmit={addTask} className="settings-form" style={{ marginBottom: "20px" }}>
        <label>Add New Task</label>
        <div style={{ display: "flex", gap: "10px" }}>
          <input 
            type="text" 
            value={newTask} 
            onChange={(e) => setNewTask(e.target.value)} 
            placeholder="E.g. Grade papers" 
            style={{ flex: 1 }}
          />
          <button type="submit" className="save-btn" style={{ margin: 0 }}>Add</button>
        </div>
      </form>

      <div>
        {tasks.map((task) => (
          <div key={task.id} className="setting-toggle" style={{ marginBottom: "10px" }}>
            <span style={{ fontWeight: "bold" }}>{task.title}</span>
            <select 
              value={task.status} 
              onChange={(e) => updateStatus(task.id, e.target.value)}
              style={{ padding: "5px", borderRadius: "5px" }}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskManagement;
