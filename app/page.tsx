import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* GRANTINA-STYLE ROUNDED INSET HERO */}
      <section style={{ position: "relative", margin: "76px 32px 56px", borderRadius: 22, overflow: "hidden", minHeight: "calc(100vh - 68px - 60px)", boxShadow: "0 18px 40px -12px rgba(28,25,23,.22)" }} className="hero-card">
        <Image src="/img/img12.jpg" alt="Inside the nursery greenhouse at Watershed Garden Works" fill priority style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, zIndex: 2, display: "flex", alignItems: "center", padding: "40px 6%", background: "linear-gradient(75deg, rgba(10,16,12,.74) 0%, rgba(10,16,12,.5) 34%, rgba(10,16,12,.16) 62%, rgba(10,16,12,.02) 100%)" }}>
          <div style={{ flex: 1, maxWidth: 580 }}>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, fontWeight: 700, letterSpacing: 2.2, textTransform: "uppercase", marginBottom: 16 }}>Longview, Washington · since 1962</p>
            <h1 style={{ textShadow: "0 2px 22px rgba(5,8,6,.55)", color: "#fff", fontSize: "clamp(2.1rem, 4.6vw, 3.7rem)", lineHeight: 1.06, margin: "0 0 18px", fontWeight: 500, letterSpacing: "-0.015em" }}>
              Pacific Northwest native plants, grown from seed to seed
            </h1>
            <p style={{ textShadow: "0 1px 14px rgba(5,8,6,.6)", color: "rgba(255,255,255,.95)", fontSize: "clamp(0.95rem, 1.15vw, 1.05rem)", lineHeight: 1.55, margin: "0 0 28px", maxWidth: "32rem" }}>
              Retail &amp; wholesale nursery · custom seed collection · revegetation · organic farm
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/availability" style={{ background: "#14532d", color: "#fff", padding: "13px 24px", borderRadius: 12, textDecoration: "none", fontWeight: 700, fontSize: 15, boxShadow: "0 4px 14px rgba(20,83,45,.4)" }}>Browse the availability list</Link>
              <Link href="/nursery" style={{ border: "2px solid rgba(255,255,255,.85)", color: "#fff", padding: "11px 22px", borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>About the nursery</Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS — Grantina probstat style */}
      <section style={{ padding: "1.2rem 0 3.2rem" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 18 }}>
          {[
            ["200+", "species in production"],
            ["60+", "years on this land"],
            ["103", "lines on the wholesale list"],
            ["WSDOT", "among past clients"],
          ].map(([n, l]) => (
            <div key={l} style={{ background: "white", borderRadius: 16, padding: "26px 22px", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "#14532d", letterSpacing: -1 }}>{n}</div>
              <div style={{ fontSize: 14, color: "#555", marginTop: 6 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ALTERNATING FEATURE ROWS — Grantina featrow style */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem 24px 3rem", display: "grid", gap: 72 }}>
        {[
          ["/nursery", "/img/img09.jpg", "The nursery", "Two hundred-plus species in production — Pacific Northwest natives first, plus ornamentals, edibles, and medicinals that play well with natives. Contract growing, live-stake cutting blocks, custom seed collection across the region.", "Walk the nursery →", false],
          ["/availability", "/img/img04.jpg", "The wholesale list, live and searchable", "Every plant in production this season — botanical name, common name, size, quantity, and price — straight from the Winter 2025 availability list. Stock changes constantly; the list keeps up.", "Search the list →", true],
          ["/farm", "/img/heirloom-tomatoes.jpg", "The organic farm", "Heirloom tomatoes, peppers, melons, berries, orchard fruit, eggs — season by season, soil first. Join the CSA for weekly shares with honey, jams, and jellies, or use the Friend of the Farmer card.", "See the farm →", false],
          ["/services", "/img/img11.jpg", "Revegetation, consulting, contract growing", "From salmon-habitat restoration experience to county-scale revegetation contracts — species selection, live stakes at competitive prices, and consultation on plantings that belong where they're planted.", "Talk about your project →", true],
        ].map(([href, src, title, body, link, rev]) => (
          <div key={href as string} style={{ display: "flex", alignItems: "center", gap: 44, flexWrap: "wrap", flexDirection: rev ? "row-reverse" : "row" }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <h2 style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.2rem)", lineHeight: 1.15, margin: "0 0 14px", color: "#1c1917", fontWeight: 700, letterSpacing: -0.5 }}>{title}</h2>
              <p style={{ fontSize: "1.02rem", lineHeight: 1.7, color: "#57534e", margin: "0 0 16px" }}>{body}</p>
              <Link href={href as string} style={{ color: "#14532d", fontWeight: 700, fontSize: 15, textDecoration: "none" }}>{link}</Link>
            </div>
            <div style={{ flex: 1, minWidth: 280, borderRadius: 18, overflow: "hidden", boxShadow: "0 8px 30px rgba(28,25,23,.12)" }}>
              <div style={{ position: "relative", aspectRatio: "4/3" }}>
                <Image src={src as string} alt={title as string} fill style={{ objectFit: "cover" }} />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* TRUST BAND */}
      <section style={{ background: "white", padding: "60px 24px", borderTop: "1px solid rgba(20,83,45,0.07)", borderBottom: "1px solid rgba(20,83,45,0.07)" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: 2.2, textTransform: "uppercase", color: "#14532d", marginBottom: 20 }}>Trusted across the region</p>
          <p style={{ fontSize: "clamp(1rem, 2.2vw, 1.25rem)", lineHeight: 2, color: "#2c4034", fontWeight: 600 }}>
            City of Portland · City of Seattle · City of Vancouver · King County · WSDOT ·
            Cowlitz County Public Works · The Cowlitz Indian Tribe · Lower Columbia College
          </p>
          <p style={{ fontSize: 13.5, marginTop: 20, color: "#7b8c80" }}>
            Oregon Association of Nurseries · Washington State Nursery and Landscape Association · The Seed Savers Exchange
          </p>
        </div>
      </section>

      {/* STORY TEASER */}
      <section className="teaser-card" style={{ position: "relative", margin: "56px 32px", borderRadius: 22, overflow: "hidden", minHeight: "52vh", boxShadow: "0 18px 40px -12px rgba(28,25,23,.22)" }}>
        <Image src="/img/scott-dixie.jpg" alt="Scott and Dixie Edwards" fill style={{ objectFit: "cover", objectPosition: "62% center" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "40px 6%", background: "linear-gradient(75deg, rgba(10,16,12,.72) 0%, rgba(10,16,12,.4) 45%, rgba(10,16,12,.08) 100%)" }}>
          <div style={{ maxWidth: 520 }}>
            <p style={{ color: "white", fontSize: "clamp(1.25rem, 2.6vw, 1.7rem)", fontStyle: "italic", lineHeight: 1.55, marginBottom: 22, fontWeight: 400, textShadow: "0 2px 16px rgba(5,8,6,.5)" }}>
              &ldquo;It&rsquo;s always a pleasure when we can be involved in something from seed to seed.&rdquo;
            </p>
            <Link href="/our-story" style={{ color: "white", fontSize: 15, fontWeight: 600, borderBottom: "2px solid #e8a33d", paddingBottom: 4, textDecoration: "none" }}>Read our story →</Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: "80px 24px 100px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.6rem, 3.6vw, 2.4rem)", color: "#14532d", fontWeight: 800, letterSpacing: -0.8, marginBottom: 16 }}>Come walk the rows with us</h2>
        <p style={{ fontSize: 16.5, color: "#555", maxWidth: 540, margin: "0 auto 32px", lineHeight: 1.75 }}>
          Tuesday–Friday 10am–5pm · Saturday 10am–2pm<br />2039 44th Ave, Longview, Washington
        </p>
        <Link href="/contact" style={{ background: "#14532d", color: "white", padding: "15px 38px", borderRadius: 999, textDecoration: "none", fontWeight: 700, fontSize: 16, boxShadow: "0 4px 14px rgba(20,83,45,.35)" }}>Plan your visit</Link>
      </section>
    </main>
  );
}
