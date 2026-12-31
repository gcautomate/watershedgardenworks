import Image from "next/image";
import Link from "next/link";

const GREEN = "#2d5a3d";
const DEEP = "#1c3a27";
const AMBER = "#e8a33d";
const CREAM = "#f7f5ef";

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section style={{ position: "relative", minHeight: "86vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Image src="/img/img12.jpg" alt="Inside the nursery greenhouse at Watershed Garden Works" fill priority style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(20,40,28,0.5), rgba(20,40,28,0.72))" }} />
        <div style={{ position: "relative", textAlign: "center", color: "white", padding: "90px 22px 60px", maxWidth: 820 }}>
          <p style={{ fontStyle: "italic", fontSize: 17, opacity: 0.9, marginBottom: 18 }}>&ldquo;Wherever you stand, be the soul of that place.&rdquo; — Rumi</p>
          <h1 style={{ fontSize: "clamp(32px, 5.6vw, 56px)", lineHeight: 1.12, margin: "0 0 20px", fontWeight: 700 }}>Pacific Northwest native plants, grown with care in Longview, Washington</h1>
          <p style={{ fontSize: 19, opacity: 0.92, marginBottom: 32 }}>Retail &amp; wholesale nursery · custom seed collection · revegetation · organic farm</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/availability" style={{ background: AMBER, color: DEEP, padding: "14px 30px", borderRadius: 6, textDecoration: "none", fontWeight: 700, fontSize: 16 }}>Browse the availability list</Link>
            <Link href="/nursery" style={{ border: "2px solid white", color: "white", padding: "12px 28px", borderRadius: 6, textDecoration: "none", fontSize: 16 }}>About the nursery</Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={{ maxWidth: 830, margin: "0 auto", padding: "72px 22px 50px", textAlign: "center" }}>
        <h2 style={{ fontSize: 30, color: GREEN, marginBottom: 18 }}>A nursery rooted in the bioregion</h2>
        <p style={{ fontSize: 18, lineHeight: 1.8 }}>
          Watershed Garden Works is a retail and wholesale nursery specializing in Pacific Northwest native plants.
          We grow over two hundred species — and are always adding more — serving our local community as well as
          restoration and landscaping projects throughout the Pacific Northwest. Alongside natives we carry a wide
          variety of ornamentals and edibles, and operate an organic farm on ground our family has worked since 1962.
        </p>
      </section>

      {/* FEATURE CARDS */}
      <section style={{ maxWidth: 1150, margin: "0 auto", padding: "10px 22px 70px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 22 }}>
        {[
          ["/nursery", "/img/img09.jpg", "The Nursery", "Two hundred-plus species in production — natives, ornamentals, edibles — with contract growing and live-stake cutting blocks."],
          ["/availability", "/img/img04.jpg", "Wholesale Availability", "The current list: botanical name, size, quantity, and price for every plant in production this season."],
          ["/farm", "/img/img03.jpg", "The Farm", "Organic produce, eggs, and plant starts — plus our CSA and the Friend of the Farmer card."],
          ["/services", "/img/img11.jpg", "Revegetation & Consulting", "Custom seed collection, revegetation services, and consultation on Northwest plantings, from seed to seed."],
        ].map(([href, src, title, body]) => (
          <Link key={href} href={href} style={{ textDecoration: "none", color: "inherit" }}>
            <div style={{ background: "white", borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.08)", height: "100%" }}>
              <div style={{ position: "relative", height: 210 }}>
                <Image src={src as string} alt={title as string} fill style={{ objectFit: "cover" }} />
              </div>
              <div style={{ padding: "20px 22px 24px" }}>
                <h3 style={{ fontSize: 21, color: GREEN, margin: "0 0 10px" }}>{title}</h3>
                <p style={{ fontSize: 15.5, lineHeight: 1.65, margin: 0 }}>{body}</p>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* CLIENTS / TRUST */}
      <section style={{ background: "white", padding: "60px 22px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 26, color: GREEN, marginBottom: 10 }}>Trusted across the region</h2>
          <p style={{ fontSize: 16, marginBottom: 26 }}>Past clients and partners include:</p>
          <p style={{ fontSize: 16.5, lineHeight: 2.05, color: "#40584a" }}>
            The City of Portland · The City of Seattle · The City of Vancouver · King County · Clark County Public Works ·
            Cowlitz County Public Works · The Cowlitz Indian Tribe · Washington State Department of Transportation ·
            The Willapa Audubon Society · Lower Columbia College · Lower Columbia School Gardens
          </p>
          <p style={{ fontSize: 14.5, marginTop: 22, color: "#6b7f72" }}>
            Members of the Oregon Association of Nurseries, the Washington State Nursery and Landscape Association,
            the Specialty Nursery Association of Clark County, and The Seed Savers Exchange.
          </p>
        </div>
      </section>

      {/* QUOTE / STORY TEASER */}
      <section style={{ padding: "70px 22px", textAlign: "center" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p style={{ fontSize: 21, fontStyle: "italic", lineHeight: 1.75, color: DEEP }}>
            &ldquo;It&rsquo;s always a pleasure when we can be involved in something from seed to seed.&rdquo;
          </p>
          <Link href="/our-story" style={{ color: GREEN, fontSize: 16 }}>Read our story — a long and winding path, return to the native →</Link>
        </div>
      </section>
    </main>
  );
}
