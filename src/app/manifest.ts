import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NC Math 3 Mastery",
    short_name: "Math 3",
    description: "Lessons, unlimited practice, exams and spaced review for NC Math 3 Honors. Works offline.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fbfbfc",
    theme_color: "#4c5bf5",
    categories: ["education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
