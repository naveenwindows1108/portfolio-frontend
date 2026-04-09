const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com', // For production
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1', // For local Django development
      },
      {
        protocol: 'http',
        hostname: 'localhost', // Catch-all for local development
      },
    ],
  },
};

export default nextConfig;