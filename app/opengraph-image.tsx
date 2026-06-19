import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "radial-gradient(900px circle at 0% 0%, #0c2733 0%, #0a0e17 45%, #0a0e17 100%)",
          color: "#e2e8f0",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: "linear-gradient(120deg,#22d3ee,#a78bfa,#34d399)",
            }}
          />
          <div style={{ fontSize: 30, letterSpacing: -0.5, opacity: 0.9 }}>
            ~/savita-shepur
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -2,
            }}
          >
            Savita Shepur
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 600,
              background: "linear-gradient(120deg,#22d3ee,#a78bfa,#34d399)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Full Stack Engineer
          </div>
          <div style={{ fontSize: 30, opacity: 0.8, maxWidth: 920 }}>
            Scalable, real-world web apps — frontend to backend to database.
          </div>
        </div>

        <div style={{ fontSize: 26, opacity: 0.68 }}>
          Pune, India · TypeScript · Next.js · Node · Supabase
        </div>
      </div>
    ),
    { ...size },
  );
}
