import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#101113",
        }}
      >
        <svg width="132" height="132" viewBox="0 0 48 48" fill="none">
          <path
            d="M24 5.5 40.5 15v18L24 42.5 7.5 33V15L24 5.5Z"
            stroke="#D9FA56"
            strokeWidth="2"
          />
          <circle cx="24" cy="24" r="8.5" stroke="#F2F0E9" strokeWidth="2" />
          <circle cx="24" cy="24" r="3" fill="#7296FF" />
        </svg>
      </div>
    ),
    size,
  );
}
