/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/qa", destination: "/applied", permanent: false },
      { source: "/contour/1", destination: "/contour", permanent: false },
      { source: "/contour/2", destination: "/applied", permanent: false },
    ];
  },
};

export default nextConfig;
