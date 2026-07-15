"use client";

/* eslint-disable @next/next/no-img-element -- Local WebP derivatives are pre-sized and served directly. */

import type { PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ArchiveRecord } from "@/lib/archive";
import { assetPath, sitePath } from "@/lib/paths";

type Point = { x: number; y: number };

export function MapViewer({
  record,
  records,
  onClose,
  onSelect,
}: {
  record: ArchiveRecord;
  records: ArchiveRecord[];
  onClose: () => void;
  onSelect: (record: ArchiveRecord) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const dragOrigin = useRef<Point | null>(null);
  const pointerOrigin = useRef<Point | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
  const [showDetails, setShowDetails] = useState(true);

  const index = records.findIndex((candidate) => candidate.slug === record.slug);
  const previous = records[(index - 1 + records.length) % records.length];
  const next = records[(index + 1) % records.length];

  const selectRecord = useCallback((nextRecord: ArchiveRecord) => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    onSelect(nextRecord);
  }, [onSelect]);

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
      previousFocus.current?.focus();
    };
  }, []);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") selectRecord(previous);
      if (event.key === "ArrowRight") selectRecord(next);
      if (event.key === "+" || event.key === "=") setZoom((value) => Math.min(4, value + 0.25));
      if (event.key === "-") setZoom((value) => Math.max(1, value - 0.25));
      if (event.key === "0") {
        setZoom(1);
        setOffset({ x: 0, y: 0 });
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, previous, selectRecord]);

  function changeZoom(nextZoom: number) {
    const constrained = Math.min(4, Math.max(1, nextZoom));
    setZoom(constrained);
    if (constrained === 1) setOffset({ x: 0, y: 0 });
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (zoom === 1 || (event.target as HTMLElement).closest("button, a")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointerOrigin.current = { x: event.clientX, y: event.clientY };
    dragOrigin.current = offset;
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!pointerOrigin.current || !dragOrigin.current) return;
    setOffset({
      x: dragOrigin.current.x + event.clientX - pointerOrigin.current.x,
      y: dragOrigin.current.y + event.clientY - pointerOrigin.current.y,
    });
  }

  function endDrag() {
    pointerOrigin.current = null;
    dragOrigin.current = null;
  }

  function handleWheel(event: ReactWheelEvent<HTMLDivElement>) {
    event.preventDefault();
    changeZoom(zoom + (event.deltaY < 0 ? 0.25 : -0.25));
  }

  return (
    <dialog
      ref={dialogRef}
      className="map-dialog"
      aria-labelledby="viewer-title"
      aria-describedby="viewer-instructions"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="map-dialog__bar">
        <div className="min-w-0">
          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-paper/50">
            Record {String(index + 1).padStart(2, "0")} / {records.length}
          </span>
          <h2 id="viewer-title" className="truncate font-serif text-lg text-paper sm:text-xl">
            {record.objectName}
          </h2>
        </div>
        <button className="viewer-button" type="button" onClick={onClose} aria-label="Close archival viewer">
          Close <span aria-hidden="true">×</span>
        </button>
      </div>

      <div className={`map-dialog__layout ${showDetails ? "has-details" : ""}`}>
        <div
          className={`map-dialog__canvas ${zoom > 1 ? "is-zoomed" : ""}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onWheel={handleWheel}
        >
          <img
            src={assetPath(`/maps/${record.image}`)}
            width={record.width}
            height={record.height}
            alt={record.alt}
            draggable={false}
            style={{
              objectPosition: record.objectPosition,
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
            }}
          />
          <p id="viewer-instructions" className="sr-only">
            Use the plus and minus buttons or mouse wheel to zoom. Drag a zoomed map to pan.
            Use left and right arrow keys to move between records. Press Escape to close.
          </p>

          <div className="map-dialog__controls" aria-label="Image controls">
            <button type="button" onClick={() => changeZoom(zoom - 0.25)} disabled={zoom === 1} aria-label="Zoom out">−</button>
            <output aria-live="polite">{Math.round(zoom * 100)}%</output>
            <button type="button" onClick={() => changeZoom(zoom + 0.25)} disabled={zoom === 4} aria-label="Zoom in">+</button>
            <button type="button" onClick={() => changeZoom(1)}>Fit</button>
          </div>

          <button
            type="button"
            className="map-dialog__previous"
            onClick={() => selectRecord(previous)}
            aria-label={`Previous map: ${previous.shortTitle}`}
          >
            ←
          </button>
          <button
            type="button"
            className="map-dialog__next"
            onClick={() => selectRecord(next)}
            aria-label={`Next map: ${next.shortTitle}`}
          >
            →
          </button>
        </div>

        <aside className="map-dialog__details" aria-label="Object information">
          <button
            type="button"
            className="map-dialog__details-toggle"
            onClick={() => setShowDetails(false)}
          >
            Hide record →
          </button>
          <p className="record-kicker">{record.date} · {record.place}</p>
          <h3>{record.title}</h3>
          <p>{record.summary}</p>
          <dl>
            <div><dt>Maker</dt><dd>{record.maker}</dd></div>
            <div><dt>Method</dt><dd>{record.method}</dd></div>
            <div><dt>Holding</dt><dd>{record.holding}</dd></div>
            <div><dt>Rights</dt><dd>{record.rights}</dd></div>
          </dl>
          <a className="primary-link" href={sitePath(`/archive/${record.slug}/`)}>
            Read the full record <span aria-hidden="true">→</span>
          </a>
        </aside>

        {!showDetails && (
          <button
            type="button"
            className="map-dialog__show-details"
            onClick={() => setShowDetails(true)}
          >
            Record details
          </button>
        )}
      </div>
    </dialog>
  );
}
