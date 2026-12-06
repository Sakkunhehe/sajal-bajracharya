import { ImageResponse } from "next/og";

export const alt =
  "Sajal Bajracharya — Junior SEO Executive in Kathmandu, Nepal";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#fffdf8",
          background: "#101010",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 76,
              height: 76,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#13339b",
              fontSize: 30,
              fontWeight: 900,
            }}
          >
            SB
          </div>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#c5c5c0",
            }}
          >
            SEO portfolio / Kathmandu, Nepal
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 900,
              letterSpacing: -4,
              lineHeight: 0.92,
              textTransform: "uppercase",
            }}
          >
            Sajal
          </div>
          <div
            style={{
              fontSize: 92,
              fontWeight: 900,
              letterSpacing: -4,
              lineHeight: 0.92,
              textTransform: "uppercase",
              color: "#13339b",
            }}
          >
            Bajracharya
          </div>
          <div
            style={{
              marginTop: 30,
              fontSize: 32,
              color: "#c5c5c0",
            }}
          >
            Junior SEO Executive / On-page SEO / Technical SEO
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,0.22)",
            fontSize: 22,
            color: "#8c8c87",
          }}
        >
          <span>www.sajalbajracharya.com.np</span>
          <span>SEO / Design / Data</span>
        </div>
      </div>
    ),
    size,
  );
}
