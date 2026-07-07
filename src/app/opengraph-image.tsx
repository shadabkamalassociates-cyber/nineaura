import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/constants";

export const runtime = "edge";
export const alt = `${BRAND.name} - ${BRAND.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0D1B3E 0%, #1a2d5a 50%, #0D1B3E 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(ellipse at center, rgba(212,175,55,0.15) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 20,
              letterSpacing: "0.3em",
              color: "#D4AF37",
              textTransform: "uppercase",
            }}
          >
            Luxury Skincare
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 300,
              color: "#FFFFFF",
              letterSpacing: "0.15em",
            }}
          >
            {BRAND.name}
          </div>
          <div
            style={{
              fontSize: 28,
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.05em",
            }}
          >
            {BRAND.tagline}
          </div>
          <div
            style={{
              width: 80,
              height: 2,
              background: "#D4AF37",
              marginTop: 16,
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
