import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'creaapp.xyz',
      },
    ],
  },
};

// Carga el plugin de forma dinámica para que no rompa el inicio de Next
export default async function () {
  const createNextIntlPlugin = (await import('next-intl/plugin')).default;
  const withNextIntl = createNextIntlPlugin('./i18n.ts');
  return withNextIntl(nextConfig);
}
