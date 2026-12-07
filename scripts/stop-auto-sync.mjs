import { existsSync, readFileSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const pidFile = resolve(root, ".auto-sync", "watcher.pid");

if (!existsSync(pidFile)) {
  console.log("No Auto Sync watcher PID file was found.");
  process.exit(0);
}

const pid = Number(readFileSync(pidFile, "utf8").trim());
try {
  process.kill(pid);
  console.log("Stopped Auto Sync watcher (PID " + pid + ").");
} catch {
  console.log("Watcher process was not running.");
}
unlinkSync(pidFile);
