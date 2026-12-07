import { spawn } from "node:child_process";
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const stateDir = resolve(root, ".auto-sync");
const pidFile = resolve(stateDir, "watcher.pid");
const logFile = resolve(stateDir, "watcher.log");
mkdirSync(stateDir, { recursive: true });

if (existsSync(pidFile)) {
  const oldPid = Number(readFileSync(pidFile, "utf8").trim());
  if (oldPid) {
    try {
      process.kill(oldPid, 0);
      console.log("Auto Sync is already running (PID " + oldPid + ").");
      process.exit(0);
    } catch {
      unlinkSync(pidFile);
    }
  }
}

const logFd = openSync(logFile, "a");
const child = spawn(process.execPath, [resolve(root, "scripts/auto-sync.mjs")], {
  cwd: root,
  detached: true,
  stdio: ["ignore", logFd, logFd],
  windowsHide: true,
});
closeSync(logFd);
child.unref();

if (!child.pid) throw new Error("Could not start Auto Sync watcher.");
writeFileSync(pidFile, String(child.pid), "utf8");
console.log("Auto Sync started in the background. PID: " + child.pid);
console.log("Log file: .auto-sync/watcher.log");
