import type { NextConfig } from "next";

/** Static export: the whole site is plain files (out/), hostable anywhere. Images are served as-is. */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
