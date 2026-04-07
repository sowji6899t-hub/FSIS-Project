import React, { useState } from 'react';
import './SettingsModule.css';

function GenericAnnouncement({ title, initialData }) {
  const [dataList, setDataList] = useState(initialData);

  return (
    <div className="settings-panel">
      <h2>{title}</h2>

      {dataList.length === 0 ? (
        <p style={{ textAlign: "center", fontStyle: "italic", color: "#666" }}>No posts available.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {dataList.map((item, index) => (
            <div key={index} style={{ padding: "15px", borderRadius: "8px", borderLeft: "4px solid #53a9d8", background: "#f8fafc", flex: 1 }}>
              <h4 style={{ margin: "0 0 5px 0", color: "#333" }}>{item.title}</h4>
              <p style={{ margin: "0 0 10px 0", color: "#555" }}>{item.desc}</p>
              <span style={{ fontSize: "12px", color: "#888" }}>📅 {item.date}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ExamNotifications() {
  return <GenericAnnouncement
    title="Exam Notifications"
    initialData={[
      { title: "Mid-Term Examination Schedule", desc: "Mid terms will begin on 15th April. Find the timetable attached.", date: "Today" },
      { title: "Lab Practical Dates", desc: "CS and IT lab practicals are scheduled for next week.", date: "Yesterday" }
    ]}
  />;
}

export function HolidayNotifications() {
  return <GenericAnnouncement
    title="Holiday Notifications"
    initialData={[
      { title: "Diwali Holidays", desc: "Campus will remain closed from 12th Nov to 16th Nov.", date: "2 Days ago" }
    ]}
  />;
}

export function Circulars() {
  return <GenericAnnouncement
    title="Official Circulars"
    initialData={[
      { title: "Mandatory Workshop", desc: "All 3rd-year students must attend the AWS workshop building.", date: "Last Week" }
    ]}
  />;
}

export function Updates() {
  return <GenericAnnouncement
    title="Department Updates"
    initialData={[
      { title: "New Library Timing", desc: "Library will be open till 10 PM starting tomorrow.", date: "Just now" },
      { title: "Canteen Renovation", desc: "The main canteen will be under maintenance this Friday.", date: "1 Week ago" }
    ]}
  />;
}
