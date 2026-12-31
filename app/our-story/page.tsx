import Image from "next/image";

const GREEN = "#14532d";

export const metadata = { title: "Our Story", description: "Family land since 1962 — Scott and Dixie Edwards grow native plants and organic produce on the same Longview ground Scott’s parents bought six decades ago." };

export default function OurStory() {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "140px 22px 80px" }}>
      <p style={{ color: GREEN, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 12 }}>— Family land since 1962</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem,4.4vw,3.2rem)", color: "#1c2420", marginBottom: 6 }}>Our Story</h1>
      <p style={{ fontSize: 18, fontStyle: "italic", color: "#5c6f63", marginBottom: 34 }}>A long and winding path — return to the native.</p>

      <div style={{ position: "relative", height: 300, borderRadius: 10, overflow: "hidden", marginBottom: 34, boxShadow: "0 4px 18px rgba(0,0,0,0.1)" }}>
        <Image src="/img/scott-dixie.jpg" alt="Scott and Dixie" fill style={{ objectFit: "cover" }} />
      </div>

      <p style={{ fontSize: 17.5, lineHeight: 1.9 }}>
        My parents bought our nursery property in 1962 as a secondary place to farm, raise cattle, and provide
        rental income from a large house on the property built in 1932. The original six acres were once part of
        a larger piece that was a chicken farm. I have memories of rows of low, gable-roofed houses running east
        to west throughout the front part of the property.
      </p>
      <p style={{ fontSize: 17.5, lineHeight: 1.9 }}>
        Being the youngest of four children, I always tagged along — or was forced to tag along — with my dad as
        he repaired fences, captured errant cattle, butchered, and moved livestock as he bought and sold animals.
        From the time I was nine years old, this little farm was my second home, and I always liked the feel of
        the place — tucked up against Mt. Solo, a rural Eden on the outskirts of town. I fantasized about making
        a living with nature, off the bounty of the land, and was always drawn to jobs that involved plants and the soil.
      </p>
      <p style={{ fontSize: 17.5, lineHeight: 1.9 }}>
        Years later, after studying in the organic farming program at The Evergreen State College in the seventies,
        I attempted to make a living as a one-man edible landscaping and market gardening enterprise, but often felt
        like I was speaking a different language than other people. Gradually I made peace with the fact that this
        might not work out — and that maybe, in my early thirties, I would have to get a regular job.
      </p>
      <p style={{ fontSize: 17.5, lineHeight: 1.9 }}>
        I was fortunate enough to get a position in Kitsap County, Washington, working on salmon habitat restoration
        and non-point pollution control, and I dove into the work. As it happened, Dixie also applied for that job.
        Instead, she got one in water quality and comprehensive planning, also for Kitsap County. After doing that
        for a while, she perceived a need for water quality education, and set about devising and securing funding
        for a new program — Water Watchers — based on the model of the Master Gardeners, with classes and volunteer
        work. She spent the next few years administering it full time through Kitsap Public Utilities.
      </p>
      <p style={{ fontSize: 17.5, lineHeight: 1.9 }}>
        By then we had been introduced — or actually reintroduced. We had lived just down the road from one another
        as little kids, before Dixie&rsquo;s family bought a farm near Stella, Washington. The rest is the nursery
        you see today: two lifetimes in soil, water, and plants, returned to the same piece of ground my parents
        bought in 1962.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18, margin: "34px 0" }}>
        <figure style={{ margin: 0, borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 18px rgba(0,0,0,0.1)" }}>
          <div style={{ position: "relative", height: 260 }}>
            <Image src="/img/history-tractor.jpg" alt="Willard Edwards with banana squash, 1958" fill style={{ objectFit: "cover" }} />
          </div>
          <figcaption style={{ padding: "12px 14px", fontSize: 14, background: "white" }}>Scott&rsquo;s father, Willard Edwards, with banana squash in 1958.</figcaption>
        </figure>
        <figure style={{ margin: 0, borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 18px rgba(0,0,0,0.1)" }}>
          <div style={{ position: "relative", height: 260 }}>
            <Image src="/img/history-family.jpg" alt="Dixie's mother Julienne haying with family in Winlock" fill style={{ objectFit: "cover" }} />
          </div>
          <figcaption style={{ padding: "12px 14px", fontSize: 14, background: "white" }}>Dixie&rsquo;s mother, Julienne, haying with family in Winlock, Washington.</figcaption>
        </figure>
      </div>
      <p style={{ fontSize: 17.5, lineHeight: 1.9, fontStyle: "italic" }}>
        — Scott &amp; Dixie Edwards
      </p>
    </main>
  );
}
