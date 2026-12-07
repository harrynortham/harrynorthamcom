import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Harry Northam",
    short_name: "Harry Northam",
    description: "Head of Web Operations in Gibraltar. I run a CMS team by day and build web apps with Claude the rest of the time.",
    start_url: "/",
    display: "standalone",
    background_color: "#0D0B26",
    theme_color: "#0D0B26",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/maskable-icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
