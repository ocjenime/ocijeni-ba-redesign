import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #030305, #1a0b2e)",
          borderRadius: "8px",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L15 9H22L16 14L18.5 22L12 17L5.5 22L8 14L2 9H9L12 2Z"
            fill="url(#gradient)"
            stroke="white"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 7C9.5 7 8 8.5 8 11C8 13.5 9.5 15 12 15C14.5 15 16 13.5 16 11C16 8.5 14.5 7 12 7ZM12 13.5C10.8 13.5 10 12.7 10 11C10 9.3 10.8 8.5 12 8.5C13.2 8.5 14 9.3 14 11C14 12.7 13.2 13.5 12 13.5Z"
            fill="white"
          />
          <defs>
            <linearGradient
              id="gradient"
              x1="2"
              y1="2"
              x2="22"
              y2="22"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#34d399" />
              <stop offset="0.5" stopColor="#22c55e" />
              <stop offset="1" stopColor="#14b8a6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
