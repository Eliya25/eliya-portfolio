import { ImageResponse } from "next/og";

export const alt =
  "Eliya Cohen, backend engineer: I build backend systems that stay correct under pressure";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The same steps and colours as the request trace on the home page.
const spans = [
  { start: 0, length: 100, colour: "#57c690", height: 6 },
  { start: 3, length: 9, colour: "#8eabff", height: 14 },
  { start: 12, length: 9, colour: "#8eabff", height: 14 },
  { start: 21, length: 10, colour: "#bf9aff", height: 14 },
  { start: 31, length: 44, colour: "#e3a948", height: 14 },
  { start: 75, length: 11, colour: "#57c690", height: 14 },
  { start: 86, length: 14, colour: "#8eabff", height: 14 },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background: "#0f1317",
        color: "#e8edf1",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", color: "#9ba7b3", fontSize: 30 }}>
          Eliya Cohen, backend engineer and development team lead
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -1,
          }}
        >
          I build backend systems that stay correct under pressure.
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {spans.map((span, index) => (
          <div
            key={index}
            style={{ display: "flex", position: "relative", height: 16 }}
          >
            <div
              style={{
                position: "absolute",
                left: `${span.start}%`,
                width: `${span.length}%`,
                top: (16 - span.height) / 2,
                height: span.height,
                borderRadius: 3,
                background: span.colour,
              }}
            />
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
