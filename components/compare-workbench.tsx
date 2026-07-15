"use client";

/* eslint-disable @next/next/no-img-element -- Local WebP derivatives are pre-sized and served directly. */

import { useState } from "react";
import type { ArchiveRecord } from "@/lib/archive";
import { assetPath, sitePath } from "@/lib/paths";

export function CompareWorkbench({ records }: { records: ArchiveRecord[] }) {
  const [leftSlug, setLeftSlug] = useState("mercator-1569");
  const [rightSlug, setRightSlug] = useState("nasa-blue-marble-2002");
  const left = records.find((record) => record.slug === leftSlug) ?? records[0];
  const right = records.find((record) => record.slug === rightSlug) ?? records[records.length - 1];

  return (
    <div className="compare-workbench">
      <div className="compare-workbench__controls">
        <label>
          <span>Left object</span>
          <select value={leftSlug} onChange={(event) => setLeftSlug(event.target.value)}>
            {records.map((record) => <option key={record.slug} value={record.slug}>{record.shortTitle} · {record.date}</option>)}
          </select>
        </label>
        <button
          type="button"
          onClick={() => { setLeftSlug(rightSlug); setRightSlug(leftSlug); }}
          aria-label="Swap comparison objects"
        >
          Swap ↔
        </button>
        <label>
          <span>Right object</span>
          <select value={rightSlug} onChange={(event) => setRightSlug(event.target.value)}>
            {records.map((record) => <option key={record.slug} value={record.slug}>{record.shortTitle} · {record.date}</option>)}
          </select>
        </label>
      </div>

      <div className="compare-workbench__stage">
        {[left, right].map((record) => (
          <figure key={record.slug}>
            <div className="compare-workbench__image">
              <img
                src={assetPath(`/maps/${record.image}`)}
                width={record.width}
                height={record.height}
                style={{ objectPosition: record.objectPosition }}
                alt={record.alt}
                loading="lazy"
              />
            </div>
            <figcaption>
              <span>{record.date} · {record.method}</span>
              <strong>{record.shortTitle}</strong>
              <p>{record.summary}</p>
              <a href={sitePath(`/archive/${record.slug}/`)}>Open record →</a>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="compare-workbench__note">
        Visual comparison only. Objects are shown at fitted sizes and are not georeferenced,
        rescaled to a shared denominator, or claimed to represent the same geographic extent.
      </p>
    </div>
  );
}
