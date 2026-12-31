import Image from "next/image";

const GREEN = "#2d5a3d";
const DEEP = "#1c3a27";
const CREAM = "#f7f5ef";

export default function Home() {
  return (
    <main style={{ fontFamily: "Georgia, 'Times New Roman', serif", color: DEEP, background: CREAM }}>
      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: "rgba(28,58,39,0.92)", backdropFilter: "blur(8px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <span style={{ color: "white", fontSize: 20, fontWeight: 700, letterSpacing: 0.5 }}>Watershed Garden Works</span>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            {[["Nursery", "#nursery"], ["Farm", "#farm"], ["Services", "#services"], ["Visit", "#visit"]].map(([label, href]) => (
              <a key={href} href={href} style={{ color: "#cfe3d4", textDecoration: "none", fontSize: 15 }}>{label}</a>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "88vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Image src="/img/img12.jpg" alt="Inside the nursery greenhouse at Watershed Garden Works" fill priority style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(20,40,28,0.55), rgba(20,40,28,0.72))" }} />
        <div style={{ position: "relative", textAlign: "center", color: "white", padding: "100px 22px 60px", maxWidth: 800 }}>
          <p style={{ fontStyle: "italic", fontSize: 17, opacity: 0.9, marginBottom: 18 }}>&ldquo;Wherever you stand, be the soul of that place.&rdquo; — Rumi</p>
          <h1 style={{ fontSize: "clamp(34px, 6vw, 58px)", lineHeight: 1.12, margin: "0 0 20px", fontWeight: 700 }}>Pacific Northwest native plants, grown with care in Longview, Washington</h1>
          <p style={{ fontSize: 19, opacity: 0.92, marginBottom: 34 }}>Retail &amp; wholesale nursery · custom seed collection · revegetation · organic farm</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#nursery" style={{ background: "#e8a33d", color: DEEP, padding: "14px 30px", borderRadius: 6, textDecoration: "none", fontWeight: 700, fontSize: 16 }}>Explore the nursery</a>
            <a href="#visit" style={{ border: "2px solid white", color: "white", padding: "12px 28px", borderRadius: 6, textDecoration: "none", fontSize: 16 }}>Plan your visit</a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={{ maxWidth: 820, margin: "0 auto", padding: "72px 22px", textAlign: "center" }}>
        <h2 style={{ fontSize: 30, color: GREEN, marginBottom: 18 }}>A nursery rooted in the bioregion</h2>
        <p style={{ fontSize: 18, lineHeight: 1.75 }}>
          Watershed Garden Works is a retail and wholesale nursery specializing in Pacific Northwest native plants.
          We grow over two hundred plant species — and are always adding more — serving our local bioregional community
          as well as restoration and landscaping projects throughout the Pacific Northwest. Alongside natives, we carry
          a wide variety of ornamentals and edibles, and operate an organic farm.
        </p>
      </section>

      {/* NURSERY */}
      <section id="nursery" style={{ background: "white", padding: "70px 22px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: 32, color: GREEN, marginBottom: 8 }}>The Nursery</h2>
          <p style={{ fontSize: 17, marginBottom: 34, maxWidth: 720, lineHeight: 1.7 }}>
            Pacific Northwest natives are our specialty, but we offer a wide variety of other plants for retail.
            We will grow on contract and make every effort to find the plants your project needs — our stock is
            always changing, so if you don&rsquo;t see it, ask.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
            {[
              ["/img/img09.jpg", "Nursery rows", "Hundreds of species in production, natives and ornamentals alike."],
              ["/img/img00.jpg", "Native ferns", "Sword ferns and the forest understory palette of the Northwest."],
              ["/img/img04.jpg", "Native lupine", "Pollinator favorites for meadows, roadsides, and home gardens."],
            ].map(([src, alt, cap]) => (
              <figure key={src} style={{ margin: 0, borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 18px rgba(0,0,0,0.08)" }}>
                <div style={{ position: "relative", height: 230 }}>
                  <Image src={src} alt={alt} fill style={{ objectFit: "cover" }} />
                </div>
                <figcaption style={{ padding: "14px 16px", fontSize: 15, lineHeight: 1.55, background: CREAM }}>{cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FARM */}
      <section id="farm" style={{ padding: "70px 22px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 36, alignItems: "center" }}>
          <div style={{ position: "relative", height: 340, borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 18px rgba(0,0,0,0.1)" }}>
            <Image src="/img/img03.jpg" alt="The farm tractor at Watershed Garden Works" fill style={{ objectFit: "cover" }} />
          </div>
          <div>
            <h2 style={{ fontSize: 32, color: GREEN, marginBottom: 12 }}>The Farm</h2>
            <p style={{ fontSize: 17, lineHeight: 1.75 }}>
              Our organic farm grows green beans, pickling cucumbers, heirloom tomatoes, artichokes, pie cherries,
              plums, apples, pears, asian pears, quince, figs, gooseberries, jostaberries, currants, hot and sweet
              peppers, okra, kale, lettuce, asian greens, onions, winter and summer squash, zucchini, basil, cabbage,
              garlic, and more — season by season, soil first.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ background: DEEP, color: "white", padding: "70px 22px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: 32, marginBottom: 30, color: "#e8a33d" }}>Services</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 22 }}>
            {[
              ["Custom seed collection", "Wildland seed collection services tailored to your restoration site's provenance and ecology."],
              ["Revegetation", "Revegetation services for disturbed sites — planning, plant material, and installation support across the Pacific Northwest."],
              ["Consultation", "Consultation on Northwest plantings: species selection, site preparation, and long-term care for landscapes that belong."],
              ["Contract growing", "We will grow on contract for projects large and small — tell us what you need and when you need it."],
            ].map(([title, body]) => (
              <div key={title} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: "24px 22px", border: "1px solid rgba(255,255,255,0.12)" }}>
                <h3 style={{ fontSize: 20, marginBottom: 10, color: "#cfe3d4" }}>{title}</h3>
                <p style={{ fontSize: 15.5, lineHeight: 1.65, opacity: 0.9 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" style={{ padding: "70px 22px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 32, color: GREEN, marginBottom: 22 }}>Visit Us</h2>
          <p style={{ fontSize: 18, lineHeight: 1.8 }}>
            2039 44th Ave, Longview, Washington 98632<br />
            <a href="tel:+13604236456" style={{ color: GREEN }}>360-423-6456</a> · <a href="mailto:dixie@watershedgardenworks.com" style={{ color: GREEN }}>dixie@watershedgardenworks.com</a>
          </p>
          <div style={{ display: "inline-block", marginTop: 22, background: "white", borderRadius: 10, padding: "22px 34px", boxShadow: "0 4px 18px rgba(0,0,0,0.08)", textAlign: "left" }}>
            <h3 style={{ fontSize: 19, color: GREEN, marginBottom: 8 }}>Hours</h3>
            <p style={{ fontSize: 17, lineHeight: 1.7 }}>Tuesday – Friday: 10am – 5pm<br />Saturday: 10am – 2pm<br />Sunday &amp; Monday: closed</p>
          </div>
          <p style={{ fontSize: 16, marginTop: 26, lineHeight: 1.7, maxWidth: 620, marginLeft: "auto", marginRight: "auto" }}>
            Questions about a plant, a project, or a quote on landscaping, ecology, or gardening work?
            Reach out — our stock is always changing, so even if you don&rsquo;t see it mentioned, there&rsquo;s a good chance we have it.
          </p>
          <a href="mailto:dixie@watershedgardenworks.com" style={{ display: "inline-block", marginTop: 18, background: GREEN, color: "white", padding: "14px 34px", borderRadius: 6, textDecoration: "none", fontWeight: 700, fontSize: 16 }}>Contact us</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: DEEP, color: "#9fb8a7", padding: "30px 22px", textAlign: "center", fontSize: 14 }}>
        <p>Watershed Garden Works · 2039 44th Ave, Longview, WA 98632 · 360-423-6456</p>
      </footer>
    </main>
  );
}
