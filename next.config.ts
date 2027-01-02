import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/projects/pharmaceutical-company",
        destination: "/projects/pharmacuetical-company",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
