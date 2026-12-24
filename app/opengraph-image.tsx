import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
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
          background: "#101113",
          color: "#F2F0E9",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: "#A8ABB1" }}>
          PARTSIGNALS
        </div>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.05, maxWidth: 900 }}>
          Find the right part. Even when you don&apos;t know its name.
        </div>
        <div style={{ display: "flex", color: "#D9FA56", fontSize: 28 }}>
          Identification · compatibility research · sourcing
        </div>
      </div>
    ),
    size,
  );
}
