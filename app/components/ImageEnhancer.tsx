"use client";

import { buildSrc, type UploadResponse } from "@imagekit/next";
import { Download, ImageIcon, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import FileUpload from "./FileUpload";

export default function ImageEnhancer() {
  const [image, setImage] = useState<UploadResponse | null>(null);
  const [quality, setQuality] = useState(90);
  const [sharpness, setSharpness] = useState(18);
  const [width, setWidth] = useState(1600);
  const endpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT || "";

  const enhancedUrl = useMemo(() => {
    if (!image?.filePath && !image?.url) return "";
    return buildSrc({
      urlEndpoint: endpoint,
      src: image.filePath || image.url || "",
      transformation: [{ width, quality, sharpen: sharpness, format: "auto" }],
    });
  }, [endpoint, image, quality, sharpness, width]);

  return (
    <div className="enhancer-layout">
      <div className="enhancer-controls">
        <FileUpload fileType="image" onSuccess={setImage} />
        <div className="control-group">
          <label><span>Output quality</span><strong>{quality}%</strong></label>
          <input type="range" min="40" max="100" value={quality} onChange={(e) => setQuality(Number(e.target.value))} />
        </div>
        <div className="control-group">
          <label><span>Sharpness</span><strong>{sharpness}</strong></label>
          <input type="range" min="0" max="50" value={sharpness} onChange={(e) => setSharpness(Number(e.target.value))} />
        </div>
        <label className="field"><span>Export width</span>
          <select value={width} onChange={(e) => setWidth(Number(e.target.value))}>
            <option value="1080">1080px</option><option value="1600">1600px</option><option value="2400">2400px</option><option value="3840">4K / 3840px</option>
          </select>
        </label>
        {enhancedUrl && <a className="button" href={enhancedUrl} download target="_blank" rel="noreferrer">Open enhanced image <Download size={16} /></a>}
      </div>
      <div className="preview-panel">
        {enhancedUrl ? (
          <>
            {/* ImageKit already optimizes and transforms this remote preview URL. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={enhancedUrl} alt="Enhanced preview" />
            <span className="preview-badge"><Sparkles size={13} /> Live enhanced preview</span>
          </>
        ) : (
          <div className="empty-preview"><ImageIcon size={35} /><strong>Your enhanced image appears here</strong><span>Upload an image, then tune the controls.</span></div>
        )}
      </div>
    </div>
  );
}
