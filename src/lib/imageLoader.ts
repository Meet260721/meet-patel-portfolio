"use client";

/**
 * next/image loader that serves pre-sized files instead of resizing per request.
 * Maps "/images/profile.webp" + width → "/images/profile-384.webp", using the
 * pre-sized files made by scripts/optimize-photo.sh. Widths come from
 * `images.imageSizes` + `images.deviceSizes` in next.config.ts.
 */
const AVAILABLE = [192, 384, 640];

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const w = AVAILABLE.find((a) => a >= width) ?? AVAILABLE[AVAILABLE.length - 1];
  return src.replace(/\.webp$/, `-${w}.webp`);
}
