import React, { useState } from "react";
import { FaBook, FaSearch, FaFolderOpen, FaDownload } from "react-icons/fa";
import './PremiumModules.css';

const ViewNotes = () => {
  const [search, setSearch] = useState("");

  const notes = [
    { title: "Java Basics", file: "java.pdf" },
    { title: "DBMS Notes", file: "dbms.pdf" },
  ];

  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="premium-wrapper fade-in">
      <div className="premium-header">
        <h2><FaBook style={{ color: '#4f46e5' }} /> View Notes & Materials</h2>
      </div>

      <div className="premium-input-group" style={{ position: 'relative', maxWidth: '400px', marginBottom: '30px' }}>
        <FaSearch style={{ position: 'absolute', left: '15px', top: '16px', color: '#94a3b8' }} />
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="premium-input"
          style={{ paddingLeft: '45px' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {filteredNotes.length === 0 && (
          <p style={{ color: '#94a3b8' }}>No notes found matching "{search}"</p>
        )}

        {filteredNotes.map((n, i) => (
          <div key={i} className="premium-glass-card premium-glass-card-hoverable" style={{ display: 'flex', flexDirection: 'column', padding: '20px' }}>
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 15px 0', color: '#1e293b', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaBook style={{ color: '#ec4899', fontSize: '14px' }} /> {n.title}
              </h3>
            </div>

            <div className="premium-action-row" style={{ marginTop: 'auto' }}>
              <button
                className="premium-btn"
                style={{ flex: 1, padding: '10px', fontSize: '14px', background: '#f8fafc', color: '#4f46e5', border: '1px solid #e2e8f0', boxShadow: 'none' }}
                onClick={() => window.open(n.file, "_blank")}
              >
                <FaFolderOpen /> Open
              </button>
              <a
                href={n.file}
                download
                className="premium-btn"
                style={{ flex: 1, padding: '10px', fontSize: '14px', textDecoration: 'none', textAlign: 'center', background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 4px 10px rgba(16, 185, 129, 0.3)' }}
              >
                <FaDownload /> Download
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewNotes;