/* eslint-disable @next/next/no-img-element -- The archive serves locally optimized, dimensioned WebP derivatives. */

import { ArchiveExplorer } from "@/components/archive-explorer";
import { CompareWorkbench } from "@/components/compare-workbench";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { eras, records, recordsForEra } from "@/lib/archive";
import { assetPath, sitePath } from "@/lib/paths";

const featured = records.find((record) => record.slug === "waldseemuller-1507") ?? records[0];

const methods = [
  {
    number: "01",
    title: "Abstraction",
    body: "A map begins by omitting. Scale, symbols, orientation, and classification decide what the reader can see.",
  },
  {
    number: "02",
    title: "Reproduction",
    body: "Clay, manuscript copying, print, photography, and digital tiles each changed who could encounter and revise a map.",
  },
  {
    number: "03",
    title: "Measurement",
    body: "Survey instruments, coordinate systems, sensors, and standards made observations comparable across space and time.",
  },
  {
    number: "04",
    title: "Computation",
    body: "GIS separates geometry from attributes so a map can be queried, combined, modeled, and continuously updated.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div id="top" />
      <SiteHeader />

      <main id="main-content">
        <section className="hero-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="section-kicker">Digital exhibition · 13 primary objects</p>
            <h1 id="hero-title">How maps became systems.</h1>
            <p className="hero-deck">
              A source-led history of cartography—from measured fields and manuscript worlds
              to national surveys, satellite pixels, and modern GIS.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="button button--primary" href="#archive">Browse the archive</a>
              <a className="button button--secondary" href={sitePath("/methodology/")}>Read the methodology</a>
            </div>
          </div>

          <figure className="hero-object">
            <div className="hero-object__image">
              <img
                src={assetPath(`/maps/${featured.image}`)}
                width={featured.width}
                height={featured.height}
                style={{ objectPosition: featured.objectPosition }}
                alt={featured.alt}
                fetchPriority="high"
              />
            </div>
            <figcaption>
              <div>
                <span>Featured object · {featured.date}</span>
                <strong>{featured.objectName}</strong>
              </div>
              <a href={sitePath(`/archive/${featured.slug}/`)}>View record →</a>
            </figcaption>
          </figure>
        </section>

        <section className="exhibition-intro" aria-labelledby="introduction-title">
          <div>
            <p className="section-kicker section-kicker--dark">About the exhibition</p>
            <h2 id="introduction-title">A map is never only a picture.</h2>
          </div>
          <div className="exhibition-intro__copy">
            <p>
              Every map is a set of decisions: what to measure, what to omit, where to place
              the center, and which relationships deserve a symbol. Those decisions make maps
              useful—and give them consequences.
            </p>
            <p>
              This exhibition follows a small group of publicly accessible objects. It treats
              them as evidence of changing practices rather than as a complete or linear canon.
            </p>
            <dl className="exhibition-facts">
              <div><dt>{records.length}</dt><dd>Archive records</dd></div>
              <div><dt>{eras.length}</dt><dd>Historical eras</dd></div>
              <div><dt>4,500+</dt><dd>Years represented</dd></div>
            </dl>
          </div>
        </section>

        <section id="chronology" className="chronology section-shell" aria-labelledby="chronology-title">
          <header className="section-heading">
            <div>
              <p className="section-kicker">Chronology</p>
              <h2 id="chronology-title">Five changes in what a map could be</h2>
            </div>
            <p>
              The boundaries are editorial rather than absolute. Traditions overlap, old media
              persist, and techniques move unevenly between places.
            </p>
          </header>

          <ol className="era-list">
            {eras.map((era) => {
              const eraRecords = recordsForEra(era.id);
              const representative = eraRecords[0];
              return (
                <li key={era.id}>
                  <div className="era-list__number">{era.number}</div>
                  <div className="era-list__copy">
                    <span>{era.period} · {eraRecords.length} objects</span>
                    <h3>{era.title}</h3>
                    <p>{era.thesis}</p>
                    <a href={`#archive`} aria-label={`Browse ${era.label} records`}>Browse this era ↓</a>
                  </div>
                  <div className="era-list__image">
                    <img
                      src={assetPath(`/maps/${representative.image}`)}
                      width={representative.width}
                      height={representative.height}
                      style={{ objectPosition: representative.objectPosition }}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="methods section-shell" aria-labelledby="methods-title">
          <header className="section-heading section-heading--light">
            <div>
              <p className="section-kicker section-kicker--dark">Reading maps</p>
              <h2 id="methods-title">Four recurring operations</h2>
            </div>
            <p>
              Technologies change, but these operations recur across the archive. They offer a
              practical way to compare objects produced centuries apart.
            </p>
          </header>
          <ol className="method-grid">
            {methods.map((method) => (
              <li key={method.number}>
                <span>{method.number}</span>
                <h3>{method.title}</h3>
                <p>{method.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="archive" className="archive-section section-shell" aria-labelledby="archive-title">
          <header className="section-heading section-heading--light">
            <div>
              <p className="section-kicker section-kicker--dark">Object archive</p>
              <h2 id="archive-title">Inspect the records</h2>
            </div>
            <p>
              Search by maker, place, or method. Every record includes a full image, interpretive
              note, source link, rights statement, and stable detail page.
            </p>
          </header>
          <ArchiveExplorer records={records} eras={eras} />
        </section>

        <section id="compare" className="compare-section section-shell" aria-labelledby="compare-title">
          <header className="section-heading">
            <div>
              <p className="section-kicker">Comparison desk</p>
              <h2 id="compare-title">Put two objects in conversation</h2>
            </div>
            <p>
              Choose any two records for a side-by-side visual study. The tool deliberately avoids
              false alignment: these are historical objects, not interchangeable GIS layers.
            </p>
          </header>
          <CompareWorkbench records={records} />
        </section>

        <section className="closing-note section-shell" aria-labelledby="closing-title">
          <p className="section-kicker section-kicker--dark">Scope & evidence</p>
          <div>
            <h2 id="closing-title">Built as an exhibition, documented as an archive.</h2>
            <div>
              <p>
                The selected objects are locally preserved as optimized derivatives so the
                exhibition does not depend on fragile image hotlinks. Canonical collection and
                image records remain linked from every entry.
              </p>
              <a className="primary-link primary-link--dark" href={sitePath("/methodology/")}>
                Review sources, rights, and editorial method <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
