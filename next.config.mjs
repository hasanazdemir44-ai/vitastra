/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Vitastra tamamen statik bir tanitim sitesi. Bu ayar Vercel'de
  // serverless route kaydina ihtiyaç duymadan statik çıktı üretir.
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
