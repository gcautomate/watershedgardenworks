export default function Footer() {
  return (
    <footer style={{ background: "#0b3d21", color: "#9fb8a7", padding: "54px 24px 34px" }}>
      <div style={{ maxWidth: 1150, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 30, fontSize: 14.5, lineHeight: 1.85 }}>
        <div>
          <p style={{ color: "white", fontWeight: 800, fontSize: 17, marginBottom: 10 }}>Watershed Garden Works</p>
          <p>Retail &amp; wholesale nursery specializing in Pacific Northwest native plants, with an organic farm, in Longview, Washington.</p>
        </div>
        <div>
          <p style={{ color: "#e8a33d", fontWeight: 700, marginBottom: 10, fontSize: 13.5, letterSpacing: 1.5, textTransform: "uppercase" }}>Visit</p>
          <p>2039 44th Ave<br />Longview, WA 98632<br />Tue–Fri 10am–5pm · Sat 10am–2pm</p>
        </div>
        <div>
          <p style={{ color: "#e8a33d", fontWeight: 700, marginBottom: 10, fontSize: 13.5, letterSpacing: 1.5, textTransform: "uppercase" }}>Contact</p>
          <p><a href="tel:+13604236456" style={{ color: "#cfe3d4", textDecoration: "none" }}>360-423-6456</a><br />
          <a href="mailto:dixie@watershedgardenworks.com" style={{ color: "#cfe3d4", textDecoration: "none" }}>dixie@watershedgardenworks.com</a><br />
          <a href="mailto:scott@watershedgardenworks.com" style={{ color: "#cfe3d4", textDecoration: "none" }}>scott@watershedgardenworks.com</a></p>
        </div>
      </div>
      <p style={{ textAlign: "center", marginTop: 34, fontSize: 13, opacity: 0.65 }}>© Watershed Garden Works · Longview, Washington · since 1962</p>
    </footer>
  );
}
