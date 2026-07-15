"use client";

/* eslint-disable @next/next/no-img-element -- Local WebP derivatives are pre-sized and served directly. */

import { useMemo, useState } from "react";
import type { ArchiveEra, ArchiveRecord, EraId } from "@/lib/archive";
import { assetPath, sitePath } from "@/lib/paths";
import { MapViewer } from "@/components/map-viewer";

type Layout = "grid" | "index";
type Sort = "chronological" | "recent" | "title";

export function ArchiveExplorer({ records, eras }: { records: ArchiveRecord[]; eras: ArchiveEra[] }) {
  const [query, setQuery] = useState("");
  const [era, setEra] = useState<"all" | EraId>("all");
  const [method, setMethod] = useState("all");
  const [sort, setSort] = useState<Sort>("chronological");
  const [layout, setLayout] = useState<Layout>("grid");
  const [selected, setSelected] = useState<ArchiveRecord | null>(null);

  const methods = useMemo(() => [...new Set(records.map((record) => record.method))].sort(), [records]);

  const visible = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = records.filter((record) => {
      const searchable = [
        record.title,
        record.objectName,
        record.maker,
        record.place,
        record.method,
        ...record.keywords,
      ].join(" ").toLowerCase();

      return (
        (!normalized || searchable.includes(normalized)) &&
        (era === "all" || record.era === era) &&
        (method === "all" || record.method === method)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sort === "recent") return b.sortYear - a.sortYear;
      if (sort === "title") return a.shortTitle.localeCompare(b.shortTitle);
      return a.sortYear - b.sortYear;
    });
  }, [era, method, query, records, sort]);

  return (
    <div>
      <div className="archive-controls" role="search" aria-label="Filter the archive">
        <label className="archive-search">
          <span>Search the collection</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Title, maker, place, method…"
          />
        </label>
        <label>
          <span>Era</span>
          <select value={era} onChange={(event) => setEra(event.target.value as "all" | EraId)}>
            <option value="all">All eras</option>
            {eras.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
        <label>
          <span>Method</span>
          <select value={method} onChange={(event) => setMethod(event.target.value)}>
            <option value="all">All methods</option>
            {methods.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label>
          <span>Sort</span>
          <select value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
            <option value="chronological">Oldest first</option>
            <option value="recent">Newest first</option>
            <option value="title">Title A–Z</option>
          </select>
        </label>
      </div>

      <div className="archive-toolbar">
        <p aria-live="polite">
          <strong>{String(visible.length).padStart(2, "0")}</strong> of {records.length} records
        </p>
        <div className="layout-switch" aria-label="Archive layout">
          <button type="button" className={layout === "grid" ? "is-active" : ""} onClick={() => setLayout("grid")} aria-pressed={layout === "grid"}>Grid</button>
          <button type="button" className={layout === "index" ? "is-active" : ""} onClick={() => setLayout("index")} aria-pressed={layout === "index"}>Index</button>
        </div>
      </div>

      {visible.length > 0 ? (
        <div className={layout === "grid" ? "record-grid" : "record-index"}>
          {visible.map((record, index) => {
            const recordEra = eras.find((item) => item.id === record.era);
            return (
              <article className="record-card" key={record.slug}>
                <button
                  type="button"
                  className="record-card__image"
                  onClick={() => setSelected(record)}
                  aria-label={`Open ${record.shortTitle} in the image viewer`}
                >
                  <img
                    src={assetPath(`/maps/${record.image}`)}
                    width={record.width}
                    height={record.height}
                    style={{ objectPosition: record.objectPosition }}
                    alt={record.alt}
                    loading={index < 4 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <span className="record-card__zoom" aria-hidden="true">View image +</span>
                </button>
                <div className="record-card__body">
                  <div className="record-card__meta">
                    <span>{recordEra?.number} / {recordEra?.label}</span>
                    <time>{record.date}</time>
                  </div>
                  <h3><a href={sitePath(`/archive/${record.slug}/`)}>{record.shortTitle}</a></h3>
                  <p>{record.objectName}</p>
                  <span className="record-card__method">{record.method}</span>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="archive-empty">
          <h3>No records match these filters.</h3>
          <button type="button" onClick={() => { setQuery(""); setEra("all"); setMethod("all"); }}>Clear filters</button>
        </div>
      )}

      {selected && (
        <MapViewer
          record={selected}
          records={records}
          onClose={() => setSelected(null)}
          onSelect={setSelected}
        />
      )}
    </div>
  );
}
