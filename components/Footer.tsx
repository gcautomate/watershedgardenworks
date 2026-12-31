import Link from "next/link";

const GREEN_PALE = "#dceadd";
const MUTED_ON_DARK = "#a7c3af";

export default function Footer() {
  return (
    <footer style={{ background: "#0b3d21", color: MUTED_ON_DARK, position: "relative", overflow: "hidden" }}>
      {/* decorative leaf watermark */}
      <svg width="420" height="420" viewBox="0 0 24 24" fill="none" stroke="rgba(220,234,221,0.05)" strokeWidth="0.7" style={{ position: "absolute", right: -110, top: -60, transform: "rotate(24deg)", pointerEvents: "none" }}><path d="M12 22c6-3 8-8 8-14-6 0-13 3-13 12 0 1 0 1.5.5 2" /><path d="M12 22c0-6 2-10 6-13" /></svg>
      <svg width="300" height="300" viewBox="0 0 24 24" fill="none" stroke="rgba(220,234,221,0.04)" strokeWidth="0.7" style={{ position: "absolute", left: -80, bottom: -80, transform: "rotate(-30deg)", pointerEvents: "none" }}><path d="M12 22c6-3 8-8 8-14-6 0-13 3-13 12 0 1 0 1.5.5 2" /></svg>

      {/* top strip: season note */}
      <div style={{ borderBottom: "1px solid rgba(220,234,221,0.12)", padding: "24px 28px" }}>
        <p style={{ maxWidth: 1150, margin: "0 auto", fontSize: 14, letterSpacing: 0.3, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, flexWrap: "wrap", textAlign: "center" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#e8a33d" strokeWidth="2" strokeLinecap="round"><path d="M12 22c6-3 8-8 8-14-6 0-13 3-13 12 0 1 0 1.5.5 2" /></svg>
          <span style={{ color: GREEN_PALE }}>Now at the nursery:</span> the Winter 2025 wholesale availability list is live — 103 lines of natives ready for spring projects.
          <Link href="/availability" style={{ color: "#e8a33d", textDecoration: "none", fontWeight: 600, borderBottom: "1px solid rgba(232,163,61,0.5)" }}>Browse the list →</Link>
        </p>
      </div>

      <div style={{ maxWidth: 1150, margin: "0 auto", padding: "52px 24px 10px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 36, fontSize: 14.5, lineHeight: 1.85, position: "relative" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/wsg-logo.png" alt="" style={{ width: 34, height: 34, borderRadius: 7, objectFit: "cover", filter: "brightness(1.15)" }} />
            <p style={{ color: "white", fontWeight: 700, fontSize: 16.5, margin: 0 }}>Watershed Garden Works</p>
          </div>
          <p>Retail &amp; wholesale nursery specializing in Pacific Northwest native plants, with an organic farm, in Longview, Washington.</p>
          <p style={{ fontStyle: "italic", fontSize: 13.5, opacity: 0.8 }}>&ldquo;It&rsquo;s always a pleasure when we can be involved in something from seed to seed.&rdquo;</p>
        </div>
        <div>
          <p style={{ color: "#e8a33d", fontWeight: 700, marginBottom: 12, fontSize: 12.5, letterSpacing: 2, textTransform: "uppercase" }}>Explore</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {[["Nursery","/nursery"],["Farm & CSA","/farm"],["Our Story","/our-story"],["Availability List","/availability"],["Services","/services"],["Resources","/resources"]].map(([l,h]) => (
              <Link key={h} href={h} style={{ color: MUTED_ON_DARK, textDecoration: "none", fontSize: 14.5 }}>{l}</Link>
            ))}
          </div>
        </div>
        <div>
          <p style={{ color: "#e8a33d", fontWeight: 700, marginBottom: 12, fontSize: 12.5, letterSpacing: 2, textTransform: "uppercase" }}>Visit</p>
          <p>2039 44th Ave<br />Longview, WA 98632</p>
          <p style={{ marginTop: 6 }}>
            <span style={{ color: GREEN_PALE }}>Tue–Fri</span> 10am–5pm<br />
            <span style={{ color: GREEN_PALE }}>Saturday</span> 10am–2pm<br />
            <span style={{ opacity: 0.7, fontSize: 13.5 }}>Wholesale by appointment</span>
          </p>
        </div>
        <div>
          <p style={{ color: "#e8a33d", fontWeight: 700, marginBottom: 12, fontSize: 12.5, letterSpacing: 2, textTransform: "uppercase" }}>Contact</p>
          <p><a href="tel:+13604236456" style={{ color: GREEN_PALE, textDecoration: "none", fontSize: 17, fontWeight: 600 }}>360-423-6456</a></p>
          <p style={{ marginTop: 6 }}>
            <a href="mailto:dixie@watershedgardenworks.com" style={{ color: "#cfe3d4", textDecoration: "none" }}>dixie@watershedgardenworks.com</a><br />
            <a href="mailto:scott@watershedgardenworks.com" style={{ color: "#cfe3d4", textDecoration: "none" }}>scott@watershedgardenworks.com</a>
          </p>
        </div>
      </div>

      {/* seed-to-seed divider */}
      <div style={{ maxWidth: 1150, margin: "26px auto 0", padding: "0 24px", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ flex: 1, height: 1, background: "rgba(220,234,221,0.14)" }} />
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(232,163,61,0.7)" strokeWidth="2" strokeLinecap="round"><path d="M12 22c6-3 8-8 8-14-6 0-13 3-13 12 0 1 0 1.5.5 2" /></svg>
        <div style={{ flex: 1, height: 1, background: "rgba(220,234,221,0.14)" }} />
      </div>

      <div style={{ maxWidth: 1150, margin: "0 auto", padding: "18px 24px 30px", display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap", fontSize: 12.5, opacity: 0.75 }}>
        <p style={{ margin: 0 }}>© Watershed Garden Works · Longview, Washington · family land since 1962 · Oregon Association of Nurseries · WSNLA · Seed Savers Exchange</p>
        <p style={{ margin: 0 }}>Managed by <a href="https://auotam.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#e8a33d", textDecoration: "none", fontWeight: 600 }}>AUOTAM</a></p>
      </div>
    </footer>
  );
}
