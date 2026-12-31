import Image from "next/image";
import Link from "next/link";

const GREEN = "#14532d";
const INK = "#1c2420";
const MUTED = "#5c6b60";
const SAGE = "#eef2ea";
const DISPLAY = "var(--font-display), Georgia, serif";

function LeafEyebrow({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: center ? "center" : "flex-start", color: GREEN, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 14 }}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2" strokeLinecap="round"><path d="M12 22c6-3 8-8 8-14-6 0-13 3-13 12 0 1 0 1.5.5 2" /><path d="M12 22c0-6 2-10 6-13" opacity="0.5" /></svg>
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main style={{ paddingTop: 76 }}>
      {/* SPLIT HERO — plantiva style: editorial left, warm photo right */}
      <section style={{ maxWidth: 1080, margin: "0 auto", padding: "48px 24px", height: "calc(100vh / 1.1 - 76px)", minHeight: 560, alignItems: "center", display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "clamp(28px,4vw,64px)", justifyContent: "center" }} className="hero-split">
        <div>
          <LeafEyebrow>Pacific Northwest native nursery · since 1962</LeafEyebrow>
          <h1 className="display" style={{ fontSize: "clamp(2rem, min(4.6vw, 6vh), 3.6rem)", lineHeight: 1.06, color: INK, margin: "0 0 16px" }}>
            Native plants, grown from seed to seed in Longview
          </h1>
          <p style={{ fontSize: "clamp(1rem, 1.4vw, 1.12rem)", lineHeight: 1.7, color: MUTED, margin: "0 0 22px", maxWidth: 480 }}>
            A retail and wholesale nursery growing over two hundred species — with custom seed collection, revegetation services, and an organic farm on family land.
          </p>
          <div style={{ display: "flex", gap: 26, flexWrap: "wrap", marginBottom: 26 }}>
            {[
              ["200+", "species in production"],
              ["WSDOT", "among our clients"],
            ].map(([n, l]) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="1.8" strokeLinecap="round"><path d="M12 22c6-3 8-8 8-14-6 0-13 3-13 12 0 1 0 1.5.5 2" /></svg>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: INK }}>{n}</p>
                  <p style={{ margin: 0, fontSize: 13, color: MUTED }}>{l}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/availability" style={{ background: GREEN, color: "#fff", padding: "14px 30px", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 15 }}>Browse the availability list</Link>
            <Link href="/nursery" style={{ border: "1.5px solid #c9d4c7", color: INK, padding: "12.5px 28px", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 15, background: "white" }}>About the nursery</Link>
          </div>
        </div>
        <div style={{ position: "relative", aspectRatio: "4/4.2", maxHeight: "calc(100vh / 1.1 - 172px)", borderRadius: "200px 200px 18px 18px", overflow: "hidden", boxShadow: "0 20px 60px rgba(20,60,35,0.16)" }} className="hero-arch">
          <Image src="/img/img09.jpg" alt="Nursery rows at Watershed Garden Works" fill priority style={{ objectFit: "cover" }} />
        </div>
      </section>

      {/* CIRCULAR CATEGORY ROW */}
      <section style={{ maxWidth: 1150, margin: "0 auto", padding: "clamp(40px,6vw,76px) 32px", textAlign: "center" }}>
        <LeafEyebrow center>What we grow</LeafEyebrow>
        <h2 className="display" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)", color: INK, margin: "0 0 48px" }}>Plants for every landscape</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "clamp(14px,3vw,36px)", flexWrap: "wrap" }}>
          {[
            ["/img/img00.jpg", "Native ferns", "#e5efe0"],
            ["/img/img04.jpg", "Wildflowers", "#f3ece2"],
            ["/img/currants-ripe.jpg", "Berries & fruit", "#efe4e4"],
            ["/img/heirloom-tomatoes.jpg", "Farm produce", "#e2eee8"],
            ["/img/zinnias.jpg", "Cut flowers", "#f0e9f0"],
          ].map(([src, label, bg]) => (
            <div key={label as string} style={{ textAlign: "center" }}>
              <div style={{ width: "clamp(100px,12vw,150px)", height: "clamp(100px,12vw,150px)", borderRadius: "50%", background: bg as string, padding: 10, margin: "0 auto 12px" }}>
                <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden" }}>
                  <Image src={src as string} alt={label as string} fill style={{ objectFit: "cover" }} />
                </div>
              </div>
              <p style={{ fontSize: 15, fontWeight: 600, color: INK, margin: 0 }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EDITORIAL FEATURE — split rows, light */}
      {[
        {
          img: "/img/img12.jpg", eyebrow: "The nursery", title: "Two hundred species, cutting blocks, and contract growing",
          body: "Pacific Northwest natives first — trees, shrubs, perennials, sedges, and ferns — plus ornamentals, edibles, and medicinals that play well with natives. We maintain acres of cutting blocks for live stakes at competitive prices, and we grow on contract for projects across the region.",
          link: "/nursery", linkText: "Walk the nursery", rev: false,
        },
        {
          img: "/img/harvest-trays.jpg", eyebrow: "The farm", title: "Organic produce, CSA shares, and the Friend of the Farmer card",
          body: "Heirloom tomatoes, peppers, melons, berries, orchard fruit, eggs — season by season, soil first. CSA members receive weekly produce plus honey, jams, and jellies; the Friend of the Farmer card is a prepaid account for those who want flexibility.",
          link: "/farm", linkText: "See the farm", rev: true,
        },
      ].map(s => (
        <section key={s.eyebrow} style={{ background: SAGE, padding: "clamp(40px,6vw,80px) 32px", margin: "0 0 0" }}>
          <div style={{ maxWidth: 1150, margin: "0 auto", display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "clamp(28px,4vw,64px)", alignItems: "center", direction: "ltr" }} className="feat-split">
            <div style={{ position: "relative", aspectRatio: "4/3.4", borderRadius: 18, overflow: "hidden", order: s.rev ? 2 : 1 }} className="feat-img">
              <Image src={s.img} alt={s.eyebrow} fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ order: s.rev ? 1 : 2 }}>
              <LeafEyebrow>{s.eyebrow}</LeafEyebrow>
              <h2 className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.5rem)", color: INK, margin: "0 0 18px", lineHeight: 1.15 }}>{s.title}</h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: MUTED, margin: "0 0 24px" }}>{s.body}</p>
              <Link href={s.link} style={{ color: GREEN, fontWeight: 700, fontSize: 15, textDecoration: "none", borderBottom: `2px solid ${GREEN}`, paddingBottom: 3 }}>{s.linkText} →</Link>
            </div>
          </div>
        </section>
      ))}

      {/* SERVICES — three elegant cards */}
      <section style={{ maxWidth: 1150, margin: "0 auto", padding: "clamp(44px,6vw,84px) 32px", textAlign: "center" }}>
        <LeafEyebrow center>Beyond the nursery rows</LeafEyebrow>
        <h2 className="display" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)", color: INK, margin: "0 0 46px" }}>From seed collection to full revegetation</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 22, textAlign: "left" }}>
          {[
            ["Custom seed collection", "We collect across the region and can custom-collect with enough lead time — provenance matters, and seed gathered near your site establishes better."],
            ["Revegetation services", "Species selection, plant material, and installation support for disturbed sites — with live stakes from our own cutting blocks at competitive prices."],
            ["Consultation & contract growing", "Decades of experience in salmon habitat restoration, water quality, and organic growing — plus contract growing for projects of any size."],
          ].map(([t, b]) => (
            <div key={t} style={{ background: "white", borderRadius: 16, padding: "30px 28px", boxShadow: "0 2px 14px rgba(20,60,35,0.07)", border: "1px solid rgba(20,83,45,0.06)" }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="1.8" strokeLinecap="round" style={{ marginBottom: 16 }}><path d="M12 22c6-3 8-8 8-14-6 0-13 3-13 12 0 1 0 1.5.5 2" /></svg>
              <h3 style={{ fontSize: 19, color: INK, margin: "0 0 10px", fontWeight: 700 }}>{t}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: MUTED, margin: 0 }}>{b}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 34 }}>
          <Link href="/services" style={{ background: GREEN, color: "#fff", padding: "14px 30px", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 15 }}>Talk about your project</Link>
        </div>
      </section>

      {/* TRUST BAND */}
      <section style={{ background: "white", padding: "clamp(40px,5vw,64px) 32px", borderTop: "1px solid rgba(20,83,45,0.07)" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
          <LeafEyebrow center>Trusted across the region</LeafEyebrow>
          <p className="display" style={{ fontSize: "clamp(1.15rem, 2.4vw, 1.5rem)", lineHeight: 2, color: INK, margin: 0 }}>
            City of Portland · City of Seattle · City of Vancouver · King County · WSDOT ·
            Cowlitz County Public Works · The Cowlitz Indian Tribe · Lower Columbia College
          </p>
          <p style={{ fontSize: 13.5, marginTop: 20, color: "#8a968c" }}>
            Oregon Association of Nurseries · Washington State Nursery and Landscape Association · The Seed Savers Exchange
          </p>
        </div>
      </section>

      {/* STORY TEASER — arch image + quote, editorial */}
      <section style={{ maxWidth: 1150, margin: "0 auto", padding: "clamp(50px,7vw,100px) 32px", display: "grid", gridTemplateColumns: "minmax(0,0.9fr) minmax(0,1.1fr)", gap: "clamp(28px,4vw,64px)", alignItems: "center" }} className="feat-split">
        <div style={{ position: "relative", aspectRatio: "4/4.4", borderRadius: "160px 160px 18px 18px", overflow: "hidden" }} className="feat-img">
          <Image src="/img/scott-dixie.jpg" alt="Scott and Dixie Edwards" fill style={{ objectFit: "cover", objectPosition: "62% center" }} />
        </div>
        <div>
          <LeafEyebrow>Our story</LeafEyebrow>
          <p className="display" style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)", fontStyle: "italic", lineHeight: 1.5, color: INK, margin: "0 0 22px" }}>
            &ldquo;It&rsquo;s always a pleasure when we can be involved in something from seed to seed.&rdquo;
          </p>
          <p style={{ fontSize: 15.5, lineHeight: 1.75, color: MUTED, margin: "0 0 24px" }}>
            Two lifetimes in soil, water, and plants — on the same ground Scott&rsquo;s parents bought in 1962, tucked up against Mt. Solo.
          </p>
          <Link href="/our-story" style={{ color: GREEN, fontWeight: 700, fontSize: 15, textDecoration: "none", borderBottom: `2px solid ${GREEN}`, paddingBottom: 3 }}>Read our story →</Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ background: GREEN, padding: "clamp(50px,7vw,90px) 32px", textAlign: "center" }}>
        <h2 className="display" style={{ fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)", color: "white", margin: "0 0 16px" }}>Come walk the rows with us</h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", maxWidth: 520, margin: "0 auto 32px", lineHeight: 1.75 }}>
          Tuesday–Friday 10am–5pm · Saturday 10am–2pm<br />2039 44th Ave, Longview, Washington
        </p>
        <Link href="/contact" style={{ background: "#e8a33d", color: "#1a1a1a", padding: "15px 36px", borderRadius: 8, textDecoration: "none", fontWeight: 700, fontSize: 15.5, display: "inline-block" }}>Plan your visit</Link>
      </section>
    </main>
  );
}
