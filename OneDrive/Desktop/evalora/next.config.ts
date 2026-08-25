import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Emits `.next/standalone` with a minimal server and only the traced
   * node_modules, which is what the Dockerfile's runner stage copies. Without
   * this the production image would have to carry the full dependency tree.
   */
  output: "standalone",

  /** The Next.js version banner leaks nothing useful to a client. */
  poweredByHeader: false,
};

export default nextConfig;
