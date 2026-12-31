import Link from "next/link";

const LINKS: [string, string][] = [
  ["Nursery", "/nursery"], ["Farm", "/farm"], ["Our Story", "/our-story"],
  ["Resources", "/resources"], ["Availability List", "/availability"], ["Services", "/services"], ["Contact Us", "/contact"],
];

export default function Nav() {
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(28,58,39,0.97)", backdropFilter: "blur(8px)" }}>
      <div style={{ maxWidth: 1150, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <Link href="/" style={{ color: "white", fontSize: 19, fontWeight: 700, textDecoration: "none", letterSpacing: 0.4 }}>Watershed Garden Works</Link>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} style={{ color: "#cfe3d4", textDecoration: "none", fontSize: 14.5 }}>{label}</Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
