import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    viewTransition: true,
  },
  images: {
    // Listing photos are served from JPAR's CDN. next/image needs the host
    // allow-listed before it will optimise them (Phase 6: every image through
    // next/image, with dimensions).
    //
    // Pattern syntax matters here: `*` matches exactly one path segment and
    // `**` matches any number of segments, but only at the END of the pattern.
    // `/listingphotos**` is NOT valid and fails at request time with
    // "hostname is not configured", which looks like a missing host rather
    // than a bad path. The board number in `listingphotos37` can change, so
    // the single `*` covers that segment and `**` covers the file path under it.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d36xftgacqn2p.cloudfront.net",
        pathname: "/listingphotos*/**",
      },
    ],
  },
};

export default nextConfig;
