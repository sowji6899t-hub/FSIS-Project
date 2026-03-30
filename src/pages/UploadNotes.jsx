import React, { useState, useEffect } from "react";
import api from "../utils/api";

const UploadNotes = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await api.get('/faculty/notes');
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpload = async () => {
    if (!title || !file) return alert("Enter title & upload file");

    try {
      await api.post('/faculty/notes', {
        title,
        fileUrl: file.name // mock file handling
      });
      alert('Note uploaded!');
      fetchNotes();
      setTitle("");
      setFile(null);
    } catch (err) {
      alert("Error uploading note");
    }
  };

  const handleDelete = (index) => {
    alert("Delete not implemented in API yet");
  };

  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📚 Upload Notes</h2>

      {/* SEARCH */}
      <input
        placeholder="🔍 Search Notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* UPLOAD BOX */}
      <div style={styles.box}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter Note Title"
          style={styles.input}
        />

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={handleUpload} style={styles.button}>
          Upload
        </button>
      </div>

      {/* NOTES LIST */}
      {filteredNotes.map((n, i) => (
        <div key={i} style={styles.card}>
          <div>
            <div style={styles.title}>{n.title}</div>
            <div style={styles.file}>📎 {n.fileUrl}</div>
            <div style={styles.time}>{new Date(n.createdAt).toLocaleString()}</div>
          </div>

          <div style={styles.actions}>
            <button
              onClick={() => handleDelete(i)}
              style={styles.delete}
            >
              🗑
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    padding: "35px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #dbeafe, #f0f9ff)",
    fontFamily: "Segoe UI, sans-serif"
  },

  heading: {
    marginBottom: "20px",
    color: "#1e40af",
    fontWeight: "700"
  },

  search: {
    padding: "10px",
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "15px"
  },

  box: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  button: {
    padding: "10px 18px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  card: {
    background: "#fff",
    padding: "14px",
    marginTop: "10px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  title: {
    fontWeight: "600"
  },

  file: {
    fontSize: "13px",
    color: "#2563eb"
  },

  time: {
    fontSize: "12px",
    color: "gray"
  },

  actions: {
    display: "flex",
    gap: "10px"
  },

  download: {
    textDecoration: "none",
    fontSize: "18px"
  },

  delete: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "18px"
  }
};

export default UploadNotes;