import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { initials } from "@/lib/initials";

const size = { width: 180, height: 180 };
export const dynamic = "force-static";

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
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        {initials(profile.name)}
      </div>
    ),
    size,
  );
}
