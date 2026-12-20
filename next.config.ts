import type { NextConfig } from "next";

/**
 * Image addresses from the old Angular site (/assets/...), mapped to the same
 * pictures on the new site, so links Google already knows keep working.
 * Matched by file content, not by name.
 */
const OLD_IMAGES: Record<string, string> = {
  "/assets/logo.png": "/img/logo.png",
  "/assets/wbc_product_image/dopivit-p_1.jpg": "/img/products/dopivit-p_1.jpg",
  "/assets/wbc_product_image/Dopivitp_f.jpg": "/img/products/dopivit-plus-caps.jpg",
  "/assets/wbc_product_image/dopivit\\+_f.jpg": "/img/products/dopivit-renal.jpg",
  "/assets/wbc_product_image/dopivit.jpg": "/img/products/dopivit.jpg",
  "/assets/wbc_product_image/Dotex@frunt.jpeg": "/img/products/dotex_frunt2.jpeg",
  "/assets/wbc_product_image/Dotex_frunt2.jpeg": "/img/products/dotex_frunt2.jpeg",
  "/assets/wbc_product_image/dotexmf.jpg": "/img/products/dotexmf.jpg",
  "/assets/wbc_product_image/Innowell_f.jpg": "/img/products/innowell_f.jpg",
  "/assets/wbc_product_image/laxit.jpg": "/img/products/laxit.jpg",
  "/assets/wbc_product_image/reywell.jpg": "/img/products/reywell.jpg",
  "/assets/wbc_product_image/tocofre400_f.jpg": "/img/products/tocofre400_f.jpg",
  "/assets/wbc_product_image/tocofreE_frunt.jpeg": "/img/products/tocofree_frunt.jpeg",
  "/assets/wbc_product_image/zwell.jpg": "/img/products/zwell.jpg",
};

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...Object.entries(OLD_IMAGES).map(([source, destination]) => ({ source, destination, permanent: true })),
      // any other old product picture: send people to the products page
      { source: "/assets/wbc_product_image/:file*", destination: "/products", permanent: true },
      { source: "/assets/:file*", destination: "/", permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
