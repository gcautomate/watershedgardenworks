"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const LINKS: [string, string][] = [
  ["Nursery", "/nursery"], ["Farm", "/farm"], ["Our Story", "/our-story"],
  ["Availability", "/availability"], ["Services", "/services"], ["Resources", "/resources"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: "rgba(250,247,242,0.95)", backdropFilter: "blur(14px)", borderBottom: scrolled ? "1px solid rgba(20,83,45,0.18)" : "1px solid transparent", transition: "border-color .25s" }}>
        <div style={{ background: "#0b3d21", padding: "5px 28px", textAlign: "center" }}>
          <span style={{ color: "rgba(255,255,255,0.88)", fontSize: 12, letterSpacing: 0.3 }}>
            This is a preview of your managed website —{" "}
            <a href="https://buy.stripe.com/4gM8wR7m3eQweMpaDk7N60w" target="_blank" rel="noopener noreferrer" style={{ color: "#ffd166", fontWeight: 600, textDecoration: "none", borderBottom: "1px solid rgba(255,209,102,0.5)" }}>Subscribe to go live →</a>
          </span>
        </div>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "16px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, position: "relative" }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }} onClick={(e) => { setOpen(false); if (window.location.pathname === "/") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/wsg-logo.png" alt="Watershed Garden Works" style={{ width: 44, height: 44, borderRadius: 8, objectFit: "cover" }} />
          </Link>
          <div className="wgw-desktop-links" style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", display: "flex", gap: 26, alignItems: "center" }}>
            {LINKS.map(([label, href]) => (
              <Link key={href} href={href} style={{ color: "#44594b", textDecoration: "none", fontSize: 14.5, fontWeight: 450, letterSpacing: 0.2 }}>{label}</Link>
            ))}
          </div>
          <Link href="/contact" className="wgw-desktop-links" style={{ background: "#14532d", color: "#fff", padding: "9px 20px", borderRadius: 999, textDecoration: "none", fontSize: 13.5, fontWeight: 600, boxShadow: "0 1px 4px rgba(20,83,45,.3)" }}>Contact Us</Link>
          <button
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="wgw-burger"
            style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 8 }}
          >
            <div style={{ width: 24, height: 2.5, background: "#14532d", margin: "5px 0", borderRadius: 2, transition: "all .25s", transform: open ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
            <div style={{ width: 24, height: 2.5, background: "#14532d", margin: "5px 0", borderRadius: 2, opacity: open ? 0 : 1, transition: "all .2s" }} />
            <div style={{ width: 24, height: 2.5, background: "#14532d", margin: "5px 0", borderRadius: 2, transition: "all .25s", transform: open ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
          </button>
        </div>
      </nav>
      {/* mobile drawer */}
      {open && (
        <div style={{ position: "fixed", top: 87, left: 0, right: 0, bottom: 0, zIndex: 49, background: "#faf7f2", padding: "28px 24px", display: "flex", flexDirection: "column", gap: 4 }} onClick={(e) => { setOpen(false); if (window.location.pathname === "/") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } }}>
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} style={{ color: "#14532d", textDecoration: "none", fontSize: 22, fontWeight: 700, padding: "14px 0", borderBottom: "1px solid rgba(20,83,45,0.09)" }}>{label}</Link>
          ))}
          <Link href="/contact" style={{ marginTop: 20, background: "#14532d", color: "#fff", padding: "14px 22px", borderRadius: 999, textDecoration: "none", fontSize: 16, fontWeight: 700, textAlign: "center" }}>Contact Us</Link>
        </div>
      )}
      <style>{`
        @media (max-width: 860px) {
          .wgw-desktop-links { display: none !important; }
          .wgw-burger { display: block !important; }
        }
      `}</style>
    </>
  );
}
