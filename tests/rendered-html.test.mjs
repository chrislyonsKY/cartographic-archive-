import assert from "node:assert/strict";
import { readdir, stat } from "node:fs/promises";
import test from "node:test";

const mapAssets = [
  "babylonian-world-map.webp",
  "blaeu-1649.webp",
  "blue-marble-2002.webp",
  "fra-mauro.webp",
  "ga-sur.webp",
  "helena-1899.webp",
  "landsat-dallas-1972.webp",
  "mercator-1569.webp",
  "minard-1869.webp",
  "peutinger-table.webp",
  "snow-cholera.webp",
  "tabula-rogeriana.webp",
  "waldseemuller.webp",
];

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

async function loadWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker;
}

async function renderPath(pathname) {
  const worker = await loadWorker();
  const request = (path) =>
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    });
  const env = {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  };
  const ctx = {
    waitUntil() {},
    passThroughOnException() {},
  };
  const response = await worker.fetch(request(pathname), env, ctx);

  if (response.status >= 300 && response.status < 400) {
    const location = response.headers.get("location");
    assert.ok(location, `${pathname} redirect must include a location`);
    const redirectedPath = new URL(location, "http://localhost").pathname;
    return worker.fetch(request(redirectedPath), env, ctx);
  }

  return response;
}

test("renders development preview metadata", async () => {
  const response = await renderPath("/");
  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  assert.match(await response.text(), developmentPreviewMeta);
});

test("renders permanent record and methodology routes", async () => {
  const recordResponse = await renderPath("/archive/waldseemuller-1507/");
  assert.equal(recordResponse.status, 200);
  const recordHtml = await recordResponse.text();
  assert.match(recordHtml, /A new name enters the world/);
  assert.match(recordHtml, /Library of Congress/);

  const methodologyResponse = await renderPath("/methodology/");
  assert.equal(methodologyResponse.status, 200);
  const methodologyHtml = await methodologyResponse.text();
  assert.match(methodologyHtml, /A transparent exhibition record/);
  assert.match(methodologyHtml, /Objects and image records/);
});

test("bundles every map exhibit as a non-empty local asset", async () => {
  for (const directory of ["../public/maps", "../dist/client/maps"]) {
    const directoryUrl = new URL(directory, import.meta.url);
    const files = (await readdir(directoryUrl))
      .filter((file) => file.endsWith(".webp"))
      .sort();

    assert.deepEqual(files, mapAssets, `${directory} must contain the complete map set`);

    for (const file of files) {
      const details = await stat(new URL(`${directory}/${file}`, import.meta.url));
      assert.ok(details.size > 10_000, `${file} must contain a real image payload`);
    }
  }
});
