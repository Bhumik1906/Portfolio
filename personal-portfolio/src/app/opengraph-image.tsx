import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F5F0",
          padding: "72px 84px",
          color: "#111318",
          borderTop: "10px solid #0F5C4D",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#0F5C4D",
          }}
        >
          <span>B.Tech CSBS · PDEU</span>
          <span>Vadodara, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              color: "#111318",
            }}
          >
            Bhumik Shah
          </div>
          <div
            style={{
              display: "flex",
              gap: 18,
              fontSize: 32,
              color: "#4B5262",
            }}
          >
            <span>Software Development</span>
            <span style={{ color: "#0F5C4D" }}>·</span>
            <span>Automation</span>
            <span style={{ color: "#0F5C4D" }}>·</span>
            <span>Financial Technology</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(17,19,24,0.16)",
            paddingTop: 28,
            fontSize: 24,
            color: "#111318",
          }}
        >
          <span>bhumikshah.vercel.app</span>
          <span style={{ color: "#0F5C4D" }}>github.com/Bhumik1906</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
