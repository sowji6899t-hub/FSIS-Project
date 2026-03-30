import React, { useState } from 'react';
import './SettingsModule.css';

function MonthlyReport() {
  const [month, setMonth] = useState('March');
  const [reportGenerated, setReportGenerated] = useState(false);

  const generateReport = (e) => {
    e.preventDefault();
    setReportGenerated(true);
  };

  const downloadPDF = () => {
    alert(`Downloading Attendance Report for ${month} 📥`);
  };

  return (
    <div className="settings-panel">
      <h2>Generate Monthly Attendance Report</h2>
      <form onSubmit={generateReport} className="settings-form" style={{ marginBottom: "20px" }}>
        <label>Select Month</label>
        <div style={{ display: "flex", gap: "10px" }}>
          <select 
            value={month} 
            onChange={(e) => { setMonth(e.target.value); setReportGenerated(false); }}
            style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
          >
            {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <button type="submit" className="save-btn" style={{ margin: 0 }}>Generate</button>
        </div>
      </form>

      {reportGenerated && (
        <div style={{ background: "#f9f9f9", padding: "20px", borderRadius: "8px", border: "1px solid #eee", textAlign: "center" }}>
          <h3 style={{ color: "#333", marginBottom: "10px" }}>Report for {month}</h3>
          <p>Total Working Days: <strong>22</strong></p>
          <p>Days Present: <strong style={{color: "green"}}>19</strong></p>
          <p>Days Absent: <strong style={{color: "red"}}>3</strong></p>
          <p>Monthly Percentage: <strong>86%</strong></p>
          
          <button 
            onClick={downloadPDF} 
            className="save-btn" 
            style={{ display: "inline-block", background: "#3b82f6", marginTop: "15px" }}
          >
            Download PDF
          </button>
        </div>
      )}
    </div>
  );
}

export default MonthlyReport;
