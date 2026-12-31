import Image from "next/image";
import Link from "next/link";

const GREEN = "#2d5a3d";
const DEEP = "#1c3a27";

export const metadata = { title: "Services" };

export default function Services() {
  return (
    <main>
      <section style={{ position: "relative", height: 340, display: "flex", alignItems: "flex-end" }}>
        <Image src="/img/img11.jpg" alt="Loading plant material for a restoration project" fill priority style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(20,40,28,0.15), rgba(20,40,28,0.7))" }} />
        <h1 style={{ position: "relative", color: "white", fontSize: "clamp(30px,5vw,46px)", margin: "0 auto 34px", maxWidth: 1100, padding: "0 22px", width: "100%" }}>Services</h1>
      </section>

      <section style={{ maxWidth: 880, margin: "0 auto", padding: "56px 22px 30px" }}>
        <p style={{ fontSize: 19, lineHeight: 1.85 }}>
          Beyond the nursery rows, Watershed Garden Works supports restoration and landscaping projects
          throughout the Pacific Northwest — from a backyard habitat planting to a county-scale revegetation contract.
        </p>
      </section>

      <section style={{ maxWidth: 880, margin: "0 auto", padding: "0 22px 60px", display: "grid", gap: 22 }}>
        {[
          ["Custom seed collection", "We collect seeds all over the region, and can custom-collect for projects with enough lead time. Provenance matters in restoration — seed gathered near your site establishes better, and it's always a pleasure when we can be involved in something from seed to seed."],
          ["Revegetation services", "Revegetation for disturbed sites: species selection, plant material, and installation support. We maintain several acres of cutting blocks and hedges for live stakes — willow, redosier dogwood, and more — at very competitive prices for large orders."],
          ["Consultation on Northwest plantings", "Decades of combined experience in salmon habitat restoration, water quality, and organic growing. We consult on species selection, site preparation, and long-term care for plantings that belong where they're planted."],
          ["Contract growing", "Need quantities we don't carry? We will grow on contract for projects large and small — tell us the species, the size, and the timeline."],
        ].map(([title, body]) => (
          <div key={title} style={{ background: "white", borderRadius: 10, padding: "26px 26px", boxShadow: "0 4px 18px rgba(0,0,0,0.07)", borderLeft: `5px solid ${GREEN}` }}>
            <h2 style={{ fontSize: 23, color: GREEN, margin: "0 0 12px" }}>{title}</h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.8, margin: 0 }}>{body}</p>
          </div>
        ))}
      </section>

      <section style={{ background: DEEP, color: "white", padding: "54px 22px", textAlign: "center" }}>
        <h2 style={{ fontSize: 26, marginBottom: 14, color: "#e8a33d" }}>Talk to us about your project</h2>
        <p style={{ fontSize: 16.5, maxWidth: 620, margin: "0 auto 24px", lineHeight: 1.75, opacity: 0.92 }}>
          Every project starts with a conversation — the site, the soil, the timeline, the budget.
        </p>
        <Link href="/contact" style={{ background: "#e8a33d", color: DEEP, padding: "14px 32px", borderRadius: 6, textDecoration: "none", fontWeight: 700, fontSize: 16 }}>Get in touch</Link>
      </section>
    </main>
  );
}
