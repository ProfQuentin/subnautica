// Reconstruit le site autonome dans ../public/ (js/app.js + css/app.css).
// Usage : cd source && bun install && bun run build
// Cloudflare Pages ne lance AUCUN build : il sert public/ tel quel.
import { mkdir, rename } from "node:fs/promises";
import tailwind from "bun-plugin-tailwind";

const result = await Bun.build({
  entrypoints: ["./src/main.tsx"],
  outdir: "../public",
  naming: { entry: "js/[name].[ext]", asset: "css/[name].[ext]" },
  minify: true,
  target: "browser",
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [tailwind],
  external: ["/assets/*"],
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

// Bun émet js/main.js + js/main.css : on les range aux noms du site.
await mkdir("../public/css", { recursive: true });
await rename("../public/js/main.js", "../public/js/app.js");
await rename("../public/js/main.css", "../public/css/app.css");
console.log("../public/js/app.js");
console.log("../public/css/app.css");
