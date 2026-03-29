import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

function Faculty() {
  const location = useLocation();

  // STATES
  const [notes, setNotes] = useState([]);
  const [noteInput, setNoteInput] = useState("");

  const [assignments, setAssignments] = useState([]);
  const [assignmentInput, setAssignmentInput] = useState("");

  const [announcement, setAnnouncement] = useState("");

  const [marks, setMarks] = useState([]);
  const [markInput, setMarkInput] = useState("");

  // ✅ ADD: LOAD DATA FROM LOCALSTORAGE
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    const savedAssignments = JSON.parse(localStorage.getItem("assignments"));
    const savedMarks = JSON.parse(localStorage.getItem("marks"));

    if (savedNotes) setNotes(savedNotes);
    if (savedAssignments) setAssignments(savedAssignments);
    if (savedMarks) setMarks(savedMarks);
  }, []);

  // FUNCTIONS

  const addNote = () => {
    if (noteInput === "") return;
    const updated = [...notes, noteInput];
    setNotes(updated);

    // ✅ SAVE
    localStorage.setItem("notes", JSON.stringify(updated));

    setNoteInput("");
  };

  const addAssignment = () => {
    if (assignmentInput === "") return;
    const updated = [...assignments, assignmentInput];
    setAssignments(updated);

    // ✅ SAVE
    localStorage.setItem("assignments", JSON.stringify(updated));

    setAssignmentInput("");
  };

  const addAnnouncement = () => {
    if (announcement === "") return;
    alert("Announcement Posted: " + announcement);
    setAnnouncement("");
  };

  const addMark = () => {
    if (markInput === "") return;
    const updated = [...marks, markInput];
    setMarks(updated);

    // ✅ SAVE
    localStorage.setItem("marks", JSON.stringify(updated));

    setMarkInput("");
  };

  return (
    <div className="content">
      <h2>Faculty Panel</h2>

      {/* UPLOAD NOTES */}
      {location.pathname === "/upload-notes" && (
        <div>
          <h3>Upload Notes</h3>
          <input
            type="text"
            placeholder="Enter notes"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
          />
          <button onClick={addNote}>Upload</button>

          <ul>
            {notes.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        </div>
      )}

      {/* POST ASSIGNMENT */}
      {location.pathname === "/post-assignment" && (
        <div>
          <h3>Post Assignment</h3>
          <input
            type="text"
            placeholder="Enter assignment"
            value={assignmentInput}
            onChange={(e) => setAssignmentInput(e.target.value)}
          />
          <button onClick={addAssignment}>Post</button>

          <ul>
            {assignments.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      {/* ANNOUNCEMENT */}
      {location.pathname === "/createannouncements" && (
        <div>
          <h3>CreateAnnouncements</h3>
          <input
            type="text"
            placeholder="Enter announcement"
            value={announcement}
            onChange={(e) => setAnnouncement(e.target.value)}
          />
          <button onClick={addAnnouncement}>Post</button>
        </div>
      )}

      {/* STUDENT LIST */}
      {location.pathname === "/students" && (
        <div>
          <h3>Student List</h3>
          <ul>
            <li>Ravi</li>
            <li>Sita</li>
            <li>Rahul</li>
          </ul>
        </div>
      )}

      {/* SUBMISSIONS */}
      {location.pathname === "/submissions" && (
        <div>
          <h3>Submissions</h3>
          <ul>
            <li>Assignment 1 - Submitted</li>
            <li>Assignment 2 - Pending</li>
          </ul>
        </div>
      )}

      {/* MARKS */}
      {location.pathname === "/marks" && (
        <div>
          <h3>Give Marks</h3>
          <input
            type="text"
            placeholder="Enter marks"
            value={markInput}
            onChange={(e) => setMarkInput(e.target.value)}
          />
          <button onClick={addMark}>Add</button>

          <ul>
            {marks.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>
      )}

      {/* DOUBTS */}
      {location.pathname === "/replydoubts" && (
        <div>
          <h3>Reply Doubts</h3>
          <p>Student: What is React?</p>
          <textarea placeholder="Type your reply..." />
          <button>Send Reply</button>
        </div>
      )}
    </div>
  );
}


export default Faculty;