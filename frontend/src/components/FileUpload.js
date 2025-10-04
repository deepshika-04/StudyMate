// src/components/FileUpload.js
import React, { useState } from "react";
import axios from "axios";

function FileUpload({ setExtractedText }) {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://127.0.0.1:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setExtractedText(res.data.text);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Upload PDF</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default FileUpload;
