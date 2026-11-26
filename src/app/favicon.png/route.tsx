import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { initials } from "@/lib/initials";

const size = { width: 64, height: 64 };
export const dynamic = "force-static";

/** Favicon: the owner's initials on the accent colour. Generated at build time. */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0e7490, #6d28d9)",
          color: "#ffffff",
          borderRadius: 14,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        {initials(profile.name)}
      </div>
    ),
    size,
  );
}
