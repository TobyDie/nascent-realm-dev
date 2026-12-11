// Prepares the Nitro build output for `wrangler deploy` to Holinic's own Cloudflare account.
// Runs in CI after `bun run build`, before `wrangler deploy --config .output/server/wrangler.json`.
//
// - Names the Worker (Nitro otherwise auto-generates "tobydie-nascent-realm-dev").
// - Turns off workers.dev and preview URLs: the site is only reachable on its custom domain,
//   and the CI token (Workers Scripts Write only) cannot manage the workers.dev subdomain.
// - Leaves routes/custom domains out on purpose: they are attached once in the dashboard/API,
//   and a deploy without a routes key leaves them untouched.
// - Adds a 4-hour browser cache to the static folders in public/, matching what glow served
//   under Lovable (cache-control: max-age=14400).
import { readFileSync, writeFileSync, appendFileSync, readdirSync } from "node:fs";

const WORKER_NAME = process.env.WORKER_NAME || "glow-hairqare";
const configPath = ".output/server/wrangler.json";
const headersPath = ".output/public/_headers";

const config = JSON.parse(readFileSync(configPath, "utf8"));
config.name = WORKER_NAME;
config.workers_dev = false;
config.preview_urls = false;
delete config.routes;
// Serve a static file only on its exact path, like Lovable did. Without this, Cloudflare maps
// /14-the-haircare-challenge to public/14-the-haircare-challenge/index.html (the old static page)
// via a trailing-slash redirect, instead of letting the app's /14 route render.
config.assets = { ...config.assets, html_handling: "none" };
writeFileSync(configPath, JSON.stringify(config, null, 2));

// One rule per top-level folder of public/ (e.g. /34-the-haircare-challenge-assets/*):
// a single splat per rule is the safe _headers form.
const rules = readdirSync(".output/public", { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== "assets")
  .map((d) => `/${d.name}/*`)
  .concat(["/favicon.png", "/webclip.png"]);
appendFileSync(headersPath, "\n" + rules.map((r) => `${r}\n  cache-control: public, max-age=14400\n`).join(""));

console.log(`Prepared ${configPath} for Worker "${WORKER_NAME}"`);
console.log(readFileSync(headersPath, "utf8"));
