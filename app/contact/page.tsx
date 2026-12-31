const GREEN = "#14532d";

export const metadata = { title: "Contact Us", description: "Reach Watershed Garden Works — 2039 44th Ave, Longview WA 98632, 360-423-6456. Open Tuesday–Friday 10–5, Saturday 10–2." };

export default function Contact() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "140px 22px 80px" }}>
      <p style={{ color: GREEN, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 12 }}>— Questions, quotes & availability</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem,4.4vw,3.1rem)", color: "#1c2420", marginBottom: 18 }}>Contact Us</h1>
      <p style={{ fontSize: 18, lineHeight: 1.85, maxWidth: 680 }}>
        Please reach out if you have any questions about our plants or need a quote on a landscaping,
        ecology, or gardening project. Our stock is always changing — even if you don&rsquo;t see it
        mentioned on our site, there&rsquo;s still a possibility we have it.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 22, marginTop: 36 }}>
        <div style={{ background: "white", borderRadius: 10, padding: "26px 24px", boxShadow: "0 4px 18px rgba(0,0,0,0.07)" }}>
          <h2 style={{ fontSize: 20, color: GREEN, marginBottom: 12 }}>Visit</h2>
          <p style={{ fontSize: 16.5, lineHeight: 1.85 }}>
            2039 44th Ave<br />Longview, WA 98632<br /><br />
            <b>Hours</b><br />
            Tuesday – Friday: 10am – 5pm<br />
            Saturday: 10am – 2pm<br />
            Sunday &amp; Monday: closed
          </p>
          <a href="https://maps.google.com/?q=2039+44th+Ave,+Longview,+WA+98632" target="_blank" rel="noopener" style={{ color: GREEN, fontSize: 15.5 }}>Open in Google Maps →</a>
        </div>
        <div style={{ background: "white", borderRadius: 10, padding: "26px 24px", boxShadow: "0 4px 18px rgba(0,0,0,0.07)" }}>
          <h2 style={{ fontSize: 20, color: GREEN, marginBottom: 12 }}>Reach us</h2>
          <p style={{ fontSize: 16.5, lineHeight: 2 }}>
            <b>Phone</b><br /><a href="tel:+13604236456" style={{ color: GREEN }}>360-423-6456</a><br />
            <b>Email</b><br />
            <a href="mailto:dixie@watershedgardenworks.com" style={{ color: GREEN }}>dixie@watershedgardenworks.com</a><br />
            <a href="mailto:scott@watershedgardenworks.com" style={{ color: GREEN }}>scott@watershedgardenworks.com</a>
          </p>
          <p style={{ fontSize: 15, color: "#5c6f63", lineHeight: 1.7 }}>
            For wholesale inquiries, include your species list, sizes, quantities, and timeline — we&rsquo;ll come back with availability and pricing.
          </p>
        </div>
      </div>
    </main>
  );
}
