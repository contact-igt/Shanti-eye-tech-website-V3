import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/services/classic", destination: "/services/lasik", permanent: true },
      { source: "/keratoconous-care", destination: "/services/keratoconus", permanent: true },
      { source: "/pediatric-eye-care", destination: "/services/pediatric-eye-care", permanent: true },
      { source: "/freedom-from-glasses", destination: "/services/lasik", permanent: true },
      { source: "/retina-services", destination: "/services/retina", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/know-your-doctor", destination: "/doctors", permanent: true },
      { source: "/glaucoma-services", destination: "/services/glaucoma", permanent: true },
      { source: "/cataract-services", destination: "/services/cataract", permanent: true },
    ];
  },
};

export default nextConfig;
