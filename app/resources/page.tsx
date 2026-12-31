const GREEN = "#14532d";
const INK = "#1c2420";
const MUTED = "#5c6b60";

export const metadata = { title: "Resources", description: "Seed houses, learning references, community organizations, and press coverage Watershed Garden Works stands behind." };

const GROUPS: { title: string; note: string; items: { name: string; tag: string }[] }[] = [
  {
    title: "Seed & plant sources we respect",
    note: "The houses we trust for provenance, germination honesty, and unusual varieties.",
    items: [
      { name: "The Seed Savers Exchange", tag: "Heirloom preservation" },
      { name: "Uprising Seeds", tag: "Bellingham, WA" },
      { name: "Adaptive Seeds", tag: "Sweet Home, OR" },
      { name: "J.L. Hudson, Seedsman", tag: "Rare & unusual" },
      { name: "Wild Garden Seeds", tag: "Open-pollinated" },
      { name: "Johnny's Selected Seeds", tag: "Market growers" },
      { name: "Kitazawa Seed Co.", tag: "Asian varieties" },
      { name: "Inside Passage Seeds", tag: "PNW natives" },
    ],
  },
  {
    title: "Learning",
    note: "Where we send people who want to go deeper.",
    items: [
      { name: "King County Native Plant Guide", tag: "Regional reference" },
      { name: "Slow Food USA — Ark of Taste", tag: "Endangered foods" },
    ],
  },
  {
    title: "Community",
    note: "The neighbors and friends who make this place what it is.",
    items: [
      { name: "Lower Columbia School Gardens", tag: "Kids & soil" },
      { name: "Master Gardeners of Cowlitz County", tag: "Volunteers" },
      { name: "North Coast Food Web", tag: "Local food network" },
      { name: "Hop-N-Grape", tag: "Longview" },
      { name: "Roland Wines", tag: "Longview" },
      { name: "The Broadway Gallery", tag: "Arts" },
    ],
  },
];

const PRESS: [string, string][] = [
  ["In Season — KMUN Coast Community Radio interview with Dixie", "January 17, 2017"],
  ["Learn How to Turn Your Yard Into an Edible Landscape", "March 10, 2014"],
  ["Volunteers, Residents Band Together to Beautify the Highlands Trail", "October 27, 2013"],
  ["Green Faith: St. Stephen's Sows Seeds of Environmental Stewardship", "June 18, 2012"],
  ["Local Businesses Boost Homegrown Products by Carrying Each Other's Wares", "June 29, 2010"],
  ["Local Skunk Cabbage Flowers Star in 'Away From Her'", "February 21, 2008"],
  ["Longview Company, Ilwaco Bank Cultivate Eco-friendly Businesses", "April 5, 2007"],
];

function Leaf() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2" strokeLinecap="round"><path d="M12 22c6-3 8-8 8-14-6 0-13 3-13 12 0 1 0 1.5.5 2" /></svg>
  );
}

export default function Resources() {
  return (
    <main style={{ padding: "0 0 90px" }}>
      <section style={{ maxWidth: 980, margin: "0 auto", padding: "124px 28px 8px", textAlign: "center" }}>
        <p style={{ display: "inline-flex", alignItems: "center", gap: 8, color: GREEN, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 12 }}>
          <Leaf /> Sources, learning & community
        </p>
        <h1 className="display" style={{ fontSize: "clamp(2rem,4.4vw,3.1rem)", color: INK, margin: "0 0 16px" }}>Resources we stand behind</h1>
        <p style={{ fontSize: 16.5, lineHeight: 1.75, color: MUTED, maxWidth: 560, margin: "0 auto" }}>
          A short, honest list — the seed houses we actually order from, the references we actually open,
          and the neighbors we actually work with.
        </p>
      </section>

      {GROUPS.map((g, gi) => (
        <section key={g.title} style={{ maxWidth: 1080, margin: "0 auto", padding: "clamp(34px,5vw,56px) 28px 0" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap", marginBottom: 20 }}>
            <h2 style={{ fontSize: "clamp(1.4rem,2.6vw,1.9rem)", color: INK, margin: 0 }}>{g.title}</h2>
            <p style={{ fontSize: 14.5, color: MUTED, margin: 0, fontStyle: "italic" }}>{g.note}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 14 }}>
            {g.items.map(it => (
              <div key={it.name} style={{ background: gi % 2 ? "white" : "#eef2ea", border: "1px solid rgba(20,83,45,0.08)", borderRadius: 14, padding: "18px 18px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
                <Leaf />
                <p style={{ margin: 0, fontWeight: 700, fontSize: 15.5, color: INK, lineHeight: 1.4 }}>{it.name}</p>
                <p style={{ margin: 0, fontSize: 13, color: MUTED }}>{it.tag}</p>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section style={{ maxWidth: 1080, margin: "0 auto", padding: "clamp(44px,6vw,64px) 28px 0" }}>
        <h2 style={{ fontSize: "clamp(1.4rem,2.6vw,1.9rem)", color: INK, margin: "0 0 6px" }}>In the press</h2>
        <p style={{ fontSize: 15, color: MUTED, margin: "0 0 22px" }}>Articles about us and projects we&rsquo;ve been involved in, going back to 2007.</p>
        <div style={{ background: "white", borderRadius: 16, border: "1px solid rgba(20,83,45,0.08)", overflow: "hidden" }}>
          {PRESS.map(([title, date], i) => (
            <div key={title} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 18, padding: "15px 22px", borderTop: i === 0 ? "none" : "1px solid rgba(20,83,45,0.07)", flexWrap: "wrap" }}>
              <p style={{ margin: 0, fontSize: 15.5, color: INK, lineHeight: 1.5, flex: "1 1 300px" }}>{title}</p>
              <p style={{ margin: 0, fontSize: 13, color: "#8a968c", whiteSpace: "nowrap" }}>{date}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
