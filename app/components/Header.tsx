"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Aperture, ArrowUpRight, LogOut, Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { useNotification } from "./Notification";

export default function Header() {
  const { data: session, status } = useSession();
  const { showNotification } = useNotification();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);
  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" });
    showNotification("Signed out successfully", "success");
  };

  return (
    <header className="site-header">
      <nav className="shell nav-wrap">
        <Link href="/" className="brand" onClick={close}>
          <span className="brand-mark"><Aperture size={19} /></span>
          FrameForge
        </Link>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className={`nav-links ${open ? "nav-open" : ""}`}>
          <Link href="/#features" onClick={close}>Features</Link>
          <Link href="/#workflow" onClick={close}>How it works</Link>
          {session && <Link href="/upload" onClick={close}>Studio</Link>}
          <div className="nav-actions">
            {status === "loading" ? (
              <span className="nav-loading" />
            ) : session ? (
              <>
                <span className="user-chip">{session.user?.email?.split("@")[0]}</span>
                <button className="icon-button" onClick={handleSignOut} aria-label="Sign out">
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-button" onClick={close}>Sign in</Link>
                <Link href="/register" className="button button-small" onClick={close}>
                  Start creating <ArrowUpRight size={15} />
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
      <div className="announcement">
        <Sparkles size={13} /> Now with real-time ImageKit enhancement
      </div>
    </header>
  );
}
