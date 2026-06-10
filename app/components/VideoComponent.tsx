import { Video } from "@imagekit/next";
import { IVideo } from "@/models/Video";

export default function VideoComponent({ video }: { video: IVideo }) {
  return (
    <article className="feature-card">
      <div style={{ aspectRatio: "9/16", overflow: "hidden", borderRadius: 12 }}>
        <Video
          src={video.videoUrl}
          transformation={[{ height: 960, width: 540, quality: 85 }]}
          controls={video.controls}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <h3 style={{ marginTop: 18 }}>{video.title}</h3>
      <p>{video.description}</p>
    </article>
  );
}
