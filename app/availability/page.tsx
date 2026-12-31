"use client";
import { useState, useMemo } from "react";
import catalog from "../catalog.json";

type Row = { botanical: string; common: string; size: string; qty: string; price: number };

export default function Availability() {
  const [q, setQ] = useState("");
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const data = catalog as Row[];
    if (!needle) return data;
    return data.filter(r =>
      r.botanical.toLowerCase().includes(needle) || r.common.toLowerCase().includes(needle)
    );
  }, [q]);

  return (
    <main style={{ maxWidth: 1000, margin: "0 auto", padding: "118px 22px 70px" }}>
      <p style={{ color: "#14532d", fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 12 }}>— Winter 2025 · updated seasonally</p>
      <h1 className="display" style={{ fontSize: "clamp(1.9rem,4.2vw,3rem)", color: "#1c2420", marginBottom: 8 }}>Wholesale Availability</h1>
      <p style={{ fontSize: 16.5, marginBottom: 6 }}>Winter 2025 list — botanical name, common name, size, quantity, and price for plants in production.</p>
      <p style={{ fontSize: 15, color: "#5c6f63", marginBottom: 24 }}>
        Stock changes constantly — call <a href="tel:+13604236456" style={{ color: "#14532d" }}>360-423-6456</a> or email{" "}
        <a href="mailto:dixie@watershedgardenworks.com" style={{ color: "#14532d" }}>dixie@watershedgardenworks.com</a> to confirm current quantities and retail pricing.
      </p>
      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="Search by botanical or common name — try 'vine maple' or 'camas'…"
        style={{ width: "100%", boxSizing: "border-box", padding: "13px 16px", fontSize: 16, border: "1px solid #c3cfc5", borderRadius: 8, marginBottom: 18, fontFamily: "inherit" }}
      />
      <p style={{ fontSize: 14, color: "#7b8c80", marginBottom: 10 }}>{rows.length} listing{rows.length === 1 ? "" : "s"}</p>
      <div style={{ overflowX: "auto", background: "white", borderRadius: 10, boxShadow: "0 4px 18px rgba(0,0,0,0.07)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15.5, minWidth: 620 }}>
          <thead>
            <tr style={{ background: "#0b3d21", color: "white", textAlign: "left" }}>
              <th style={{ padding: "12px 16px" }}>Botanical name</th>
              <th style={{ padding: "12px 16px" }}>Common name</th>
              <th style={{ padding: "12px 16px" }}>Size</th>
              <th style={{ padding: "12px 16px" }}>Quantity</th>
              <th style={{ padding: "12px 16px" }}>Price</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} style={{ background: i % 2 ? "#f7f5ef" : "white" }}>
                <td style={{ padding: "10px 16px", fontStyle: "italic" }}>{r.botanical}</td>
                <td style={{ padding: "10px 16px" }}>{r.common}</td>
                <td style={{ padding: "10px 16px" }}>{r.size}</td>
                <td style={{ padding: "10px 16px" }}>{r.qty}</td>
                <td style={{ padding: "10px 16px" }}>${r.price.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
