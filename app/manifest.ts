import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "jain.dating · The invite-only Jain dating app",
    short_name: "jain.dating",
    description: "An invite-only dating app for Jain singles, 18 to 35.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#f2a31b",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
