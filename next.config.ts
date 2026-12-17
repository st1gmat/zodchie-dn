import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Leave room for multipart headers around an 8 MiB image.
    serverActions: {
      bodySizeLimit: "9mb",
    },
  },
};

export default nextConfig;
