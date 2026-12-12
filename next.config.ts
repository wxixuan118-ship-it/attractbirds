import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve <title>, canonical and robots inside <head> to every client. By default the
  // framework streams them into <body> on routes with an async generateMetadata, and a
  // canonical link outside <head> is ignored by crawlers that do not run JavaScript.
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.attractbirds.app" }],
        destination: "https://attractbirds.app/:path*",
        permanent: true,
      },
      // Duplicate noindex hub retired in favour of the indexed seasonal hub.
      { source: "/birds/seasonal", destination: "/seasonal-birds", permanent: true },
      // Was a temporary (307) redirect from a page component.
      { source: "/birds/california", destination: "/birds-by-location/california", permanent: true },
    ];
  },
};

export default nextConfig;
