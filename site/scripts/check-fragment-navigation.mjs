import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";

const origin = process.env.PREVIEW_URL || "http://127.0.0.1:4187";
const chrome = process.env.CHROME_BIN || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

test("guide fragments and text links work in the browser", { timeout: 60_000 }, async () => {
  const profile = await mkdtemp(join(tmpdir(), "guide-chrome-"));
  const browser = spawn(chrome, [
    "--headless", "--no-first-run", "--no-default-browser-check",
    `--user-data-dir=${profile}`, "--remote-debugging-port=0", "about:blank",
  ], { stdio: ["ignore", "ignore", "inherit"] });
  const closed = new Promise((resolve) => browser.once("close", resolve));
  let spawnError;
  browser.once("error", (error) => { spawnError = error; });
  let socket;
  const pending = new Map();
  let id = 0;
  function send(method, params = {}, sessionId) {
    return new Promise((resolve, reject) => {
      const key = ++id;
      const timeout = setTimeout(() => {
        pending.delete(key);
        reject(new Error(`Chrome did not respond to ${method}`));
      }, 3_000);
      pending.set(key, (error, result) => {
        clearTimeout(timeout);
        pending.delete(key);
        if (error) reject(new Error(`${method}: ${error.message}`));
        else resolve(result);
      });
      socket.send(JSON.stringify({ id: key, method, params, sessionId }));
    });
  }
  try {
    let endpoint;
    for (let i = 0; i < 300 && !endpoint; i++) {
      if (spawnError) throw spawnError;
      try {
        endpoint = await readFile(join(profile, "DevToolsActivePort"), "utf8");
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
        await delay(50);
      }
    }
    assert.ok(endpoint, "Chrome did not start its debugging endpoint");
    const [port, path] = endpoint.split("\n");
    socket = new WebSocket(`ws://127.0.0.1:${port}${path}`);
    await new Promise((resolve, reject) => {
      socket.addEventListener("open", resolve, { once: true });
      socket.addEventListener("error", reject, { once: true });
    });
    socket.addEventListener("message", ({ data }) => {
      const { id, result, error } = JSON.parse(data);
      pending.get(id)?.(error, result);
    });
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    const call = (method, params) => send(method, params, sessionId);
    async function evaluate(expression) {
      const { result, exceptionDetails } = await call("Runtime.evaluate", { expression, returnByValue: true });
      assert.equal(exceptionDetails, undefined, JSON.stringify(exceptionDetails));
      return result.value;
    }
    async function until(expression, label) {
      for (let i = 0; i < 80; i++) {
        if (await evaluate(expression)) return;
        await delay(50);
      }
      assert.fail(`${label}: ${JSON.stringify(await evaluate("({ url: location.href, scroll: scrollY })"))}`);
    }
    async function fragment(fragment, label) {
      await until(`(() => {
        const id = ${JSON.stringify(fragment)};
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return location.hash === "#" + id && scrollY > 0 && top >= -2 && top < innerHeight;
      })()`, label);
    }
    async function visit(path) {
      await call("Page.navigate", { url: origin + path });
      await until(`location.pathname === ${JSON.stringify(path)} && document.readyState === 'complete'`, path);
    }
    const click = (href) => evaluate(`Array.from(document.links).find(link => link.getAttribute("href") === ${JSON.stringify(href)}).click()`);
    const readiness = "/engine/fleet-and-proof#readiness";
    await call("Page.navigate", { url: origin + readiness });
    await fragment("readiness", "direct readiness link");
    await evaluate("scrollTo(0, 0)");
    await until("scrollY === 0", "readiness page at top before reload");
    await call("Page.reload");
    await fragment("readiness", "reload with readiness fragment and restored top position");
    await visit("/engine/build/");
    await click(readiness);
    await fragment("readiness", "readiness link clicked from build page");

    await evaluate(`(() => {
      const link = document.createElement("a");
      link.href = "#adversarial-proof-matrix";
      document.body.append(link);
      link.click();
    })()`);
    await fragment("adversarial-proof-matrix", "same-page fragment");
    await evaluate("history.back()");
    await fragment("readiness", "back to readiness");
    await evaluate("history.back()");
    await until("location.pathname === '/engine/build/' && document.querySelector('#first-run')", "back to build page");
    await evaluate("history.forward()");
    await fragment("readiness", "forward to readiness");
    await evaluate("history.forward()");
    await fragment("adversarial-proof-matrix", "forward to same-page fragment");

    for (const [source, destinations] of [
      ["/engine/", ["/engine/build#build-order", "/engine/build#first-run"]],
      ["/engine/build/", ["/engine/fleet-and-proof#adversarial-proof-matrix", "/engine/state-and-contracts#contract-example", "/engine/verification-and-landing#builder-tools"]],
      ["/engine/state-and-contracts/", ["/engine/verification-and-landing#builder-tools"]],
      ["/engine/fleet-and-proof/", ["/engine/verification-and-landing#builder-tools"]],
    ]) {
      for (const href of destinations) {
        await visit(source);
        await click(href);
        await fragment(href.split("#")[1], `click ${href} from ${source}`);
      }
    }

    for (const [source, href] of [
      ["/", "/llms.txt"],
      ["/ai/", "/ai/llms.txt"],
      ["/engine/", "/engine/llms.txt"],
      ["/engine/", "/engine/llms-full.txt"],
    ]) {
      await visit(source);
      await click(href);
      await until(`location.pathname === ${JSON.stringify(href)} && document.contentType === 'text/plain' && document.body.textContent.trim().startsWith('#')`, `plain text ${href}`);
    }

    await call("Page.navigate", { url: origin + "/factory/start/?from=audit#first-run" });
    await until("location.pathname.replace(/\\/$/, '') === '/engine' && location.search === '?from=audit'", "legacy guide redirect");
    await fragment("first-run", "legacy overview fragment");
  } finally {
    socket?.close();
    browser.kill();
    await closed;
    await rm(profile, { recursive: true, force: true });
  }
});
