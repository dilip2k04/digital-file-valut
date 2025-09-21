import { useState, useEffect } from "react";
import api from "../api/api";

export default function Dashboard({ userId }) {
  const [files, setFiles] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/files/user/${userId}`);
      setFiles(data);
    } catch (error) {
      console.error("Error fetching files:", error);
      alert("Failed to fetch files");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file");
    
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("userId", userId);
      formData.append("file", file);

      await api.post("/files/upload", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setFile(null);
      fetchFiles();
      alert("File uploaded successfully!");
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload file");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (fileId, fileName) => {
    window.open(`http://localhost:5000/api/files/download/${fileId}`, '_blank');
  };

  const handleDelete = async (fileId) => {
    if (window.confirm("Are you sure you want to delete this file?")) {
      try {
        await api.delete(`/files/delete/${fileId}`);
        fetchFiles();
        alert("File deleted successfully!");
      } catch (error) {
        console.error("Delete error:", error);
        alert("Failed to delete file");
      }
    }
  };

  useEffect(() => {
    if (userId) {
      fetchFiles();
    }
  }, [userId]);

  return (
    <div>
      <h2>Dashboard - User ID: {userId}</h2>
      
      <div className="upload-section">
        <h3>Upload New File</h3>
        <input 
          type="file" 
          onChange={(e) => setFile(e.target.files[0])} 
          disabled={loading}
        />
        <button onClick={handleUpload} disabled={loading || !file}>
          {loading ? "Uploading..." : "Upload File"}
        </button>
      </div>
      
      <h3>Your Files</h3>
      {loading ? (
        <p>Loading files...</p>
      ) : files.length === 0 ? (
        <p>No files uploaded yet</p>
      ) : (
        <ul className="file-list">
          {files.map((f) => (
            <li key={f.id} className="file-item">
              <span>{f.fileName}</span>
              <div className="file-actions">
                <button onClick={() => handleDownload(f.id, f.fileName)}>
                  Download
                </button>
                <button onClick={() => handleDelete(f.id)} className="delete-btn">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}