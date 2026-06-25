import { spawn } from "node:child_process";
import { mkdir, rm, writeFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "qa-captures");
const userDataDir = path.join(tmpdir(), `hj-workspace-cdp-${Date.now()}`);
const port = 9433 + Math.floor(Math.random() * 400);
const localUrl = "http://127.0.0.1:5173/";

const browserCandidates = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
];

async function findBrowser() {
  for (const candidate of browserCandidates) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // Try the next installed browser.
    }
  }
  throw new Error("No Chrome or Edge executable was found.");
}

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function waitForJson(url, timeoutMs = 10000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch {
      // The browser may still be booting.
    }
    await delay(180);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function createTarget() {
  const response = await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(localUrl)}`, {
    method: "PUT",
  });
  if (!response.ok) throw new Error(`Could not create CDP target: ${response.status}`);
  return response.json();
}

function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();

  ws.onmessage = (event) => {
    const payload = JSON.parse(event.data);
    if (!payload.id || !pending.has(payload.id)) return;

    const { resolve, reject } = pending.get(payload.id);
    pending.delete(payload.id);
    if (payload.error) reject(new Error(payload.error.message));
    else resolve(payload.result);
  };

  const opened = new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  return {
    opened,
    send(method, params = {}) {
      const messageId = ++id;
      ws.send(JSON.stringify({ id: messageId, method, params }));
      return new Promise((resolve, reject) => {
        pending.set(messageId, { resolve, reject });
        setTimeout(() => {
          if (!pending.has(messageId)) return;
          pending.delete(messageId);
          reject(new Error(`CDP command timed out: ${method}`));
        }, 15000);
      });
    },
    close() {
      ws.close();
    },
  };
}

async function capture(client, name) {
  const result = await client.send("Page.captureScreenshot", {
    captureBeyondViewport: false,
    format: "png",
    fromSurface: true,
  });
  const file = path.join(outDir, `${name}.png`);
  await writeFile(file, Buffer.from(result.data, "base64"));
  return file;
}

async function click(client, x, y) {
  await client.send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
  await client.send("Input.dispatchMouseEvent", { type: "mousePressed", button: "left", clickCount: 1, x, y });
  await client.send("Input.dispatchMouseEvent", { type: "mouseReleased", button: "left", clickCount: 1, x, y });
}

async function evaluate(client, expression) {
  return client.send("Runtime.evaluate", {
    awaitPromise: true,
    expression,
    returnByValue: true,
  });
}

await mkdir(outDir, { recursive: true });
const browserExe = await findBrowser();
const browser = spawn(
  browserExe,
  [
    "--headless=new",
    "--disable-gpu",
    "--disable-background-networking",
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    "--window-size=1280,720",
    "about:blank",
  ],
  { stdio: "ignore", windowsHide: true },
);

try {
  await waitForJson(`http://127.0.0.1:${port}/json/version`);
  const target = await createTarget();
  const client = createCdpClient(target.webSocketDebuggerUrl);
  await client.opened;

  await client.send("Page.enable");
  await client.send("Runtime.enable");
  await client.send("Emulation.setDeviceMetricsOverride", {
    deviceScaleFactor: 1,
    height: 720,
    mobile: false,
    width: 1280,
  });
  await client.send("Page.navigate", { url: localUrl });
  await delay(1200);

  const files = [];
  files.push(await capture(client, "prototype-entrance"));

  await click(client, 640, 300);
  await delay(1900);
  files.push(await capture(client, "prototype-about"));

  await evaluate(client, "document.getElementById('projects')?.scrollIntoView({ behavior: 'instant', block: 'start' })");
  await delay(500);
  await evaluate(client, "document.querySelector('[data-testid=\"center-exhibit\"]')?.click()");
  await delay(900);
  files.push(await capture(client, "prototype-project-detail"));

  await evaluate(client, "document.getElementById('behind')?.scrollIntoView({ behavior: 'instant', block: 'start' })");
  await delay(500);
  files.push(await capture(client, "prototype-behind"));

  await evaluate(client, "document.getElementById('lab')?.scrollIntoView({ behavior: 'instant', block: 'start' })");
  await delay(500);
  files.push(await capture(client, "prototype-lab"));

  await evaluate(client, "document.getElementById('exit')?.scrollIntoView({ behavior: 'instant', block: 'start' })");
  await delay(500);
  files.push(await capture(client, "prototype-exit"));

  client.close();
  console.log(JSON.stringify({ browserExe, files }, null, 2));
} finally {
  browser.kill();
  await rm(userDataDir, { force: true, recursive: true }).catch(() => {});
}
