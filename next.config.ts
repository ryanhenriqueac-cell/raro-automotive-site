import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  // Site estático (pasta out/) para o GitHub Pages: sem servidor, sem otimização de imagem em tempo real.
  // As fotos em public/ já vão no tamanho certo. O GitHub Pages não permite cabeçalhos próprios.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
