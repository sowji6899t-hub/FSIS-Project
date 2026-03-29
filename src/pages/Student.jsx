import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function Student() {
  const location = useLocation();

  // STATES
  const [assignments, setAssignments] = useState([]);
  const [file, setFile] = useState("");
  const [doubt, setDoubt] = useState("");

  // SAMPLE DATA
  const notes = ["React Notes", "Java Notes", "DBMS Notes"];
  const materials = ["PDF 1", "PDF 2", "Video Lecture"];
  const announcements = ["Exam on Monday", "Holiday Tomorrow"];
  const attendance = "85%";

  // FUNCTIONS
  const submitAssignment = () => {
    if (file === "") return;
    setAssignments([...assignments, file]);
    setFile("");
  };

  const askDoubt = () => {
    if (doubt === "") return;
    alert("Doubt Sent: " + doubt);
    setDoubt("");
  };

  return (
    <div className="content">
      <h2>Student Panel</h2>

      {/* VIEW NOTES */}
      {location.pathname === "/view-notes" && (
        <div>
          <h3>View Notes</h3>
          <ul>
            {notes.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        </div>
      )}

      {/* DOWNLOAD MATERIAL */}
      {location.pathname === "/download" && (
        <div>
          <h3>Download Materials</h3>
          <ul>
            {materials.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>
      )}

      {/* SUBMIT ASSIGNMENT */}
      {location.pathname === "/submit-assignment" && (
        <div>
          <h3>Submit Assignment</h3>
          <input
            type="text"
            placeholder="Enter file name"
            value={file}
            onChange={(e) => setFile(e.target.value)}
          />
          <button onClick={submitAssignment}>Submit</button>

          <ul>
            {assignments.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      {/* ASK DOUBT */}
      {location.pathname === "/ask-doubt" && (
        <div>
          <h3>Ask Doubt</h3>
          <textarea
            placeholder="Type your doubt..."
            value={doubt}
            onChange={(e) => setDoubt(e.target.value)}
          />
          <br />
          <button onClick={askDoubt}>Send</button>
        </div>
      )}

      {/* ANNOUNCEMENTS */}
      {location.pathname === "/view-announcements" && (
        <div>
          <h3>Announcements</h3>
          <ul>
            {announcements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      {/* ATTENDANCE */}
      {location.pathname === "/check-attendance" && (
        <div>
          <h3>Attendance</h3>
          <p>Your Attendance: {attendance}</p>
        </div>
      )}

    </div>
  );
}

export default Student;