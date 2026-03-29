import React, { useState } from "react";

const ViewNotes = () => {
  const [search, setSearch] = useState("");

  // STATIC DATA (NO STORAGE)
  const notes = [
    { title: "Java Basics", file: "java.pdf" },
    { title: "DBMS Notes", file: "dbms.pdf" },
  ];

  // FILTER
  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>View Notes</h2>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* NOTES */}
      {filteredNotes.map((n, i) => (
        <div key={i} style={styles.card}>
          <p style={styles.name}><b>{n.title}</b></p>

          {/* OPEN */}
          <p
            style={styles.link}
            onClick={() => window.open(n.file, "_blank")}
          >
            📂 Open File
          </p>

          {/* DOWNLOAD */}
          <a href={n.file} download style={styles.download}>
            ⬇️ Download
          </a>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    padding: "25px",
    background: "#f4f6f9",
    minHeight: "100vh",
    fontFamily: "Arial",
  },

  title: {
    fontSize: "28px",
    marginBottom: "15px",
    color: "#333",
  },

  search: {
    padding: "10px",
    width: "250px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginBottom: "20px",
  },

  card: {
    background: "white",
    padding: "15px",
    marginTop: "12px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },

  name: {
    fontSize: "16px",
  },

  link: {
    color: "#007bff",
    cursor: "pointer",
    marginTop: "8px",
  },

  download: {
    display: "inline-block",
    marginTop: "10px",
    padding: "6px 12px",
    background: "#28a745",
    color: "white",
    borderRadius: "5px",
    textDecoration: "none",
    fontSize: "14px",
  },
};

export default ViewNotes;