import type { MetadataRoute } from "next";

/**
 * PWA manifest, served at /manifest.webmanifest.
 *
 * Icons are real PNGs in public/icons: browsers accept an SVG for the tab, but
 * install prompts, Android splash screens and notification trays all want
 * fixed-size bitmaps, and a maskable variant with the glyph inside the safe
 * zone so launchers can crop it to their own shape.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Lingo — languages, out loud",
    short_name: "Lingo",
    description:
      "Learn a language in phrases, out loud. Lessons, pronunciation drills and conversation practice.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    categories: ["education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
