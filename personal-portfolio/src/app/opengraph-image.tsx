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
          backgroundColor: "#07080A",
          padding: "72px 84px",
          color: "#F4F1EA",
          borderTop: "8px solid #E2B86B",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#E2B86B",
          }}
        >
          <span>B.Tech CSBS · PDEU</span>
          <span>Vadodara, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 98,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              color: "#F4F1EA",
            }}
          >
            Bhumik Shah
          </div>
          <div
            style={{
              display: "flex",
              gap: 18,
              fontSize: 32,
              color: "#9BA3AF",
            }}
          >
            <span>Software Development</span>
            <span style={{ color: "#E2B86B" }}>·</span>
            <span>Automation</span>
            <span style={{ color: "#E2B86B" }}>·</span>
            <span>Financial Technology</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244,241,234,0.16)",
            paddingTop: 28,
            fontSize: 24,
            color: "#F4F1EA",
          }}
        >
          <span>bhumikshah.vercel.app</span>
          <span style={{ color: "#E2B86B" }}>github.com/Bhumik1906</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
