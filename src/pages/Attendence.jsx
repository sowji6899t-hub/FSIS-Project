import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function Attendance() {
  const location = useLocation();

  // STATES
  const [records, setRecords] = useState([]);
  const [percentage, setPercentage] = useState("");
  const [input, setInput] = useState("");

  // FUNCTIONS
  const addRecord = () => {
    if (input === "") return;
    setRecords([...records, input]);
    setInput("");
  };

  const calculatePercentage = () => {
    if (records.length === 0) return;
    // simple logic (demo)
    const percent = Math.min(100, records.length * 10);
    setPercentage(percent + "%");
  };

  return (
    <div className="content">
      <h2>Attendance Module</h2>

      {/* ATTENDANCE % */}
      {location.pathname === "/attendance-percentage" && (
        <div>
          <h3>Attendance Percentage</h3>

          <input
            type="text"
            placeholder="Enter Present Day"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addRecord}>Add</button>

          <button onClick={calculatePercentage}>
            Calculate %
          </button>

          <ul>
            {records.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>

          {percentage && <p>Your Attendance: {percentage}</p>}
        </div>
      )}

      {/* MONTHLY REPORT */}
      {location.pathname === "/monthly-report" && (
        <div>
          <h3>Monthly Report</h3>

          <ul>
            <li>January - 80%</li>
            <li>February - 75%</li>
            <li>March - 90%</li>
          </ul>
        </div>
      )}

    </div>
  );
}

export default Attendance;