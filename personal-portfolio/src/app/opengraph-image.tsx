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
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#080808",
          padding: "64px 76px",
          color: "#F6F5F0",
          borderTop: "10px solid #6F63E9",
          gap: "48px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            flex: 1,
          }}
        >
          <div
            style={{
              fontSize: 19,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#A49AFF",
            }}
          >
            Vadodara, India · PDEU ’28
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 112,
                fontWeight: 600,
                letterSpacing: "-0.055em",
                lineHeight: 0.86,
              }}
            >
              <span>BHUMIK</span>
              <span>SHAH</span>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                fontSize: 27,
                color: "#BEBDB6",
                marginTop: 12,
              }}
            >
              <span>I build software, automate repetitive work&nbsp;</span>
              <span style={{ color: "#A49AFF" }}>and edit videos.</span>
            </div>
          </div>

          <div style={{ fontSize: 20, color: "#9A9991" }}>
            bhumikshah.vercel.app · github.com/Bhumik1906
          </div>
        </div>

        {/* Minimal ivory Work Index preview card */}
        <div
          style={{
            width: 310,
            backgroundColor: "#F1EFE6",
            color: "#141417",
            padding: "28px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            borderTop: "8px solid #6F63E9",
            transform: "rotate(-2deg)",
          }}
        >
          <div
            style={{
              fontSize: 13,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#4337BA",
            }}
          >
            Personal Portfolio · Ed. 01
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.05,
            }}
          >
            <span>Bhumik’s</span>
            <span>Work Index</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              borderTop: "1px dashed rgba(20,20,23,0.28)",
              paddingTop: 16,
              fontSize: 19,
            }}
          >
            <span>01 — Projects</span>
            <span>02 — Playground</span>
            <span>03 — Editing desk</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
