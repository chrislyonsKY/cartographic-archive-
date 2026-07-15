/* eslint-disable @next/next/no-img-element -- The archive serves locally optimized, dimensioned WebP derivatives. */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { eraById, getAdjacentRecords, getRecord, records } from "@/lib/archive";
import { assetPath, sitePath } from "@/lib/paths";

export const dynamicParams = false;

export function generateStaticParams() {
  return records.map((record) => ({ slug: record.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const record = getRecord(slug);
  if (!record) return {};

  return {
    title: record.shortTitle,
    description: record.summary,
    alternates: {
      canonical: `https://chrislyonsky.github.io/cartographic-archive-/archive/${record.slug}/`,
    },
  };
}

export default async function RecordPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const record = getRecord(slug);
  if (!record) notFound();

  const era = eraById.get(record.era);
  const { previous, next } = getAdjacentRecords(record.slug);

  return (
    <>
      <a className="skip-link" href="#record-main">Skip to record</a>
      <SiteHeader />
      <main id="record-main" className="record-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href={sitePath("/")}>Home</a><span aria-hidden="true">/</span>
          <a href={sitePath("/#archive")}>Archive</a><span aria-hidden="true">/</span>
          <span aria-current="page">{record.shortTitle}</span>
        </nav>

        <header className="record-page__header">
          <div>
            <p className="section-kicker">Record {String(records.indexOf(record) + 1).padStart(2, "0")} / {records.length}</p>
            <h1>{record.title}</h1>
          </div>
          <div className="record-page__identity">
            <span>{era?.label} · {era?.period}</span>
            <strong>{record.objectName}</strong>
            <p>{record.date} · {record.maker}</p>
          </div>
        </header>

        <figure className="record-page__figure">
          <div>
            <img
              src={assetPath(`/maps/${record.image}`)}
              width={record.width}
              height={record.height}
              style={{ objectPosition: record.objectPosition }}
              alt={record.alt}
            />
          </div>
          <figcaption>
            <span>{record.sourceLabel}</span>
            <a href={record.imageRecord} target="_blank" rel="noreferrer">Open canonical image record ↗</a>
          </figcaption>
        </figure>

        <div className="record-page__content">
          <article>
            <section aria-labelledby="overview-heading">
              <p className="record-section-label">Overview</p>
              <h2 id="overview-heading">{record.summary}</h2>
              <p>{record.significance}</p>
            </section>
            <section aria-labelledby="reading-heading">
              <p className="record-section-label">How to read it</p>
              <h2 id="reading-heading">Look for the choices behind the image.</h2>
              <p>{record.reading}</p>
            </section>
          </article>

          <aside aria-label="Catalogue information">
            <h2>Catalogue record</h2>
            <dl className="catalogue-list">
              <div><dt>Object</dt><dd>{record.objectName}</dd></div>
              <div><dt>Date</dt><dd>{record.date}</dd></div>
              <div><dt>Maker</dt><dd>{record.maker}</dd></div>
              <div><dt>Place</dt><dd>{record.place}</dd></div>
              <div><dt>Method</dt><dd>{record.method}</dd></div>
              <div><dt>Holding</dt><dd>{record.holding}</dd></div>
              <div><dt>Image rights</dt><dd>{record.rights}</dd></div>
            </dl>
            <div className="record-page__source-links">
              <a href={record.imageRecord} target="_blank" rel="noreferrer">Image record ↗</a>
              {record.collectionRecord && (
                <a href={record.collectionRecord} target="_blank" rel="noreferrer">Collection record ↗</a>
              )}
            </div>
          </aside>
        </div>

        <section className="citation-block" aria-labelledby="citation-heading">
          <p className="record-section-label">Suggested citation</p>
          <h2 id="citation-heading">Reference this object</h2>
          <blockquote>{record.citation} Accessed through The Cartographic Archive.</blockquote>
        </section>

        <nav className="record-pagination" aria-label="Adjacent records">
          {previous && (
            <a href={sitePath(`/archive/${previous.slug}/`)}>
              <span>← Previous</span><strong>{previous.shortTitle}</strong>
            </a>
          )}
          {next && (
            <a href={sitePath(`/archive/${next.slug}/`)}>
              <span>Next →</span><strong>{next.shortTitle}</strong>
            </a>
          )}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
