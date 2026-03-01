import React from "react";

function Reports() {

  // Demo Data (later backend nundi vastundi)
  const totalStudents = 50;
  const totalAssignments = 12;
  const presentToday = 42;

  const attendancePercentage = 
    ((presentToday / totalStudents) * 100).toFixed(2);

  return (
    <div className="reports-container">
      <h2>Reports & Analytics</h2>

      <div className="reports-cards">

        <div className="report-card">
          <h3>Total Students</h3>
          <p>{totalStudents}</p>
        </div>

        <div className="report-card">
          <h3>Total Assignments</h3>
          <p>{totalAssignments}</p>
        </div>

        <div className="report-card">
          <h3>Today's Attendance</h3>
          <p>{presentToday}</p>
        </div>

        <div className="report-card">
          <h3>Attendance Percentage</h3>
          <p>{attendancePercentage}%</p>
        </div>

      </div>

      <div className="report-summary">
        <h3>Summary</h3>
        <p>
          Overall student attendance today is {attendancePercentage}%.
          Keep monitoring academic performance regularly.
        </p>
      </div>
    </div>
  );
}

export default Reports;