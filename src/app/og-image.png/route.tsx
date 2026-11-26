import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

const size = { width: 1200, height: 630 };
export const dynamic = "force-static";

/** Social preview card, rendered once at build time from profile.ts. */
export function GET() {
  const skills = profile.skills.flatMap((g) => g.items).slice(0, 6);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #0b1120 0%, #0b1120 55%, #134e4a 100%)",
          color: "#e2e8f0",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#94a3b8" }}>{profile.location}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, color: "#ffffff" }}>
            {profile.name}
          </div>
          <div style={{ marginTop: 8, fontSize: 48, fontWeight: 600, color: "#5eead4" }}>
            {profile.title}
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
          {skills.map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                padding: "8px 22px",
                borderRadius: 999,
                border: "2px solid #1e293b",
                background: "rgba(94, 234, 212, 0.08)",
                fontSize: 26,
                color: "#cbd5e1",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
