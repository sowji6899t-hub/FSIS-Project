import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function Reports() {
  const location = useLocation();

  // SAMPLE DATA
  const [submissions] = useState([
    "Assignment 1 - Submitted",
    "Assignment 2 - Pending",
    "Assignment 3 - Submitted"
  ]);

  const [performance] = useState([
    { name: "Ravi", marks: 80 },
    { name: "Sita", marks: 90 },
    { name: "Rahul", marks: 70 }
  ]);

  const [attendance] = useState([
    "Ravi - 85%",
    "Sita - 92%",
    "Rahul - 78%"
  ]);

  const [facultyActivity] = useState([
    "Uploaded Notes",
    "Posted Assignment",
    "Reviewed Submissions"
  ]);

  return (
    <div className="content">
      <h2>Reports Module</h2>

      {/* SUBMISSION STATUS */}
      {location.pathname === "/submission-status" && (
        <div>
          <h3>Submission Status</h3>
          <ul>
            {submissions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {/* STUDENT PERFORMANCE */}
      {location.pathname === "/performance" && (
        <div>
          <h3>Student Performance</h3>
          <ul>
            {performance.map((p, i) => (
              <li key={i}>
                {p.name} - {p.marks}%
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ATTENDANCE REPORT */}
      {location.pathname === "/attendance-report" && (
        <div>
          <h3>Attendance Report</h3>
          <ul>
            {attendance.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      {/* FACULTY ACTIVITY */}
      {location.pathname === "/faculty-activity" && (
        <div>
          <h3>Faculty Activity</h3>
          <ul>
            {facultyActivity.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}

export default Reports;