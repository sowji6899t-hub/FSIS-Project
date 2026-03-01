import React, { useState } from "react";

function Assignment() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignments, setAssignments] = useState([]);

  const handleAddAssignment = () => {
    if (title.trim() !== "" && description.trim() !== "") {
      const newAssignment = {
        title,
        description,
        date: new Date().toLocaleDateString()
      };

      setAssignments([...assignments, newAssignment]);
      setTitle("");
      setDescription("");
    }
  };

  return (
    <div className="assignment-container">
      <h2>Assignment Module</h2>

      {/* Add Assignment Form */}
      <div className="assignment-form">
        <input
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Assignment Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button onClick={handleAddAssignment}>
          Add Assignment
        </button>
      </div>

      {/* Assignment List */}
      <div className="assignment-list">
        <h3>Assignment List</h3>

        {assignments.length === 0 ? (
          <p>No assignments added yet.</p>
        ) : (
          assignments.map((item, index) => (
            <div key={index} className="assignment-card">
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <small>Posted on: {item.date}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Assignment;