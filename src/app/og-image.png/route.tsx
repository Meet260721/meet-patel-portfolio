import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

const size = { width: 1200, height: 630 };
export const dynamic = "force-static";

/**
 * The profile photo as a data URL for the card, or null when there is none.
 * Uses the small JPEG made by scripts/optimize-photo.sh ("profile.webp" →
 * "profile-og.jpg"), since the OG renderer reads JPEG/PNG reliably.
 */
function photoDataUrl(): string | null {
  if (!profile.photo) return null;
  const file = join(process.cwd(), "public", profile.photo.replace(/\.webp$/, "-og.jpg"));
  if (!existsSync(file)) return null;
  return `data:image/jpeg;base64,${readFileSync(file).toString("base64")}`;
}

/**
 * Social preview card, rendered once at build time from profile.ts.
 * Shows the profile photo when one is set; otherwise falls back to text only.
 */
export function GET() {
  const photo = photoDataUrl();
  const skills = profile.skills.flatMap((g) => g.items).slice(0, photo ? 4 : 6);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: 80,
          background:
            "radial-gradient(60% 70% at 85% 10%, rgba(167,139,250,0.22), transparent 70%), radial-gradient(55% 60% at 10% 100%, rgba(34,211,238,0.20), transparent 70%), #070b14",
          color: "#e6ebf3",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            height: "100%",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", fontSize: 26, color: "#9aa6b8" }}>{profile.location}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, color: "#ffffff" }}>
              {profile.name}
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 48,
                fontWeight: 600,
                backgroundImage: "linear-gradient(90deg, #22d3ee, #a78bfa)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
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
                  border: "2px solid #1c2638",
                  background: "rgba(34, 211, 238, 0.06)",
                  fontSize: 26,
                  color: "#cbd5e1",
                }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>
        {photo && (
          // Gradient ring around the circular photo
          <div
            style={{
              display: "flex",
              padding: 6,
              borderRadius: 999,
              backgroundImage: "linear-gradient(135deg, #22d3ee, #a78bfa)",
              boxShadow: "0 30px 80px -20px rgba(167,139,250,0.45)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser */}
            <img
              src={photo}
              alt=""
              width={320}
              height={320}
              style={{ borderRadius: 999, border: "6px solid #070b14", objectFit: "cover" }}
            />
          </div>
        )}
      </div>
    ),
    size,
  );
}
