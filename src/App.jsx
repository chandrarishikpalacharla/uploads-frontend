import React, { useState } from "react";
import "./App.css";
import { downloadExcel, uploadCsv } from "./Service/Api"; // ← updated import

function App() {

  const [files,   setFiles]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false); // ← new state
  const [message, setMessage] = useState(null);


  const handleFileChange = (event) => {
    setFiles(event.target.files);
    setMessage(null);
  };


  const handleUpload = async () => {

    if (files.length === 0) {
      setMessage({ text: "Please select at least one CSV file.", type: "error" });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      for (let i = 0; i < files.length; i++) {
        await uploadCsv(files[i]);
      }
      setMessage({ text: "Upload started successfully 🚀", type: "success" });
      setFiles([]);

    } catch (error) {
      console.error(error);
      setMessage({
        text: error.message || "Upload failed. Please try again.",
        type: "error"
      });

    } finally {
      setLoading(false);
    }
  };


  // ── Updated download handler ───────────────────────────────────
  const handleDownload = async () => {

    setDownloading(true);  // ← show loading on button
    setMessage(null);

    try {
      await downloadExcel(); // ← updated function
      setMessage({ text: "Download started 📥", type: "success" });

    } catch (error) {
      console.error(error);
      setMessage({ text: "Download failed. Please try again.", type: "error" });

    } finally {
      setDownloading(false); // ← hide loading
    }
  };


  return (
    <div className="container">

      <h2>CSV File Upload System 📂</h2>

      <input
        type="file"
        accept=".csv"
        multiple
        onChange={handleFileChange}
        disabled={loading}
      />

      <br /><br />

      <button onClick={handleUpload} disabled={loading || downloading}>
        {loading ? "Uploading..." : "Upload CSV 🚀"}
      </button>

      <br /><br />

      {/* ── Updated download button ── */}
      <button onClick={handleDownload} disabled={loading || downloading}>
        {downloading ? "Preparing Excel..." : "Download Excel 📊"}
      </button>

      {/* Status Message */}
      {message && (
        <p style={{ color: message.type === "success" ? "green" : "red" }}>
          {message.text}
        </p>
      )}

      {/* Selected File List */}
      {files.length > 0 && (
        <div className="fileList">
          <h3>Selected Files:</h3>
          {[...files].map((file, index) => (
            <p key={index}>{file.name}</p>
          ))}
        </div>
      )}

    </div>
  );
}

export default App;
