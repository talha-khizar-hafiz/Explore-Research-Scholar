/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site in ./out, deployable to Vercel, Netlify or GitHub Pages.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Only needed when served from a sub-folder (e.g. GitHub Pages project sites).
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;
