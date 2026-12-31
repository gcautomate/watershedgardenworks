import Image from "next/image";
import Link from "next/link";

const GREEN = "#14532d";
const MUTED = "#555";

export default function Home() {
  return (
    <main>
      {/* FULL-VIEWPORT HERO */}
      <section style={{ position: "relative", height: "100vh", minHeight: 620, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div className="hero-img" style={{ position: "absolute", inset: 0 }}>
          <Image src="/img/img12.jpg" alt="Inside the nursery greenhouse at Watershed Garden Works" fill priority style={{ objectFit: "cover" }} />
        </div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(11,61,33,0.42), rgba(11,61,33,0.66))" }} />
        <div style={{ position: "relative", textAlign: "center", color: "white", padding: "110px 22px 40px", maxWidth: 900 }}>
          <p className="fade-up" style={{ fontSize: 13.5, fontWeight: 700, letterSpacing: 2.4, textTransform: "uppercase", opacity: 0.85, marginBottom: 20 }}>Longview, Washington · since 1962</p>
          <h1 className="fade-up-1" style={{ fontSize: "clamp(2.2rem, 6vw, 4.2rem)", lineHeight: 1.08, margin: "0 0 22px", fontWeight: 800, letterSpacing: -1.5 }}>Pacific Northwest native plants, grown from seed to seed</h1>
          <p className="fade-up-2" style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", opacity: 0.92, marginBottom: 36, lineHeight: 1.65, maxWidth: 640, marginLeft: "auto", marginRight: "auto" }}>Retail &amp; wholesale nursery · custom seed collection · revegetation · organic farm</p>
          <div className="fade-up-3" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/availability" style={{ background: "#e8a33d", color: "#1a1a1a", padding: "15px 34px", borderRadius: 999, textDecoration: "none", fontWeight: 700, fontSize: 15.5, boxShadow: "0 4px 16px rgba(232,163,61,0.4)" }}>Browse the availability list</Link>
            <Link href="/nursery" style={{ border: "2px solid rgba(255,255,255,0.85)", color: "white", padding: "13px 32px", borderRadius: 999, textDecoration: "none", fontSize: 15.5, fontWeight: 600 }}>About the nursery</Link>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 28, left: 0, right: 0, textAlign: "center", color: "rgba(255,255,255,0.65)", fontSize: 13, letterSpacing: 1 }}>scroll</div>
      </section>

      {/* INSTANT-TRUST STATS BAND */}
      <section style={{ background: GREEN, color: "white", padding: "44px 22px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 26, textAlign: "center" }}>
          {[
            ["200+", "species in production"],
            ["60+", "years on this land"],
            ["103", "lines on the current wholesale list"],
            ["WSDOT", "among our past clients"],
          ].map(([big, small]) => (
            <div key={small}>
              <p style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 800, margin: 0, letterSpacing: -1 }}>{big}</p>
              <p style={{ fontSize: 14, opacity: 0.82, margin: "6px 0 0" }}>{small}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section style={{ maxWidth: 780, margin: "0 auto", padding: "80px 22px 54px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.3rem)", color: GREEN, marginBottom: 20, fontWeight: 800, letterSpacing: -0.8 }}>A nursery rooted in the bioregion</h2>
        <p style={{ fontSize: 17.5, lineHeight: 1.85, color: "#333" }}>
          Watershed Garden Works is a retail and wholesale nursery specializing in Pacific Northwest native plants.
          We serve our local community as well as restoration and landscaping projects throughout the region —
          alongside a wide variety of ornamentals and edibles, and an organic farm on ground our family has
          worked since 1962.
        </p>
      </section>

      {/* FEATURE CARDS */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "6px 22px 80px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
        {[
          ["/nursery", "/img/img09.jpg", "The Nursery", "Two hundred-plus species in production — natives, ornamentals, edibles — with contract growing and live-stake cutting blocks."],
          ["/availability", "/img/img04.jpg", "Wholesale Availability", "The current list, searchable: botanical name, size, quantity, and price for every plant in production."],
          ["/farm", "/img/heirloom-tomatoes.jpg", "The Farm", "Organic produce, eggs, and plant starts — plus our CSA and the Friend of the Farmer card."],
          ["/services", "/img/img11.jpg", "Revegetation & Consulting", "Custom seed collection, revegetation services, and consultation on Northwest plantings."],
        ].map(([href, src, title, body]) => (
          <Link key={href} href={href} style={{ textDecoration: "none", color: "inherit" }}>
            <div style={{ background: "white", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", height: "100%", transition: "transform .25s cubic-bezier(0.2,0,0,1), box-shadow .25s" }}>
              <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
                <Image src={src as string} alt={title as string} fill style={{ objectFit: "cover" }} />
              </div>
              <div style={{ padding: "24px 24px 28px" }}>
                <h3 style={{ fontSize: 20, color: GREEN, margin: "0 0 10px", fontWeight: 800, letterSpacing: -0.4 }}>{title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.7, margin: 0, color: MUTED }}>{body}</p>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* CLIENT TRUST — full-width light band */}
      <section style={{ background: "white", padding: "64px 22px", borderTop: "1px solid rgba(20,83,45,0.07)", borderBottom: "1px solid rgba(20,83,45,0.07)" }}>
        <div style={{ maxWidth: 980, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2.2, textTransform: "uppercase", color: GREEN, marginBottom: 22 }}>Trusted across the region</p>
          <p style={{ fontSize: "clamp(1.05rem, 2.4vw, 1.35rem)", lineHeight: 2, color: "#2c4034", fontWeight: 600 }}>
            City of Portland · City of Seattle · City of Vancouver · King County · WSDOT ·
            Cowlitz County Public Works · The Cowlitz Indian Tribe · Lower Columbia College
          </p>
          <p style={{ fontSize: 14, marginTop: 22, color: "#7b8c80" }}>
            Members of the Oregon Association of Nurseries · Washington State Nursery and Landscape Association · The Seed Savers Exchange
          </p>
        </div>
      </section>

      {/* STORY TEASER — full-bleed image section */}
      <section style={{ position: "relative", minHeight: "62vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <Image src="/img/scott-dixie.jpg" alt="Scott and Dixie Edwards" fill style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(11,61,33,0.55), rgba(11,61,33,0.75))" }} />
        <div style={{ position: "relative", textAlign: "center", color: "white", padding: "60px 22px", maxWidth: 720 }}>
          <p style={{ fontSize: "clamp(1.3rem, 3vw, 1.8rem)", fontStyle: "italic", lineHeight: 1.6, marginBottom: 24, fontWeight: 400 }}>
            &ldquo;It&rsquo;s always a pleasure when we can be involved in something from seed to seed.&rdquo;
          </p>
          <Link href="/our-story" style={{ color: "white", fontSize: 15, fontWeight: 600, borderBottom: "2px solid #e8a33d", paddingBottom: 4, textDecoration: "none" }}>Read our story — the long and winding path back to 1962 →</Link>
        </div>
      </section>

      {/* FINAL CTA — full viewport feel */}
      <section style={{ padding: "110px 22px", textAlign: "center", background: "#f0ede4" }}>
        <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.6rem)", color: GREEN, fontWeight: 800, letterSpacing: -1, marginBottom: 18 }}>Come walk the rows with us</h2>
        <p style={{ fontSize: 17, color: MUTED, maxWidth: 560, margin: "0 auto 34px", lineHeight: 1.75 }}>
          Tuesday–Friday 10am–5pm · Saturday 10am–2pm<br />2039 44th Ave, Longview, Washington
        </p>
        <Link href="/contact" style={{ background: GREEN, color: "white", padding: "16px 40px", borderRadius: 999, textDecoration: "none", fontWeight: 700, fontSize: 16, boxShadow: "0 4px 14px rgba(20,83,45,.35)" }}>Plan your visit</Link>
      </section>
    </main>
  );
}
