import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS + assets to out/.
  // On Vercel that means no serverless functions and no request-time rendering, only CDN-served files.
  // (cacheComponents / partialPrefetching are not supported with a static export, so they are off.)
  output: "export",
  images: {
    // Images in public/ are already sized and compressed to WebP (scripts/optimize-images.mjs),
    // so they are served as-is and Vercel Image Optimization is never used.
    unoptimized: true,
  },
};

export default nextConfig;
