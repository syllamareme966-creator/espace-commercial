import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Application entièrement authentifiée : toutes les pages sont rendues à la demande.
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