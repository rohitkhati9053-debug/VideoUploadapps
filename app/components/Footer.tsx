import Link from "next/link";
import { Aperture, Camera, Code2, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link href="/" className="brand">
            <span className="brand-mark"><Aperture size={19} /></span>
            FrameForge
          </Link>
          <p className="footer-copy">
            A faster, sharper home for every frame you create.
          </p>
        </div>
        <div className="footer-links">
          <Link href="/#features">Features</Link>
          <Link href="/upload">Studio</Link>
          <Link href="/login">Sign in</Link>
        </div>
        <div className="social-links" aria-label="Social links">
          <a href="https://github.com" aria-label="Code"><Code2 size={17} /></a>
          <a href="https://instagram.com" aria-label="Camera"><Camera size={17} /></a>
          <a href="https://linkedin.com" aria-label="Share"><Share2 size={17} /></a>
        </div>
      </div>
    </footer>
  );
}
