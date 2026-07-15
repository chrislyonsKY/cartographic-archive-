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

test("renders development preview metadata", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  assert.match(await response.text(), developmentPreviewMeta);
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
