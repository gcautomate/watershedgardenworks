import Image from "next/image";

const GREEN = "#2d5a3d";

export const metadata = { title: "The Farm" };

const PRODUCE = "Green beans, pickling cucumbers, heirloom tomatoes, artichokes, pie cherries, plums, apples, pears, asian pears, quince, figs, gooseberries, jostaberries, currants, cherries, hot and sweet peppers, okra, kale, lettuce, asian greens, onions, winter and summer squash, zucchini, basil, cabbage, garlic, shallots, leeks, scallions, wine and table grapes, hops, spinach, eggplant, swiss chard, kiwi, pumpkins, watermelons, cantaloupes, bay leaves, dill, potatoes, akebia, eggs and more";

export default function Farm() {
  return (
    <main>
      <section style={{ position: "relative", height: 340, display: "flex", alignItems: "flex-end" }}>
        <Image src="/img/img13.jpg" alt="The farm ground at Watershed Garden Works" fill priority style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(20,40,28,0.15), rgba(20,40,28,0.7))" }} />
        <h1 style={{ position: "relative", color: "white", fontSize: "clamp(30px,5vw,46px)", margin: "0 auto 34px", maxWidth: 1100, padding: "0 22px", width: "100%" }}>The Farm</h1>
      </section>

      <section style={{ maxWidth: 860, margin: "0 auto", padding: "56px 22px 40px" }}>
        <p style={{ fontSize: 19, lineHeight: 1.85 }}>
          Our organic farm grows a wide and shifting variety of produce — season by season, soil first.
        </p>
        <p style={{ fontSize: 17, lineHeight: 1.9, color: "#40584a" }}>{PRODUCE}. Check with us for availability — we also offer herb and vegetable starts.</p>
      </section>

      <section style={{ background: "white", padding: "50px 22px 60px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <h2 style={{ fontSize: 27, color: GREEN, marginBottom: 16 }}>Where to find our goods</h2>
          <h3 style={{ fontSize: 21, color: GREEN, marginBottom: 10 }}>CSA — Community Supported Agriculture</h3>
          <p style={{ fontSize: 16.5, lineHeight: 1.85 }}>
            An arrangement between our farm and you as one of its patrons: you become a member, purchasing a share
            at the beginning of the season and receiving weekly produce plus value-added products such as honey,
            jams, and jellies.
          </p>
          <h3 style={{ fontSize: 21, color: GREEN, margin: "28px 0 10px" }}>The Friend of the Farmer card</h3>
          <p style={{ fontSize: 16.5, lineHeight: 1.85 }}>
            A prepaid account with which you can buy produce and products in the amount you want, when you want it.
            A perfect option for those who travel a lot during the summer, or who can a large amount of one item
            but still want to support local agriculture.
          </p>
          <p style={{ fontSize: 16.5, lineHeight: 1.85, marginTop: 22 }}>
            Ask about the CSA and Friend of the Farmer application next time you visit, or email{" "}
            <a href="mailto:dixie@watershedgardenworks.com" style={{ color: GREEN }}>dixie@watershedgardenworks.com</a>.
          </p>
        </div>
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "50px 22px 70px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
        {[
          ["/img/heirloom-tomatoes.jpg", "Heirloom tomatoes", "Heirloom tomatoes in every color — a farm signature."],
          ["/img/harvest-trays.jpg", "Harvest trays", "Tomatillos, tomatoes, and peppers sorted at harvest."],
          ["/img/pickles.jpg", "Putting up the harvest", "Value-added goods — pickles, jams, and jellies — part of CSA shares."],
          ["/img/img03.jpg", "The red tractor", "Farm workhorse in the equipment shed."],
          ["/img/yellow-watermelon.jpg", "Yellow watermelon", "Watermelons and cantaloupes in the warm rows."],
          ["/img/zinnias.jpg", "Zinnias", "Cut flowers alongside the produce rows."],
        ].map(([src, alt, cap]) => (
          <figure key={src} style={{ margin: 0, borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 18px rgba(0,0,0,0.08)", background: "white" }}>
            <div style={{ position: "relative", height: 230 }}>
              <Image src={src} alt={alt} fill style={{ objectFit: "cover" }} />
            </div>
            <figcaption style={{ padding: "14px 16px", fontSize: 15, lineHeight: 1.55 }}><b>{alt}.</b> {cap}</figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
}
