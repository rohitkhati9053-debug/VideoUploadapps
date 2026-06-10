"use client";

import type { UploadResponse } from "@imagekit/next";
import { CheckCircle2, Film, Send } from "lucide-react";
import { useState } from "react";
import FileUpload from "./FileUpload";
import { useNotification } from "./Notification";

export default function VideoUploadForm() {
  const { showNotification } = useNotification();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [upload, setUpload] = useState<UploadResponse | null>(null);
  const [progress, setProgress] = useState(0);
  const [saving, setSaving] = useState(false);

  const publish = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!upload?.url) {
      showNotification("Upload a video before publishing.", "warning");
      return;
    }
    setSaving(true);
    try {
      const response = await fetch("/api/video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          videoUrl: upload.filePath || upload.url,
          thumbnailUrl: upload.thumbnailUrl || upload.url,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not publish video.");
      showNotification("Video published successfully.", "success");
      setTitle(""); setDescription(""); setUpload(null); setProgress(0);
    } catch (error) {
      showNotification(error instanceof Error ? error.message : "Could not publish video.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={publish} className="studio-form">
      <FileUpload fileType="video" onSuccess={setUpload} onProgress={setProgress} />
      {progress > 0 && progress < 100 && <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>}
      {upload && <div className="success-note"><CheckCircle2 size={16} /> Upload complete. Add details and publish.</div>}
      <div className="field-grid">
        <label className="field"><span>Video title</span><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="A name people remember" required /></label>
        <label className="field"><span>Description</span><textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What is this video about?" rows={4} required /></label>
      </div>
      <button className="button" disabled={saving || !upload} type="submit">
        {saving ? "Publishing..." : "Publish video"} {saving ? <Film size={16} /> : <Send size={16} />}
      </button>
    </form>
  );
}
