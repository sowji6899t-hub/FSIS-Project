import React, { useState } from "react";

const SubmitAssignment = () => {
  const [file, setFile] = useState(null);

  const handleSubmit = () => {
    if (!file) {
      alert("Select file");
      return;
    }

    alert("Assignment Submitted: " + file.name);

    // reset
    setFile(null);

    // input reset (optional)
    document.getElementById("fileInput").value = "";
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