import assert from "node:assert/strict";
import test from "node:test";

import worker from "../index.js";

test("rejects a caller that is not the website", async () => {
  const foreign = await worker.fetch(new Request("https://worker.test/", {
    headers: { origin: "https://example.com" },
  }));
  assert.equal(foreign.status, 403);
  assert.equal(foreign.headers.get("access-control-allow-origin"), null);
  assert.equal((await foreign.json()).error, "Open this page on browserinterrogator.com.");

  const missing = await worker.fetch(new Request("https://worker.test/"));
  assert.equal(missing.status, 403);

  const localAgainstLive = await worker.fetch(new Request("https://worker.test/", {
    headers: { origin: "http://127.0.0.1:8000" },
  }));
  assert.equal(localAgainstLive.status, 403);
});

test("accepts the website and a local page calling a local worker", async () => {
  const site = await worker.fetch(new Request("https://worker.test/", {
    method: "OPTIONS",
    headers: { origin: "https://www.browserinterrogator.com" },
  }));
  assert.equal(site.status, 204);
  assert.equal(site.headers.get("access-control-allow-origin"), "https://www.browserinterrogator.com");

  const referred = await worker.fetch(new Request("https://worker.test/", {
    headers: { referer: "https://browserinterrogator.com/interrogate-me/" },
  }));
  assert.equal(referred.status, 200);
  assert.equal(referred.headers.get("access-control-allow-origin"), "https://browserinterrogator.com");
  const body = await referred.json();
  assert.equal(body.ip, "");

  const local = await worker.fetch(new Request("http://127.0.0.1:8787/", {
    headers: { origin: "http://localhost:8000" },
  }));
  assert.equal(local.status, 200);
  assert.equal(local.headers.get("access-control-allow-origin"), "http://localhost:8000");
});

test("rejects a method other than GET from the website", async () => {
  const response = await worker.fetch(new Request("https://worker.test/", {
    method: "POST",
    headers: { origin: "https://browserinterrogator.com" },
  }));
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("access-control-allow-origin"), "https://browserinterrogator.com");
});
