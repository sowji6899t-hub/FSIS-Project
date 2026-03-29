import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function Assignment() {
  const location = useLocation();

  // STATES
  const [tasks, setTasks] = useState([]);
  const [assignment, setAssignment] = useState([]);
  const [deadline, setDeadline] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const [marks, setMarks] = useState([]);

  const [input, setInput] = useState("");

  // FUNCTIONS
  const addTask = () => {
    if (input === "") return;
    setTasks([...tasks, input]);
    setInput("");
  };

  const uploadAssignment = () => {
    if (input === "") return;
    setAssignment([...assignment, input]);
    setInput("");
  };

  const setDeadLineFunc = () => {
    if (input === "") return;
    setDeadline(input);
    setInput("");
  };

  const submitFile = () => {
    if (input === "") return;
    setSubmissions([...submissions, input]);
    setInput("");
  };

  const addMarks = () => {
    if (input === "") return;
    setMarks([...marks, input]);
    setInput("");
  };

  return (
    <div className="content">
      <h2>Assignment Module</h2>

      {/* TASK MANAGEMENT */}
      {location.pathname === "/task" && (
        <div>
          <h3>Task Management</h3>
          <input
            type="text"
            placeholder="Enter Task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addTask}>Add Task</button>

          <ul>
            {tasks.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      {/* FACULTY UPLOAD */}
      {location.pathname === "/upload-assignment" && (
        <div>
          <h3>Upload Assignment</h3>
          <input
            type="text"
            placeholder="Enter Assignment"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={uploadAssignment}>Upload</button>

          <ul>
            {assignment.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      {/* SET DEADLINE */}
      {location.pathname === "/deadline" && (
        <div>
          <h3>Set Deadline</h3>
          <input
            type="text"
            placeholder="Enter Deadline"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={setDeadLineFunc}>Set</button>

          {deadline && <p>Deadline: {deadline}</p>}
        </div>
      )}

      {/* STUDENT SUBMISSION */}
      {location.pathname === "/submit-files" && (
        <div>
          <h3>Student Submission</h3>
          <input
            type="text"
            placeholder="Enter File Name"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={submitFile}>Submit</button>

          <ul>
            {submissions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {/* FACULTY REVIEW */}
      {location.pathname === "/review" && (
        <div>
          <h3>Faculty Review</h3>
          <ul>
            {submissions.length === 0 ? (
              <li>No submissions yet</li>
            ) : (
              submissions.map((s, i) => (
                <li key={i}>{s} - Reviewed ✅</li>
              ))
            )}
          </ul>
        </div>
      )}

      {/* MARKS ENTRY */}
      {location.pathname === "/marks-entry" && (
        <div>
          <h3>Marks Entry</h3>
          <input
            type="text"
            placeholder="Enter Marks"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addMarks}>Add Marks</button>

          <ul>
            {marks.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}

export default Assignment;