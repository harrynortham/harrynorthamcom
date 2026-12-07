import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve blog images as small modern formats sized for each screen.
  images: { formats: ["image/avif", "image/webp"] },
  // Old pages that were removed in the redesign: send visitors (and search engines) to the homepage.
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/experience", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
