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
          backgroundColor: "#080808",
          padding: "72px 84px",
          color: "#F6F5F0",
          borderTop: "10px solid #6F63E9",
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
            color: "#A49AFF",
          }}
        >
          <span>Bhumik’s Work Index · Ed. 01</span>
          <span>Vadodara, India · PDEU ’28</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 102,
              fontWeight: 400,
              letterSpacing: "-0.045em",
              lineHeight: 0.94,
            }}
          >
            BHUMIK SHAH
          </div>
          <div style={{ fontSize: 32, color: "#B8B7B0" }}>
            I build software, automate repetitive work and edit videos.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(246,245,240,0.16)",
            paddingTop: 26,
            fontSize: 24,
            color: "#F6F5F0",
          }}
        >
          <span>bhumikshah.vercel.app</span>
          <span style={{ color: "#A49AFF" }}>github.com/Bhumik1906</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
