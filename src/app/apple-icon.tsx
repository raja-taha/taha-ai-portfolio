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
          background: "#0B0C0E",
          borderRadius: 40,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 52,
            height: 52,
            background: "#B8F253",
            clipPath: "polygon(0 0, 100% 0, 0 100%)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 2,
            marginTop: 4,
          }}
        >
          <span
            style={{
              color: "#F2F0EA",
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.08em",
              fontFamily:
                "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            }}
          >
            M
          </span>
          <span
            style={{
              color: "#B8F253",
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.08em",
              fontFamily:
                "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            }}
          >
            T
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
