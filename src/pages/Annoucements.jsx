import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function Announcements() {
  const location = useLocation();

  // STATES
  const [examNotices, setExamNotices] = useState([]);
  const [holidayNotices, setHolidayNotices] = useState([]);
  const [circulars, setCirculars] = useState([]);
  const [updates, setUpdates] = useState([]);

  const [input, setInput] = useState("");

  // FUNCTIONS
  const addExam = () => {
    if (input === "") return;
    setExamNotices([...examNotices, input]);
    setInput("");
  };

  const addHoliday = () => {
    if (input === "") return;
    setHolidayNotices([...holidayNotices, input]);
    setInput("");
  };

  const addCircular = () => {
    if (input === "") return;
    setCirculars([...circulars, input]);
    setInput("");
  };

  const addUpdate = () => {
    if (input === "") return;
    setUpdates([...updates, input]);
    setInput("");
  };

  return (
    <div className="content">
      <h2>Announcements</h2>

      {/* EXAM NOTIFICATIONS */}
      {location.pathname === "/exam" && (
        <div>
          <h3>Exam Notifications</h3>
          <input
            type="text"
            placeholder="Enter exam notice"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addExam}>Add</button>

          <ul>
            {examNotices.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      {/* HOLIDAY NOTICES */}
      {location.pathname === "/holiday" && (
        <div>
          <h3>Holiday Notices</h3>
          <input
            type="text"
            placeholder="Enter holiday notice"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addHoliday}>Add</button>

          <ul>
            {holidayNotices.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      )}

      {/* CIRCULARS */}
      {location.pathname === "/circulars" && (
        <div>
          <h3>Circulars</h3>
          <input
            type="text"
            placeholder="Enter circular"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addCircular}>Add</button>

          <ul>
            {circulars.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      )}

      {/* DEPARTMENT UPDATES */}
      {location.pathname === "/updates" && (
        <div>
          <h3>Department Updates</h3>
          <input
            type="text"
            placeholder="Enter update"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addUpdate}>Add</button>

          <ul>
            {updates.map((u, i) => (
              <li key={i}>{u}</li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}

export default Announcements;