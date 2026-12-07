import { watch } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const ignoredDirectories = new Set([
  ".git", "node_modules", ".next", ".vercel", ".auto-sync",
  "out", "coverage", "dist", "build",
]);

const isIgnored = (name = "") => {
  const parts = name.toString().replaceAll("\\", "/").split("/");
  return parts.some((part) =>
    ignoredDirectories.has(part) ||
    part === "tsconfig.tsbuildinfo" ||
    /^\.env(?:\..*)?$/.test(part)
  );
};

let lastChangeAt = 0;
let lastProcessedAt = 0;
let running = false;

function run(command, args, label) {
  console.log("\n▶ " + label);
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
    windowsHide: true,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(label + " failed (exit " + result.status + ")");
}

function gitHasStagedChanges() {
  const result = spawnSync("git", ["diff", "--cached", "--quiet"], {
    cwd: root,
    stdio: "ignore",
    shell: process.platform === "win32",
    windowsHide: true,
  });
  if (result.status === 0) return false;
  if (result.status === 1) return true;
  throw new Error("Could not inspect staged Git changes.");
}

function gitAheadCount() {
  const result = spawnSync("git", ["rev-list", "--count", "origin/main..HEAD"], {
    cwd: root,
    encoding: "utf8",
    shell: process.platform === "win32",
    windowsHide: true,
  });
  if (result.status !== 0) throw new Error("Could not inspect commits waiting to be pushed.");
  return Number(result.stdout.trim()) || 0;
}

async function sync() {
  if (running) return;
  running = true;
  const snapshot = lastChangeAt;
  try {
    console.log("\nChange batch detected. Running quality checks...");
    run("npm", ["run", "lint"], "ESLint");
    run("npm", ["run", "build"], "Production build");

    if (lastChangeAt !== snapshot || Date.now() - lastChangeAt < 5000) {
      console.log("More edits arrived during checks; waiting for the next quiet period.");
      return;
    }

    run("git", ["add", "-A"], "Stage project changes");
    if (gitHasStagedChanges()) {
      const stamp = new Date().toLocaleString("sv-SE");
      run("git", ["commit", "-m", "chore(auto): sync project changes (" + stamp + ")"], "Create Git commit");
    }

    if (gitAheadCount() > 0) {
      run("git", ["push", "origin", "main"], "Push to GitHub");
      console.log("\n✓ Pushed to GitHub. Vercel will deploy the production branch automatically.");
    } else {
      console.log("No new changes or unpushed commits.");
    }

    lastProcessedAt = snapshot;
  } catch (error) {
    console.error("\n✖ AUTO SYNC STOPPED:", error.message);
    console.error("No push follows a failed lint/build. Fix the issue and save a project file to retry.");
    lastProcessedAt = snapshot;
  } finally {
    running = false;
  }
}

const watcher = watch(root, { recursive: true }, (_eventType, filename) => {
  if (!filename || isIgnored(filename)) return;
  lastChangeAt = Date.now();
});

console.log("\nWAT English Quest — Auto Sync is running");
console.log("Watching: " + root);
console.log("Debounce: 5 seconds | Checks: lint + production build");
console.log("Excluded: .env files, .git, node_modules, .next, .vercel and .auto-sync");
console.log("Press Ctrl+C to stop.\n");

const interval = setInterval(() => {
  if (!running && lastChangeAt > lastProcessedAt && Date.now() - lastChangeAt >= 5000) {
    void sync();
  }
}, 500);

function shutdown() {
  clearInterval(interval);
  watcher.close();
  console.log("\nAuto Sync stopped.");
  process.exit(0);
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
