import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "mdx"],
};

// code blocks are highlighted at build time (Shiki), so posts ship no highlighter JS.
// Plugins are passed by name: Turbopack needs serialisable options.
export default createMDX({
  options: { rehypePlugins: [["rehype-pretty-code", { theme: "github-dark-dimmed", keepBackground: false }]] },
})(config);
