import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Brains — the ai that lives next to your cursor",
    short_name: "Brains",
    description: "An AI buddy for Mac and Windows that sees your screen, talks back and draws the answer beside you.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#111114",
    icons: [
      { src: "/brains-logo.png", sizes: "512x512", type: "image/png" },
      { src: "/logo.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
