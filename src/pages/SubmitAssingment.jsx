import React, { useState } from "react";

import api from "../utils/api";

const SubmitAssignment = () => {
  const [file, setFile] = useState(null);

  const handleSubmit = async () => {
    if (!file) {
      alert("Select file");
      return;
    }

    try {
      await api.post('/student/submissions', {
        assignment: "000000000000000000000000", // mock assignment id since dropdown is not implemented
        fileUrl: file.name
      });
      alert("Assignment Submitted: " + file.name);
      setFile(null);
      document.getElementById("fileInput").value = "";
    } catch (err) {
      alert("Error submitting assignment");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Submit Assignment</h2>

      <input
        id="fileInput"
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        style={styles.input}
      />

      {file && <p style={styles.fileName}>Selected: {file.name}</p>}

      <button onClick={handleSubmit} style={styles.button}>
        Submit
      </button>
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
    fontSize: "26px",
    marginBottom: "15px",
  },

  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },

  fileName: {
    marginTop: "10px",
    color: "green",
  },

  button: {
    marginTop: "15px",
    padding: "10px 15px",
    backgroundColor: "green",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default SubmitAssignment;