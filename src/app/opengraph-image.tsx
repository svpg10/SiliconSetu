import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "SiliconSetu: India's chip ecosystem, in one place";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#f8fafc", color: "#0f172a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 64, height: 64, borderRadius: 12, background: "#0f766e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>SS</div>
          SiliconSetu
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, marginTop: 40, lineHeight: 1.1 }}>India&apos;s chip ecosystem, in one place.</div>
        <div style={{ fontSize: 30, color: "#475569", marginTop: 30 }}>Map · Schemes · Eligibility checker · Student pathways</div>
        <div style={{ fontSize: 22, color: "#64748b", marginTop: 40 }}>Unofficial. Not affiliated with the Government of India.</div>
      </div>
    ),
    size,
  );
}
