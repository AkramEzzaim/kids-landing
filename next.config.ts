import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  images: {
    localPatterns: [
      {
        pathname: "/kids/illustrations/**",
        // Omit search — allows cache-busting query strings (e.g. ?v=2)
      },
      { pathname: "/rocket_kid.png" },
      { pathname: "/rocket_no-bg.png" },
      { pathname: "/small-astronaut.png" },
      { pathname: "/character_speakingclub.png" },
      { pathname: "/logo-dark.svg" },
      { pathname: "/logo-light.png" },
      // Imported landing prototype assets
      { pathname: "/landing/**" },
      // Why Bridgeway slider / section imagery
      { pathname: "/why-bridgeway/**" },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
