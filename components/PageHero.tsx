import Image from "next/image";

const GREEN = "#14532d";
const INK = "#1c2420";
const MUTED = "#5c6b60";

export default function PageHero({ eyebrow, title, lede, img, imgAlt }: { eyebrow: string; title: string; lede?: string; img: string; imgAlt: string }) {
  return (
    <section style={{ maxWidth: 1150, margin: "0 auto", padding: "clamp(124px,15vh,150px) 32px clamp(30px,4vw,54px)", display: "grid", gridTemplateColumns: "minmax(0,1.15fr) minmax(0,0.85fr)", gap: "clamp(24px,4vw,60px)", alignItems: "center" }} className="pagehero-split">
      <div>
        <p style={{ display: "flex", alignItems: "center", gap: 8, color: GREEN, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 14 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2" strokeLinecap="round"><path d="M12 22c6-3 8-8 8-14-6 0-13 3-13 12 0 1 0 1.5.5 2" /></svg>
          {eyebrow}
        </p>
        <h1 className="display" style={{ fontSize: "clamp(2.1rem, 4.4vw, 3.4rem)", lineHeight: 1.08, color: INK, margin: "0 0 18px" }}>{title}</h1>
        {lede && <p style={{ fontSize: "clamp(1rem,1.3vw,1.1rem)", lineHeight: 1.75, color: MUTED, margin: 0, maxWidth: 520 }}>{lede}</p>}
      </div>
      <div style={{ position: "relative", aspectRatio: "4/3.1", borderRadius: "140px 140px 16px 16px", overflow: "hidden", boxShadow: "0 16px 44px rgba(20,60,35,0.13)" }} className="pagehero-arch">
        <Image src={img} alt={imgAlt} fill priority style={{ objectFit: "cover" }} />
      </div>
    </section>
  );
}
