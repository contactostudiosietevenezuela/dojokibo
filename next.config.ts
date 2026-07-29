import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // imgbb — único proveedor de imágenes del CMS (Fase 7/8).
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "image.ibb.co" },
    ],
  },
};

export default nextConfig;
