import React, { useState } from "react";

const DownloadMaterials = () => {
  const [search, setSearch] = useState("");

  // STATIC DATA (NO PUSH, NO BACKEND)
  const materials = [
    { name: "Java PDF", link: "java.pdf" },
    { name: "DBMS PPT", link: "dbms.pdf" },
    { name: "React Notes", link: "react.pdf" } // 👉 manual add
  ];

  // FILTER
  const filtered = materials.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Download Materials</h2>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search materials..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {filtered.length === 0 && <p>No materials found</p>}

      {filtered.map((m, i) => (
        <div key={i} style={styles.card}>
          <p style={styles.name}>{m.name}</p>

          <a href={m.link} download style={styles.button}>
            ⬇ Download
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
  },

  search: {
    padding: "10px",
    width: "250px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginBottom: "15px",
  },

  card: {
    background: "white",
    padding: "15px",
    marginTop: "10px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  name: {
    fontWeight: "bold",
  },

  button: {
    display: "inline-block",
    marginTop: "10px",
    padding: "8px 12px",
    background: "#28a745",
    color: "white",
    borderRadius: "5px",
    textDecoration: "none",
  },
};

export default DownloadMaterials;