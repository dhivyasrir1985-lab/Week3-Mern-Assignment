import React, { useState, useEffect } from "react";
import api from "../api/axios";

export default function ImageUpload({ currentAvatar, onUploaded }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!file) { setPreview(""); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  async function upload(event) {
    event.preventDefault();
    if (!file) return setMessage("Choose an image first.");
    const body = new FormData();
    body.append("image", file);
    try {
      setBusy(true);
      const { data } = await api.post("/upload", body);
      setMessage(data.message);
      onUploaded(data.imageUrl);
      setFile(null);
    } catch (error) {
      setMessage(error.response?.data?.message || "Upload failed.");
    } finally { setBusy(false); }
  }

  const imageSrc = preview || (currentAvatar ? `http://localhost:5000${currentAvatar}` : "");
  return (
    <form className="upload-panel" onSubmit={upload}>
      <div><p className="eyebrow">PROFILE IMAGE</p><h3>Image upload</h3><p className="muted">JPG, PNG, WEBP or GIF · up to 5 MB</p></div>
      {imageSrc && <img className="avatar-preview" src={imageSrc} alt="Selected profile preview" />}
      <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => setFile(e.target.files?.[0] || null)} />
      <button className="button button-secondary button-small" disabled={!file || busy}>{busy ? "Uploading..." : "Upload image"}</button>
      {message && <p className="helper-text">{message}</p>}
    </form>
  );
}
