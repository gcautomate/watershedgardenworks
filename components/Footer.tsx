export default function Footer() {
  return (
    <footer style={{ background: "#1c3a27", color: "#9fb8a7", padding: "44px 22px 30px", marginTop: 0 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 26, fontSize: 14.5, lineHeight: 1.8 }}>
        <div>
          <p style={{ color: "white", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Watershed Garden Works</p>
          <p>Retail &amp; wholesale nursery specializing in Pacific Northwest native plants, with an organic farm, in Longview, Washington.</p>
        </div>
        <div>
          <p style={{ color: "#e8a33d", fontWeight: 700, marginBottom: 8 }}>Visit</p>
          <p>2039 44th Ave<br />Longview, WA 98632<br />Tue–Fri 10am–5pm · Sat 10am–2pm</p>
        </div>
        <div>
          <p style={{ color: "#e8a33d", fontWeight: 700, marginBottom: 8 }}>Contact</p>
          <p><a href="tel:+13604236456" style={{ color: "#cfe3d4" }}>360-423-6456</a><br />
          <a href="mailto:dixie@watershedgardenworks.com" style={{ color: "#cfe3d4" }}>dixie@watershedgardenworks.com</a><br />
          <a href="mailto:scott@watershedgardenworks.com" style={{ color: "#cfe3d4" }}>scott@watershedgardenworks.com</a></p>
        </div>
      </div>
      <p style={{ textAlign: "center", marginTop: 30, fontSize: 13, opacity: 0.7 }}>© Watershed Garden Works · Longview, Washington</p>
    </footer>
  );
}
