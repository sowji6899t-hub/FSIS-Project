import React, { useState } from "react";

function Announcement() {

  const [announcement, setAnnouncement] = useState("");
  const [announcementsList, setAnnouncementsList] = useState([]);

  const handleAdd = () => {
    if (announcement.trim() !== "") {
      setAnnouncementsList([
        ...announcementsList,
        announcement
      ]);
      setAnnouncement("");
    }
  };

  return (
    <div className="announcement-container">
      <h2>Announcement Module</h2>

      <div className="announcement-input">
        <textarea
          placeholder="Enter announcement here..."
          value={announcement}
          onChange={(e) => setAnnouncement(e.target.value)}
        />
        <button onClick={handleAdd}>Post Announcement</button>
      </div>

      <div className="announcement-list">
        <h3>Latest Announcements</h3>
        {announcementsList.length === 0 ? (
          <p>No announcements posted yet.</p>
        ) : (
          announcementsList.map((item, index) => (
            <div key={index} className="announcement-card">
              {item}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Announcement;