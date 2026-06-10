"use client";

import { Film, ImageIcon, Sparkles } from "lucide-react";
import { useState } from "react";
import ImageEnhancer from "../components/ImageEnhancer";
import VideoUploadForm from "../components/VideoUploadForm";

export default function StudioPage() {
  const [tab, setTab] = useState<"image" | "video">("image");
  return (
    <section className="studio-page">
      <div className="studio-glow" />
      <div className="shell">
        <div className="studio-heading reveal">
          <span className="eyebrow"><Sparkles size={14} /> Private creator workspace</span>
          <h1>Make every upload <span>look its best.</span></h1>
          <p>Enhance images in real time or publish a polished video from one focused workspace.</p>
        </div>
        <div className="studio-shell reveal reveal-delay">
          <div className="studio-tabs">
            <button onClick={() => setTab("image")} className={tab === "image" ? "active" : ""}><ImageIcon size={16} /> Image enhancer</button>
            <button onClick={() => setTab("video")} className={tab === "video" ? "active" : ""}><Film size={16} /> Video publisher</button>
          </div>
          <div className="studio-content">
            <div className="studio-section-title">
              <div><h2>{tab === "image" ? "Enhance an image" : "Publish a video"}</h2><p>{tab === "image" ? "Upload once and preview ImageKit transformations instantly." : "Upload your video, add the details, then publish it."}</p></div>
              <span>IMAGEKIT POWERED</span>
            </div>
            {tab === "image" ? <ImageEnhancer /> : <VideoUploadForm />}
          </div>
        </div>
      </div>
    </section>
  );
}
