import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // wildcard for any domain
      },
    ],
  },
};

export default nextConfig;


// For Specific Domains
// const nextConfig: NextConfig = {
//   images: {
//     domains: [
//       "img.clerk.com",
//       "images.clerk.dev",
//       "avatars.githubusercontent.com",
//       "lh3.googleusercontent.com",
//       "cdn.discordapp.com",
//     ],
//   },
// };

// export default nextConfig;
