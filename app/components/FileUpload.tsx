"use client";

import { upload, type UploadResponse } from "@imagekit/next";
import { CloudUpload, FileCheck2, LoaderCircle } from "lucide-react";
import { useRef, useState } from "react";

interface FileUploadProps {
  onSuccess: (res: UploadResponse) => void;
  onProgress?: (progress: number) => void;
  fileType: "image" | "video";
}

export default function FileUpload({ onSuccess, onProgress, fileType }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");

  const handleFile = async (file?: File) => {
    if (!file) return;
    const validPrefix = `${fileType}/`;
    const limit = fileType === "video" ? 100 : 20;
    if (!file.type.startsWith(validPrefix)) {
      setError(`Please select a valid ${fileType} file.`);
      return;
    }
    if (file.size > limit * 1024 * 1024) {
      setError(`File size must be less than ${limit} MB.`);
      return;
    }

    setFileName(file.name);
    setUploading(true);
    setError(null);
    onProgress?.(0);

    try {
      const authRes = await fetch("/api/imagekit-auth");
      if (!authRes.ok) throw new Error("Could not authorize the upload.");
      const auth = await authRes.json();
      const result = await upload({
        file,
        fileName: file.name,
        publicKey: auth.publicKey,
        signature: auth.signature,
        expire: auth.expire,
        token: auth.token,
        folder: fileType === "video" ? "/frameforge/videos" : "/frameforge/images",
        onProgress: (event) => {
          if (event.lengthComputable) onProgress?.(Math.round((event.loaded / event.total) * 100));
        },
      });
      onSuccess(result);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        className="sr-only"
        type="file"
        accept={`${fileType}/*`}
        onChange={(event) => handleFile(event.target.files?.[0])}
      />
      <button
        type="button"
        className={`dropzone ${dragging ? "dropzone-active" : ""}`}
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => { event.preventDefault(); setDragging(false); handleFile(event.dataTransfer.files?.[0]); }}
      >
        <span className="dropzone-icon">
          {uploading ? <LoaderCircle className="spin" size={26} /> : fileName ? <FileCheck2 size={26} /> : <CloudUpload size={26} />}
        </span>
        <strong>{uploading ? "Uploading to ImageKit..." : fileName || `Drop your ${fileType} here`}</strong>
        <span>{uploading ? "Keep this tab open for a moment" : `or click to browse · max ${fileType === "video" ? "100" : "20"} MB`}</span>
      </button>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}
