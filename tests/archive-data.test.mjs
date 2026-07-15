import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const archive = JSON.parse(
  await readFile(new URL("../content/archive.json", import.meta.url), "utf8"),
);

const requiredTextFields = [
  "slug",
  "shortTitle",
  "title",
  "objectName",
  "date",
  "maker",
  "place",
  "method",
  "holding",
  "image",
  "alt",
  "summary",
  "significance",
  "reading",
  "imageRecord",
  "sourceLabel",
  "rights",
  "citation",
];

test("archive has the documented collection shape", () => {
  assert.equal(archive.eras.length, 5);
  assert.equal(archive.records.length, 13);

  const eraIds = new Set(archive.eras.map((era) => era.id));
  const slugs = new Set();
  const images = new Set();

  for (const record of archive.records) {
    assert.ok(eraIds.has(record.era), `${record.slug} references a known era`);
    assert.ok(!slugs.has(record.slug), `${record.slug} must be unique`);
    assert.ok(!images.has(record.image), `${record.image} must map to one record`);
    slugs.add(record.slug);
    images.add(record.image);

    for (const field of requiredTextFields) {
      assert.equal(typeof record[field], "string", `${record.slug}.${field} must be text`);
      assert.ok(record[field].trim().length > 0, `${record.slug}.${field} must not be empty`);
    }

    assert.ok(Number.isFinite(record.sortYear), `${record.slug}.sortYear must be numeric`);
    assert.ok(record.width > 0 && record.height > 0, `${record.slug} must declare dimensions`);
    assert.ok(record.imageRecord.startsWith("https://"), `${record.slug} image source must use HTTPS`);
    if (record.collectionRecord) {
      assert.ok(record.collectionRecord.startsWith("https://"), `${record.slug} collection source must use HTTPS`);
    }
    assert.ok(record.keywords.length >= 3, `${record.slug} needs searchable keywords`);
  }

  for (const era of archive.eras) {
    const count = archive.records.filter((record) => record.era === era.id).length;
    assert.ok(count >= 2, `${era.id} needs at least two records`);
  }
});

test("every content record points to a non-empty local image", async () => {
  for (const record of archive.records) {
    const imageUrl = new URL(`../public/maps/${record.image}`, import.meta.url);
    const details = await stat(imageUrl);
    assert.ok(details.size > 10_000, `${record.image} must contain a real image payload`);
  }
});
