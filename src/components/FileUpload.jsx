import React, { useState } from "react";

function FileUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (selectedFile) {
      setFiles([...files, selectedFile]);
      setSelectedFile(null);
      document.getElementById("fileInput").value = "";
    }
  };

  return (
    <div className="upload-container">
      <h2>File Upload Module</h2>

      <div className="upload-box">
        <input
          type="file"
          id="fileInput"
          onChange={handleFileChange}
        />
        <button onClick={handleUpload}>
          Upload File
        </button>
      </div>

      <div className="file-list">
        <h3>Uploaded Files</h3>

        {files.length === 0 ? (
          <p>No files uploaded yet.</p>
        ) : (
          files.map((file, index) => (
            <div key={index} className="file-card">
              📄 {file.name}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default FileUpload;