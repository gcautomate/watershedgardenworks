import Image from "next/image";
import Link from "next/link";

const GREEN = "#2d5a3d";

export const metadata = { title: "The Nursery" };

export default function Nursery() {
  return (
    <main>
      <section style={{ position: "relative", height: 340, display: "flex", alignItems: "flex-end" }}>
        <Image src="/img/img09.jpg" alt="Nursery production rows" fill priority style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(20,40,28,0.15), rgba(20,40,28,0.7))" }} />
        <h1 style={{ position: "relative", color: "white", fontSize: "clamp(30px,5vw,46px)", margin: "0 auto 34px", maxWidth: 1100, padding: "0 22px", width: "100%" }}>The Nursery</h1>
      </section>

      <section style={{ maxWidth: 860, margin: "0 auto", padding: "56px 22px 30px" }}>
        <p style={{ fontSize: 19, lineHeight: 1.85 }}>
          Pacific Northwest natives are our specialty, but we offer a wide variety of other plants retail.
          We grow over two hundred plant species and are always adding more. We serve our local, bioregional
          area as well as projects throughout the Pacific Northwest.
        </p>
        <p style={{ fontSize: 17.5, lineHeight: 1.85 }}>
          We will grow on contract, and we maintain several acres of cutting blocks and hedges for live stakes —
          which we can offer at very competitive prices. We collect seeds all over the region and can custom-collect
          for projects with enough lead time. It&rsquo;s always a pleasure when we can be involved in something
          from seed to seed.
        </p>
        <p style={{ fontSize: 17.5, lineHeight: 1.85 }}>
          Our stock is always changing — even if you don&rsquo;t see a plant mentioned, there&rsquo;s still a
          possibility we have it. Inquire for wholesale and retail prices.
        </p>
        <div style={{ margin: "34px 0 10px" }}>
          <Link href="/availability" style={{ background: "#e8a33d", color: "#1c3a27", padding: "14px 30px", borderRadius: 6, textDecoration: "none", fontWeight: 700, fontSize: 16 }}>See the current availability list</Link>
        </div>
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "30px 22px 60px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
        {[
          ["/img/img12.jpg", "In the greenhouse", "Season-starting production under cover before plants move out to the rows."],
          ["/img/img00.jpg", "Native ferns", "Sword ferns, deer ferns, and the forest-understory palette of the Northwest."],
          ["/img/img04.jpg", "Native lupine", "Pollinator backbone species for meadows, roadsides, and home gardens."],
        ].map(([src, alt, cap]) => (
          <figure key={src} style={{ margin: 0, borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 18px rgba(0,0,0,0.08)", background: "white" }}>
            <div style={{ position: "relative", height: 230 }}>
              <Image src={src} alt={alt} fill style={{ objectFit: "cover" }} />
            </div>
            <figcaption style={{ padding: "14px 16px", fontSize: 15, lineHeight: 1.55 }}><b>{alt}.</b> {cap}</figcaption>
          </figure>
        ))}
      </section>

      <section style={{ background: "white", padding: "50px 22px 60px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, color: GREEN, marginBottom: 14 }}>What we grow</h2>
          <p style={{ fontSize: 16.5, lineHeight: 1.8 }}>
            Primarily native trees, shrubs, perennials, sedges, rushes, and ferns of the Pacific Northwest —
            from vine maple and red alder to camas and slough sedge — plus a gradually expanding offering of
            non-native, unusual ornamental, edible, and medicinal plants that play well with natives.
            Hey — we just love plants.
          </p>
          <h2 style={{ fontSize: 26, color: GREEN, margin: "34px 0 14px" }}>Affiliations</h2>
          <ul style={{ fontSize: 16.5, lineHeight: 1.9, paddingLeft: 22 }}>
            <li>Oregon Association of Nurseries</li>
            <li>Washington State Nursery and Landscape Association</li>
            <li>Specialty Nursery Association of Clark County</li>
            <li>The Seed Savers Exchange</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
