import React, { useState } from 'react';
import { FaUserCheck, FaTimes, FaCalendarAlt, FaHandPointer, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import './ViewAttendance.css';

function ViewPercentage() {
  const [selectedMonth, setSelectedMonth] = useState(null);

  // Helper to generate a dummy schedule mimicking the stats
  const generateMockSchedule = (daysInMonth, present, absent, half, startDayOffset) => {
    let schedule = Array.from({ length: daysInMonth }, (_, i) => ({ day: i + 1, status: 'holiday' })); // default all to holiday/weekend
    
    // Quick randomish distribution
    let pCount = 0, aCount = 0, hCount = 0;
    
    for (let i = 0; i < daysInMonth; i++) {
        // skip weekends conceptually (very rough mock logic for UI visuals)
        const dayOfWeek = (i + startDayOffset) % 7;
        if (dayOfWeek === 0 || dayOfWeek === 6) continue;
        
        if (pCount < present) { schedule[i].status = 'present'; pCount++; }
        else if (aCount < absent) { schedule[i].status = 'absent'; aCount++; }
        else if (hCount < half) { schedule[i].status = 'half'; hCount++; }
    }
    
    // Shuffle the working days to look realistic
    const workingDays = schedule.filter(d => d.status !== 'holiday');
    for (let i = workingDays.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [workingDays[i].status, workingDays[j].status] = [workingDays[j].status, workingDays[i].status];
    }
    
    return schedule;
  };

  const attendanceData = [
    {
      month: 'JAN',
      fullName: 'January 2026',
      presentDays: 16,
      workingDays: 22,
      absentDays: 5,
      halfDays: 1,
      percentage: '72.7 %',
      days: 31,
      startOffset: 4, // Jan 1st is Thursday in '26
      daily: []
    },
    {
      month: 'FEB',
      fullName: 'February 2026',
      presentDays: 14,
      workingDays: 20,
      absentDays: 4,
      halfDays: 2,
      percentage: '70.0 %',
      days: 28,
      startOffset: 0, // Feb 1st is Sunday
      daily: []
    },
    {
      month: 'MAR',
      fullName: 'March 2026',
      presentDays: 18,
      workingDays: 21,
      absentDays: 3,
      halfDays: 0,
      percentage: '85.7 %',
      days: 31,
      startOffset: 0, // Mar 1st is Sunday
      daily: []
    }
  ];

  // Pre-populate daily data
  attendanceData.forEach(m => {
      m.daily = generateMockSchedule(m.days, m.presentDays, m.absentDays, m.halfDays, m.startOffset);
  });

  // Calculate overall percentage based on mock data
  const totalWorking = attendanceData.reduce((acc, curr) => acc + curr.workingDays, 0);
  const totalPresent = attendanceData.reduce((acc, curr) => acc + curr.presentDays + (curr.halfDays * 0.5), 0);
  const overallPercentage = ((totalPresent / totalWorking) * 100).toFixed(2) + '%';

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="attendance-wrapper">
      <div className="attendance-view-container">
        {/* Top Summary Card */}
        <div className="attendance-summary-card">
          <div className="attendance-summary-header">
            <h3>Attendance</h3>
          </div>
          <div className="attendance-summary-body">
            <div className="avatar-icon">
              <FaUserCheck />
            </div>
            <div className="attendance-percentage-info">
              <h2>{overallPercentage}</h2>
              <span>Percentage</span>
            </div>
          </div>
        </div>

        {/* Bottom Months Cards */}
        <div className="attendance-months-outer">
          <div className="attendance-months-grid">
            {attendanceData.map((data, index) => (
              <div className="month-card" key={index}>
                <div className="month-left">
                  {/* Custom CSS Calendar Icon */}
                  <div className="calendar-outline">
                    <div className="cal-rings">
                      <span className="ring"></span>
                      <span className="ring"></span>
                    </div>
                    <div className="cal-month">{data.month}</div>
                  </div>
                  <div className="month-stats">
                    <p><strong>{data.presentDays}</strong> Present Days</p>
                    <p><strong>{data.workingDays}</strong> Working Days</p>
                  </div>
                </div>
                {/* Clickable Percentage Area */}
                <div
                  className="month-right"
                  onClick={() => setSelectedMonth(data)}
                  title="Click to view detailed attendance"
                >
                  <h4>{data.percentage} <FaHandPointer style={{ fontSize: '12px', color: '#94a3b8', transform: 'rotate(-45deg)' }} /></h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Modal Popup (CALENDAR VIEW) */}
      {selectedMonth && (
        <div className="attendance-modal-overlay" onClick={() => setSelectedMonth(null)}>
          <div className="attendance-modal-content calendar-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="attendance-modal-header">
              <h3><FaCalendarAlt style={{ color: '#3b82f6' }} /> {selectedMonth.fullName}</h3>
              <button className="close-modal-btn" onClick={() => setSelectedMonth(null)}><FaTimes /></button>
            </div>

            {/* Quick Stats Banner inside Modal */}
            <div className="calendar-stats-banner">
               <div className="stat-pill present"><FaCheckCircle/> {selectedMonth.presentDays} Present</div>
               <div className="stat-pill absent"><FaTimesCircle/> {selectedMonth.absentDays} Absent</div>
               <div className="stat-pill half"> {selectedMonth.halfDays} Half</div>
               <div className="stat-pill total" style={{fontWeight: 'bold', borderLeft: '1px solid #cbd5e1', paddingLeft: '10px'}}>{selectedMonth.percentage}</div>
            </div>

            {/* Calendar Grid */}
            <div className="calendar-grid-wrapper">
              <div className="calendar-week-header">
                {dayNames.map(day => <div key={day} className="cal-week-day">{day}</div>)}
              </div>
              
              <div className="calendar-days-grid">
                {/* Empty offset days for the start of the month */}
                {Array.from({ length: selectedMonth.startOffset }).map((_, i) => (
                  <div key={`empty-${i}`} className="cal-day empty-day"></div>
                ))}
                
                {/* Actual days mapped out */}
                {selectedMonth.daily.map((dayData) => {
                  let statusClass = "cal-day ";
                  if (dayData.status === 'present') statusClass += 'status-present';
                  else if (dayData.status === 'absent') statusClass += 'status-absent';
                  else if (dayData.status === 'half') statusClass += 'status-half';
                  else statusClass += 'status-holiday';

                  return (
                     <div key={dayData.day} className={statusClass}>
                        <span className="cal-date-number">{dayData.day}</span>
                        {dayData.status === 'present' && <span className="status-dot present"></span>}
                        {dayData.status === 'absent' && <span className="status-dot absent"></span>}
                        {dayData.status === 'half' && <span className="status-dot half"></span>}
                     </div>
                  );
                })}
              </div>
            </div>
            
            <div className="calendar-legend">
               <span><div className="legend-dot present"></div> Present</span>
               <span><div className="legend-dot absent"></div> Absent</span>
               <span><div className="legend-dot holiday"></div> Holiday/Weekend</span>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default ViewPercentage;
