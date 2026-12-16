import { ImageResponse } from "next/og";
import {
  HERO_LOCATION,
  HERO_MONOGRAM,
  HERO_NAME,
  HERO_ROLE,
} from "@/constants/hero-constants";

export const alt = `${HERO_NAME} — ${HERO_ROLE}`;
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
          padding: 64,
          background:
            "linear-gradient(135deg, #030412 0%, #06091f 55%, #1f1e39 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                "linear-gradient(135deg, #5c33cc 0%, #ca2f8c 55%, #ea4884 100%)",
              fontSize: 30,
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            {HERO_MONOGRAM}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#b5a8e8",
            }}
          >
            Portfolio
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            {HERO_NAME}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 600,
              color: "#ea4884",
            }}
          >
            {HERO_ROLE}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#9a9db0",
          }}
        >
          <div style={{ display: "flex" }}>
            B.Tech CSE · Srinivasa Ramanujan Institute of Technology (SRIT)
          </div>
          <div style={{ display: "flex" }}>{HERO_LOCATION}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
