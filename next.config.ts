import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projeKoku = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projeKoku,
  },
  allowedDevOrigins: ["192.168.56.1"],
};

export default nextConfig;
