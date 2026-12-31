import Link from "next/link";

const LINKS: [string, string][] = [
  ["Nursery", "/nursery"], ["Farm", "/farm"], ["Our Story", "/our-story"],
  ["Availability", "/availability"], ["Services", "/services"], ["Resources", "/resources"],
];

export default function Nav() {
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: "rgba(250,247,242,0.92)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(20,83,45,0.08)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "15px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <Link href="/" style={{ color: "#14532d", fontSize: 20, fontWeight: 800, textDecoration: "none", letterSpacing: -0.3 }}>Watershed Garden Works</Link>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "center" }}>
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} style={{ color: "#3f5546", textDecoration: "none", fontSize: 14, fontWeight: 600 }}>{label}</Link>
          ))}
          <Link href="/contact" style={{ background: "#14532d", color: "#fff", padding: "9px 22px", borderRadius: 999, textDecoration: "none", fontSize: 14, fontWeight: 700, boxShadow: "0 1px 4px rgba(20,83,45,.3)" }}>Contact</Link>
        </div>
      </div>
    </nav>
  );
}
