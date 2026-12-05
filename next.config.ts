import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // let phones on the local network (http://192.168.0.197:3001) load dev-server scripts
  allowedDevOrigins: ["192.168.0.197"],
  // hide the Next.js dev badge so dev looks like the live site
  devIndicators: false,
};

export default nextConfig;
