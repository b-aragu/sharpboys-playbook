import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const openNextDir = path.join(rootDir, ".open-next");
const assetsDir = path.join(openNextDir, "assets");
const workerPath = path.join(openNextDir, "worker.js");

if (!fs.existsSync(workerPath) || !fs.existsSync(assetsDir)) {
  throw new Error(
    "Missing .open-next/worker.js or .open-next/assets. Run opennextjs-cloudflare build first."
  );
}

// Reclaim unnecessary server-function metadata/metrics files to keep the _worker.js upload small.
const pruneTargets = [
  path.join(
    openNextDir,
    "server-functions/default/node_modules/next/dist/server/capsize-font-metrics.json"
  ),
  path.join(openNextDir, "server-functions/default/handler.mjs.meta.json"),
];

let reclaimedBytes = 0;
for (const target of pruneTargets) {
  if (fs.existsSync(target)) {
    reclaimedBytes += fs.statSync(target).size;
    fs.rmSync(target, { force: true });
    console.log(`pruned ${path.relative(rootDir, target)}`);
  }
}

// Copy static assets from .open-next/assets into .open-next root for Cloudflare Pages.
for (const entry of fs.readdirSync(assetsDir)) {
  const src = path.join(assetsDir, entry);
  const dest = path.join(openNextDir, entry);
  fs.cpSync(src, dest, { recursive: true, force: true });
}
console.log("synced static assets from .open-next/assets to .open-next");

// Wrap .open-next/worker.js as _worker.js and emulate WORKER_SELF_REFERENCE for Pages.
const workerShim = `import worker from "./worker.js";

const pagesWorker = {
  async fetch(request, env, ctx) {
    const wrappedEnv = env.WORKER_SELF_REFERENCE
      ? env
      : {
          ...env,
          WORKER_SELF_REFERENCE: {
            fetch: (input, init) => {
              const req = input instanceof Request ? input : new Request(input, init);
              return worker.fetch(req, wrappedEnv, ctx);
            },
          },
        };

    return worker.fetch(request, wrappedEnv, ctx);
  },
};

export default pagesWorker;
`;

fs.writeFileSync(path.join(openNextDir, "_worker.js"), workerShim, "utf8");
console.log("wrote .open-next/_worker.js");

// Generate _routes.json so Cloudflare Pages serves static assets directly from CDN.
const excludes = new Set(["/_next/static/*"]);
for (const entry of fs.readdirSync(assetsDir, { withFileTypes: true })) {
  if (entry.name === "_next" || entry.name === "BUILD_ID") continue;
  excludes.add(entry.isDirectory() ? `/${entry.name}/*` : `/${entry.name}`);
}

const routesJson = {
  version: 1,
  include: ["/*"],
  exclude: Array.from(excludes).sort(),
};

fs.writeFileSync(
  path.join(openNextDir, "_routes.json"),
  JSON.stringify(routesJson, null, 2) + "\n",
  "utf8"
);
console.log(
  `wrote .open-next/_routes.json (${routesJson.exclude.length} static passthrough rules, reclaimed ${(
    reclaimedBytes /
    (1024 * 1024)
  ).toFixed(2)} MiB)`
);
