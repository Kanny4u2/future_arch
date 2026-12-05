// Plain JavaScript (not next.config.ts) so the config loads without compiling.
// Some hosts (e.g. Hostinger's build servers) have a Linux too old for Next's native SWC binary;
// Next then falls back to WebAssembly SWC, which can't compile a TypeScript config.

/** @type {import("next").NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // let phones on the local network (http://192.168.0.197:3001) load dev-server scripts
  allowedDevOrigins: ["192.168.0.197"],
  // hide the Next.js dev badge so dev looks like the live site
  devIndicators: false,
};

export default nextConfig;
