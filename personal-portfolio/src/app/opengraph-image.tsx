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
          backgroundColor: "#06070A",
          padding: "72px 84px",
          color: "#F4F4F6",
          borderTop: "8px solid #5EA3FF",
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
            color: "#5EA3FF",
          }}
        >
          <span>BS // Portfolio 3.0</span>
          <span>B.Tech CSBS · PDEU ’28</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            Bhumik Shah
          </div>
          <div
            style={{
              display: "flex",
              gap: 16,
              fontSize: 30,
              color: "#A0AAB8",
            }}
          >
            <span>Engineering</span>
            <span style={{ color: "#5EA3FF" }}>·</span>
            <span>Finance</span>
            <span style={{ color: "#5EA3FF" }}>·</span>
            <span>Business</span>
            <span style={{ color: "#5EA3FF" }}>·</span>
            <span>Automation</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244,244,246,0.16)",
            paddingTop: 26,
            fontSize: 24,
            color: "#F4F4F6",
          }}
        >
          <span>bhumikshah.vercel.app</span>
          <span style={{ color: "#5EA3FF" }}>github.com/Bhumik1906</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
