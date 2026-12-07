/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Short, trackable links for each channel: put jain.dating/ig in the Instagram bio, jain.dating/wa in WhatsApp groups.
  async redirects() {
    const go = (src, utm) => ({ source: src, destination: `/?utm_source=${utm}`, permanent: false });
    return [go("/ig", "instagram"), go("/story", "ig_story"), go("/wa", "whatsapp"), go("/yt", "youtube"), go("/li", "linkedin")];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
      { source: "/admin", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
};
export default nextConfig;
