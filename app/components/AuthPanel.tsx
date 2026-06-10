import Link from "next/link";
import { Aperture, BadgeCheck, Sparkles } from "lucide-react";

export default function AuthPanel({ mode, children }: { mode: "login" | "register"; children: React.ReactNode }) {
  const login = mode === "login";
  return (
    <section className="auth-page">
      <div className="auth-orb" />
      <div className="auth-card reveal">
        <div className="auth-side">
          <Link href="/" className="brand"><span className="brand-mark"><Aperture size={19} /></span>FrameForge</Link>
          <div>
            <span className="eyebrow"><Sparkles size={14} /> Creator workspace</span>
            <h1>{login ? "Welcome back to your studio." : "Your strongest work starts with one frame."}</h1>
            <p>Upload, enhance, transform, and publish without leaving your creative flow.</p>
          </div>
          <div className="auth-benefits"><span><BadgeCheck size={15} /> Secure media uploads</span><span><BadgeCheck size={15} /> Real-time enhancements</span><span><BadgeCheck size={15} /> Globally optimized delivery</span></div>
        </div>
        <div className="auth-form-wrap">
          <div className="auth-form-heading">
            <span>{login ? "SIGN IN" : "CREATE ACCOUNT"}</span>
            <h2>{login ? "Continue creating" : "Open your studio"}</h2>
            <p>{login ? "Enter your details to access your workspace." : "It only takes a minute to get started."}</p>
          </div>
          {children}
          <p className="auth-switch">
            {login ? "New to FrameForge? " : "Already have an account? "}
            <Link href={login ? "/register" : "/login"}>{login ? "Create an account" : "Sign in"}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
