import Link from "next/link";
import {
  ArrowRight, BadgeCheck, Clapperboard, CloudUpload, ImageIcon,
  Layers3, Play, SlidersHorizontal, Sparkles, WandSparkles, Zap,
} from "lucide-react";

const features = [
  { icon: CloudUpload, title: "One-click uploads", text: "Send high-resolution images and video straight to a globally optimized media library." },
  { icon: WandSparkles, title: "Instant enhancement", text: "Sharpen images, tune quality, and export modern formats without touching an editor." },
  { icon: Clapperboard, title: "Video-ready workflow", text: "Publish polished vertical video with custom thumbnails, descriptions, and playback controls." },
  { icon: Zap, title: "Fast by default", text: "ImageKit transformations and delivery keep every asset lightweight and beautifully crisp." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-grid" />
        <div className="shell hero-layout">
          <div className="hero-copy reveal">
            <span className="eyebrow"><Sparkles size={14} /> Media, upgraded</span>
            <h1>Turn every frame into <span>something magnetic.</span></h1>
            <p>
              Upload, enhance, and publish images and video from one elegant
              creative studio. Built for creators who care about every pixel.
            </p>
            <div className="hero-actions">
              <Link href="/register" className="button">Open your studio <ArrowRight size={17} /></Link>
              <Link href="/#features" className="button button-ghost"><Play size={15} fill="currentColor" /> Explore features</Link>
            </div>
            <div className="trust-row">
              <span><BadgeCheck size={15} /> No credit card</span>
              <span><BadgeCheck size={15} /> Secure uploads</span>
              <span><BadgeCheck size={15} /> Live transformations</span>
            </div>
          </div>

          <div className="hero-visual reveal reveal-delay">
            <div className="visual-glow" />
            <div className="media-card card-back">
              <div className="mini-label"><ImageIcon size={14} /> Original</div>
              <div className="abstract-image muted"><span /></div>
            </div>
            <div className="media-card card-front">
              <div className="card-top">
                <div><small>FRAMEFORGE STUDIO</small><strong>Golden hour.mp4</strong></div>
                <span className="live-dot">LIVE</span>
              </div>
              <div className="abstract-image"><span className="play-button"><Play size={19} fill="currentColor" /></span></div>
              <div className="timeline"><span /></div>
              <div className="card-stats">
                <span><Sparkles size={14} /> Enhanced</span>
                <span>4K · 24 FPS</span>
              </div>
            </div>
            <div className="float-chip float-one"><WandSparkles size={16} /> Auto enhance</div>
            <div className="float-chip float-two"><Layers3 size={16} /> Smart delivery</div>
          </div>
        </div>
      </section>

      <section className="logo-strip">
        <div className="shell logo-row">
          <span>IMAGEKIT POWERED</span><strong>PIXEL PERFECT</strong><strong>CREATOR FIRST</strong><strong>GLOBAL DELIVERY</strong>
        </div>
      </section>

      <section id="features" className="section shell">
        <div className="section-heading">
          <span className="eyebrow"><SlidersHorizontal size={14} /> Creative toolkit</span>
          <h2>Everything your media needs.<br /><span>Nothing it doesn&apos;t.</span></h2>
          <p>A focused workflow from raw upload to ready-to-share content.</p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text }, index) => (
            <article className="feature-card" key={title} style={{ "--delay": `${index * 80}ms` } as React.CSSProperties}>
              <div className="feature-icon"><Icon size={21} /></div>
              <span className="feature-number">0{index + 1}</span>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="workflow" className="section shell">
        <div className="cta-panel">
          <div className="cta-orb" />
          <span className="eyebrow"><Sparkles size={14} /> Your best work starts here</span>
          <h2>Ready to make your media impossible to ignore?</h2>
          <p>Create an account and start transforming in less than a minute.</p>
          <Link href="/register" className="button">Start creating free <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
