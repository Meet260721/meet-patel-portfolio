import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/data/profile";

/**
 * True when the résumé file from profile.ts exists in public/.
 * Runs at build time, so the button simply isn't rendered when the file is missing.
 */
export function hasResume(): boolean {
  if (!profile.resume) return false;
  return existsSync(join(process.cwd(), "public", profile.resume));
}
