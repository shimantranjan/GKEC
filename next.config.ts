import type { NextConfig } from 'next';
import type { RemotePattern } from 'next/dist/shared/lib/image-config';

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function resolveApiPattern(url: string | undefined): RemotePattern | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }

    return {
      protocol: parsed.protocol.slice(0, -1) as 'http' | 'https',
      hostname: parsed.hostname,
      pathname: '/**',
    };
  } catch (error) {
    return null;
  }
}

const apiRemotePattern: RemotePattern | null = resolveApiPattern(apiUrl);

const remotePatterns: RemotePattern[] = [
  ...(apiRemotePattern ? [apiRemotePattern] : []),
  {
    protocol: 'https',
    hostname: 'images.unsplash.com',
    pathname: '/**',
  },
  {
    protocol: 'https',
    hostname: 'images.pexels.com',
    pathname: '/**',
  },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns,
  },
};

export default nextConfig;
