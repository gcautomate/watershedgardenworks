const GREEN = "#14532d";

export const metadata = { title: "Resources" };

const GROUPS: [string, string[]][] = [
  ["Seed & plant sources we respect", [
    "The Seed Savers Exchange", "Uprising Seeds — Bellingham, WA", "Adaptive Seeds — Sweet Home, OR",
    "J.L. Hudson, Seedsman", "Wild Garden Seeds", "Johnny's Selected Seeds", "Kitazawa Seed Co.",
    "Inside Passage Seeds",
  ]],
  ["Learning", [
    "King County Native Plant Guide", "Slow Food USA — Ark of Taste",
  ]],
  ["Community", [
    "Lower Columbia School Gardens", "The Master Gardeners of Cowlitz County", "North Coast Food Web",
    "Hop-N-Grape", "Roland Wines", "The Broadway Gallery",
  ]],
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

export default function Resources() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "124px 22px 80px" }}>
      <p style={{ color: GREEN, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 12 }}>— Sources, learning & community</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem,4.4vw,3.1rem)", color: "#1c2420", marginBottom: 30 }}>Resources</h1>
      {GROUPS.map(([title, items]) => (
        <section key={title} style={{ marginBottom: 36 }}>
          <h2 style={{ fontSize: 24, color: GREEN, marginBottom: 12 }}>{title}</h2>
          <ul style={{ fontSize: 16.5, lineHeight: 2, paddingLeft: 22 }}>
            {items.map(i => <li key={i}>{i}</li>)}
          </ul>
        </section>
      ))}
      <section>
        <h2 style={{ fontSize: 24, color: GREEN, marginBottom: 12 }}>Press</h2>
        <p style={{ fontSize: 15.5, color: "#5c6f63", marginBottom: 14 }}>Articles about us and projects we&rsquo;ve been involved in, going back to 2007.</p>
        <ul style={{ fontSize: 16, lineHeight: 1.9, paddingLeft: 22 }}>
          {PRESS.map(([title, date]) => (
            <li key={title} style={{ marginBottom: 6 }}>{title} <span style={{ color: "#7b8c80", fontSize: 14.5 }}>— {date}</span></li>
          ))}
        </ul>
      </section>
    </main>
  );
}
