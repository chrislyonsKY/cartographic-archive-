import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { records } from "@/lib/archive";
import { sitePath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Sources & Methodology",
  description: "Editorial scope, source records, image rights, and technical methodology for The Cartographic Archive.",
  alternates: {
    canonical: "https://chrislyonsky.github.io/cartographic-archive-/methodology/",
  },
};

const principles = [
  ["Primary objects first", "Interpretation begins with the map, its maker, production method, and holding record rather than a generalized visual motif."],
  ["Claims stay bounded", "Short essays distinguish what an image shows from broader historical significance and avoid presenting one object as an entire tradition."],
  ["Provenance remains visible", "Every entry retains a canonical image or collection link, a source label, and the rights statement attached to the displayed reproduction."],
  ["The interface is honest", "Comparison tools do not claim geographic alignment or GIS analysis where none exists. Locally stored images are derivatives for access and performance."],
];

export default function MethodologyPage() {
  return (
    <>
      <a className="skip-link" href="#methodology-main">Skip to methodology</a>
      <SiteHeader />
      <main id="methodology-main" className="methodology-page">
        <header className="methodology-hero">
          <p className="section-kicker">Sources & methodology</p>
          <h1>A transparent exhibition record.</h1>
          <p>
            This page documents what was selected, how the objects are described, where the
            displayed images came from, and what this archive does not claim to be.
          </p>
        </header>

        <section className="methodology-section" aria-labelledby="scope-title">
          <div>
            <p className="record-section-label">01 / Scope</p>
            <h2 id="scope-title">A teaching collection, not a universal canon</h2>
          </div>
          <div className="prose-column">
            <p>
              Thirteen objects cannot represent the full history of cartography. The selection
              is designed to make changes in medium, circulation, measurement, and computation
              legible through concrete examples.
            </p>
            <p>
              Dates and era boundaries are organizational aids. Cartographic practices overlap,
              coexist, and travel between cultures; new technologies rarely replace older ones
              all at once.
            </p>
          </div>
        </section>

        <section className="methodology-section" aria-labelledby="principles-title">
          <div>
            <p className="record-section-label">02 / Editorial principles</p>
            <h2 id="principles-title">How records are written</h2>
          </div>
          <ol className="principles-list">
            {principles.map(([title, body], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="source-register" aria-labelledby="register-title">
          <div className="source-register__heading">
            <div>
              <p className="record-section-label">03 / Source register</p>
              <h2 id="register-title">Objects and image records</h2>
            </div>
            <p>{records.length} records · all source URLs use HTTPS</p>
          </div>
          <div className="source-table-wrap">
            <table>
              <thead><tr><th>Object</th><th>Date</th><th>Source</th><th>Rights</th></tr></thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.slug}>
                    <th scope="row"><a href={sitePath(`/archive/${record.slug}/`)}>{record.shortTitle}</a></th>
                    <td>{record.date}</td>
                    <td><a href={record.collectionRecord ?? record.imageRecord} target="_blank" rel="noreferrer">{record.sourceLabel} ↗</a></td>
                    <td>{record.rights}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="methodology-section" aria-labelledby="technical-title">
          <div>
            <p className="record-section-label">04 / Technical record</p>
            <h2 id="technical-title">Preservation and delivery</h2>
          </div>
          <div className="prose-column">
            <p>
              Display images are locally stored WebP derivatives of the credited public files.
              Width and height are recorded in the content model to prevent layout shift, and
              canonical records remain the authority for provenance and reuse terms.
            </p>
            <p>
              The site is statically exportable, keyboard navigable, responsive, and usable with
              reduced motion. Automated checks validate unique slugs, complete metadata, secure
              source URLs, image dimensions, and the presence of every local asset.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
