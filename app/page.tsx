"use client";

/* eslint-disable @next/next/no-img-element -- Map scans are pre-optimized local WebP assets served directly by Vite. */

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const mapAsset = (file: string) => `${assetBasePath}/maps/${file}`;

const HERO_MAP = mapAsset("blaeu-1649.webp");
const MERCATOR_MAP = mapAsset("mercator-1569.webp");
const BLUE_MARBLE = mapAsset("blue-marble-2002.webp");

type Exhibit = {
  id: string;
  title: string;
  date: string;
  maker: string;
  image: string;
  alt: string;
  summary: string;
  significance: string;
  imageRecord: string;
  collectionRecord?: string;
  sourceLabel: string;
  rights: string;
  position?: string;
};

type Chapter = {
  id: string;
  number: string;
  navLabel: string;
  period: string;
  title: string;
  kicker: string;
  introduction: string;
  exhibits: Exhibit[];
};

const chapters: Chapter[] = [
  {
    id: "origins",
    number: "01",
    navLabel: "Origins",
    period: "c. 2500 BCE — 500 CE",
    title: "Before the compass",
    kicker: "Cosmology, memory, route",
    introduction:
      "The earliest surviving maps did not attempt a neutral picture of the planet. They organized lived territory, sacred order, roads, and power into forms that people could carry and read.",
    exhibits: [
      {
        id: "ga-sur",
        title: "Land measured between hills",
        date: "c. 2500 BCE",
        maker: "Unknown Sumerian surveyor; diagram by Carlo Denis",
        image: mapAsset("ga-sur.webp"),
        alt: "Published explanatory drawing of the ancient Ga-Sur clay tablet map",
        summary:
          "A published drawing of the Ga-Sur tablet shows a river valley, hills, and measured land. South is placed at the top rather than following a modern north-up convention.",
        significance:
          "Among the earliest surviving topographic maps, it demonstrates that practical land measurement preceded the global world map by millennia.",
        imageRecord: "https://commons.wikimedia.org/wiki/File:CD-001a-Tablette_de_Ga-Sur.jpg",
        sourceLabel: "Carlo Denis / Wikimedia Commons",
        rights: "CC BY-SA 3.0",
        position: "center center",
      },
      {
        id: "imago-mundi",
        title: "The world pressed into clay",
        date: "c. 700–500 BCE",
        maker: "Unknown Babylonian scribe",
        image: mapAsset("babylonian-world-map.webp"),
        alt: "The Babylonian Map of the World clay tablet, inscribed in cuneiform",
        summary:
          "Babylon sits near the center of a circular world ringed by a ‘bitter river.’ Places known through trade and empire share the tablet with regions imagined beyond the horizon.",
        significance:
          "One of the oldest surviving depictions of the known world, the tablet shows that maps began as both geographic records and cosmological arguments.",
        imageRecord:
          "https://commons.wikimedia.org/wiki/File:Babylonian_Map_of_the_World,_700-500_BC.jpg",
        collectionRecord: "https://www.britishmuseum.org/collection/object/W_1882-0714-509",
        sourceLabel: "British Museum / Wikimedia Commons",
        rights: "CC0 1.0",
        position: "50% 48%",
      },
      {
        id: "peutinger",
        title: "An empire stretched into roads",
        date: "Roman original; medieval copy",
        maker: "Unknown; facsimile published 1887–88",
        image: mapAsset("peutinger-table.webp"),
        alt: "Long horizontal Tabula Peutingeriana road map of the Roman world",
        summary:
          "The Tabula Peutingeriana compresses the Roman road system into an elongated strip. Distance and connection matter more than familiar geographic shape.",
        significance:
          "It behaves like a transit diagram centuries before modern network maps: a navigational system designed around routes, junctions, and destinations.",
        imageRecord: "https://commons.wikimedia.org/wiki/File:TabulaPeutingeriana.jpg",
        sourceLabel: "Wikimedia Commons",
        rights: "Public domain",
        position: "46% center",
      },
    ],
  },
  {
    id: "manuscript",
    number: "02",
    navLabel: "Manuscript",
    period: "600 — 1450",
    title: "Worlds in manuscript",
    kicker: "Scholarship across cultures",
    introduction:
      "Medieval cartography was never a single European tradition. Islamic geographers, monastic workshops, merchants, and navigators combined inherited texts with observation and testimony.",
    exhibits: [
      {
        id: "tabula-rogeriana",
        title: "A world assembled from reports",
        date: "1154; 1929 reconstruction",
        maker: "Muhammad al-Idrisi; Konrad Miller",
        image: mapAsset("tabula-rogeriana.webp"),
        alt: "Al-Idrisi's Tabula Rogeriana world map with Arabic place names",
        summary:
          "Commissioned in Sicily, al-Idrisi’s geography joined Arabic scholarship, classical sources, travelers’ reports, and direct inquiry. South appears at the top of the original orientation.",
        significance:
          "Its systematic regional sections and accompanying text formed one of the most ambitious geographic syntheses of the medieval world.",
        imageRecord: "https://commons.wikimedia.org/wiki/File:TabulaRogeriana.jpg",
        sourceLabel: "Wikimedia Commons",
        rights: "Public domain",
        position: "50% center",
      },
      {
        id: "fra-mauro",
        title: "The inhabited world in gold and ink",
        date: "c. 1450; 1806 copy",
        maker: "Fra Mauro",
        image: mapAsset("fra-mauro.webp"),
        alt: "Circular Fra Mauro world map densely filled with labels and illustrations",
        summary:
          "Fra Mauro’s south-up world map surrounds coastlines and cities with thousands of notes gathered from classical sources and contemporary travel accounts.",
        significance:
          "Created on the threshold of Atlantic expansion, it captures a manuscript world already being revised by commerce and encounter.",
        imageRecord: "https://commons.wikimedia.org/wiki/File:FraMauroDetailedMap.jpg",
        sourceLabel: "British Library copy / Wikimedia Commons",
        rights: "Public domain",
        position: "center center",
      },
    ],
  },
  {
    id: "exploration",
    number: "03",
    navLabel: "Exploration",
    period: "1450 — 1750",
    title: "Print, projection, empire",
    kicker: "The reproducible world",
    introduction:
      "Printing multiplied maps while oceanic navigation remade their outlines. Projection became a practical problem: how could a curved Earth be flattened for measurement, sailing, and persuasion?",
    exhibits: [
      {
        id: "waldseemuller",
        title: "A new name enters the world",
        date: "1507",
        maker: "Martin Waldseemüller",
        image: mapAsset("waldseemuller.webp"),
        alt: "Waldseemüller's twelve-sheet 1507 world map",
        summary:
          "The monumental Universalis Cosmographia labeled the southern portion of the newly charted western landmass ‘America.’ Only one copy is known to survive.",
        significance:
          "The map presented the Western Hemisphere as separate from Asia and materially changed how European readers understood the planet.",
        imageRecord:
          "https://commons.wikimedia.org/wiki/File:Waldseemuller_map,_complete_100%25.jpg",
        collectionRecord:
          "https://www.loc.gov/collections/discovery-and-exploration/articles-and-essays/recognizing-and-naming-america/",
        sourceLabel: "Library of Congress / Wikimedia Commons",
        rights: "Public domain",
        position: "center center",
      },
      {
        id: "mercator",
        title: "A projection for a sailing course",
        date: "1569",
        maker: "Gerardus Mercator",
        image: MERCATOR_MAP,
        alt: "Gerardus Mercator's 1569 world map on his cylindrical projection",
        summary:
          "Mercator’s projection makes a constant compass bearing appear as a straight line. It supports navigation while increasingly enlarging high latitudes toward the poles.",
        significance:
          "Its enduring utility—and its distortion—made projection choice one of cartography’s most visible ethical and technical questions.",
        imageRecord: "https://commons.wikimedia.org/wiki/File:Mercator_1569.png",
        sourceLabel: "Wikimedia Commons",
        rights: "Public domain",
        position: "center center",
      },
      {
        id: "blaeu",
        title: "The atlas as theater",
        date: "1649",
        maker: "Willem Blaeu",
        image: HERO_MAP,
        alt: "Willem Blaeu's decorative 1649 double-hemisphere world map",
        summary:
          "Blaeu’s world map frames geographic knowledge with celestial diagrams, seasonal figures, and richly engraved ornament.",
        significance:
          "The commercial atlas joined science, statecraft, art, and status—turning the mapped world into a collectible object.",
        imageRecord:
          "https://commons.wikimedia.org/wiki/File:Wilhelm_Blaeu_-_Map_of_the_World_1649.jpg",
        sourceLabel: "Wikimedia Commons",
        rights: "Public domain",
        position: "50% 44%",
      },
    ],
  },
  {
    id: "survey",
    number: "04",
    navLabel: "Survey",
    period: "1750 — 1959",
    title: "Measure the nation",
    kicker: "Triangulation, theme, contour",
    introduction:
      "National surveys standardized distance, elevation, and reference systems. Thematic maps used location to explain population and disease; later, aerial photography made measurement repeatable from above.",
    exhibits: [
      {
        id: "snow",
        title: "Plotting an epidemic",
        date: "1854",
        maker: "John Snow",
        image: mapAsset("snow-cholera.webp"),
        alt: "John Snow's map of cholera deaths around the Broad Street pump in London",
        summary:
          "Snow marked cholera deaths as short bars along Soho streets and compared their concentration with public water pumps during the 1854 outbreak.",
        significance:
          "The map did not prove causation by itself, but it helped make a spatial pattern legible and became an enduring model for public-health mapping.",
        imageRecord: "https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg",
        sourceLabel: "Wikimedia Commons",
        rights: "Public domain",
        position: "center center",
      },
      {
        id: "minard",
        title: "Six variables in one devastating line",
        date: "1869",
        maker: "Charles Joseph Minard",
        image: mapAsset("minard-1869.webp"),
        alt: "Charles Minard's flow map of Napoleon's 1812 Russian campaign",
        summary:
          "Minard combined direction, position, army size, distance, temperature, and time in a single graphic account of Napoleon’s Russian campaign.",
        significance:
          "The work demonstrates that a map can be an analytical narrative—not simply a depiction of terrain.",
        imageRecord: "https://commons.wikimedia.org/wiki/File:Minard.png",
        sourceLabel: "Wikimedia Commons",
        rights: "Public domain",
        position: "center center",
      },
      {
        id: "usgs-topographic",
        title: "Contour lines standardize the land",
        date: "1899; reprinted 1906",
        maker: "U.S. Geological Survey",
        image: mapAsset("helena-1899.webp"),
        alt: "U.S. Geological Survey topographic map of Helena, Montana, published in 1899",
        summary:
          "This USGS edition records Helena’s streets, rail lines, drainage, and relief through a standardized topographic sheet and contour vocabulary.",
        significance:
          "Systematic national map series transformed field surveys into comparable records that could be revised, indexed, and used across agencies.",
        imageRecord: "https://commons.wikimedia.org/wiki/File:Map_of_Helena,_Montana_(1899).jpg",
        collectionRecord:
          "https://pubs.usgs.gov/gip/topomapping/topo.html",
        sourceLabel: "U.S. Geological Survey / Wikimedia Commons",
        rights: "U.S. government public domain",
        position: "center center",
      },
    ],
  },
  {
    id: "digital",
    number: "05",
    navLabel: "Digital",
    period: "1960 — today",
    title: "The map becomes a system",
    kicker: "Database, sensor, network",
    introduction:
      "Modern GIS separates geographic features into layers, links them to attributes, and turns the map into a queryable model. Satellites and connected communities keep that model in motion.",
    exhibits: [
      {
        id: "landsat",
        title: "Earth becomes a stream of pixels",
        date: "25 July 1972",
        maker: "NASA / U.S. Geological Survey",
        image: mapAsset("landsat-dallas-1972.webp"),
        alt: "False-color first-light Landsat 1 image over Dallas–Fort Worth",
        summary:
          "The first image in the Landsat archive recorded Dallas–Fort Worth at 60 meters per pixel. Vegetation appears red; urban and rocky surfaces appear gray or white.",
        significance:
          "Repeat orbital observation made land change measurable across decades and helped bind remote sensing to digital mapping.",
        imageRecord: "https://www.usgs.gov/landsat-missions/landsat-1",
        collectionRecord: "https://science.nasa.gov/mission/landsat/",
        sourceLabel: "NASA / U.S. Geological Survey",
        rights: "U.S. government public domain",
        position: "center center",
      },
      {
        id: "blue-marble",
        title: "A global mosaic, assembled by data",
        date: "2002",
        maker: "NASA Earth Observatory",
        image: BLUE_MARBLE,
        alt: "NASA Blue Marble 2002 composite of the Western Hemisphere",
        summary:
          "NASA combined months of satellite observations of land, ocean, sea ice, cloud, and elevation into a seamless true-color global mosaic.",
        significance:
          "The image is both map and dataset: a visual product generated through compositing, classification, and spatial alignment.",
        imageRecord:
          "https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/",
        sourceLabel: "NASA Earth Observatory",
        rights: "NASA imagery; freely available for public use",
        position: "center center",
      },
    ],
  },
];

const navItems = chapters.map(({ id, navLabel, number }) => ({ id, label: navLabel, number }));
const allExhibits = chapters.flatMap((chapter) => chapter.exhibits);
const chapterStartIndexes = chapters.map((_, index) =>
  chapters.slice(0, index).reduce((total, chapter) => total + chapter.exhibits.length, 0),
);

const gisMilestones = [
  { year: "1963", title: "Canada Geographic Information System", body: "The first modern operational GIS is developed to inventory and analyze Canadian land capability." },
  { year: "1972", title: "Landsat 1", body: "Systematic multispectral Earth observation begins a continuous global record of land change." },
  { year: "1980s", title: "Desktop spatial analysis", body: "Topology, raster processing, and linked attribute tables move from specialist mainframes toward workstations." },
  { year: "1990s", title: "GPS and the web", body: "Positioning and networked map services connect field measurement, databases, and public distribution." },
  { year: "2004", title: "OpenStreetMap", body: "A global volunteer community begins building a reusable, openly licensed geographic database." },
  { year: "Today", title: "A living spatial model", body: "Cloud platforms, sensors, drones, and real-time feeds let maps respond as conditions change." },
];

function Arrow({ down = false }: { down?: boolean }) {
  return <span aria-hidden="true" className={down ? "arrow arrow--down" : "arrow"}>{down ? "↓" : "↗"}</span>;
}

function ExhibitCard({ exhibit, onOpen, index }: { exhibit: Exhibit; onOpen: (exhibit: Exhibit) => void; index: number }) {
  return (
    <article className="exhibit-card group overflow-hidden">
      <button
        className="exhibit-card__image relative block w-full overflow-hidden text-left"
        type="button"
        onClick={() => onOpen(exhibit)}
        aria-label={`Open details for ${exhibit.title}`}
        aria-haspopup="dialog"
      >
        <img className="h-full w-full object-cover transition-transform duration-700 motion-reduce:transition-none" src={exhibit.image} alt={exhibit.alt} loading="lazy" decoding="async" style={{ objectPosition: exhibit.position }} />
        <span className="exhibit-card__open"><i aria-hidden="true">＋</i> View map</span>
        <span className="exhibit-card__index">{String(index + 1).padStart(2, "0")}</span>
      </button>
      <div className="exhibit-card__body flex flex-col">
        <div className="exhibit-card__meta"><span>{exhibit.date}</span><span>{exhibit.maker}</span></div>
        <h3>{exhibit.title}</h3>
        <p>{exhibit.summary}</p>
        <button className="card-link" type="button" onClick={() => onOpen(exhibit)}>
          Read the object story <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  );
}

function ChapterSection({ chapter, onOpen, startIndex }: { chapter: Chapter; onOpen: (exhibit: Exhibit) => void; startIndex: number }) {
  return (
    <section className={`chapter chapter--${chapter.number}`} id={chapter.id} aria-labelledby={`${chapter.id}-title`}>
      <div className="chapter__topline flex items-center">
        <span>{chapter.number} / {chapter.navLabel}</span>
        <i />
        <span>{chapter.period}</span>
      </div>
      <header className="chapter__header">
        <p>{chapter.kicker}</p>
        <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
        <div className="chapter__intro"><span aria-hidden="true">{chapter.number}</span><p>{chapter.introduction}</p></div>
      </header>
      <div className={`exhibit-grid exhibit-grid--${chapter.exhibits.length} grid`}>
        {chapter.exhibits.map((exhibit, index) => (
          <ExhibitCard key={exhibit.id} exhibit={exhibit} onOpen={onOpen} index={startIndex + index} />
        ))}
      </div>
      {chapter.id === "digital" ? <GISMilestones /> : null}
    </section>
  );
}

function GISMilestones() {
  return (
    <div className="gis-rail grid" aria-labelledby="gis-rail-title">
      <div className="gis-rail__intro">
        <p className="eyebrow">From document to database</p>
        <h3 id="gis-rail-title">Six turns in the digital map</h3>
        <p>GIS did not replace cartography. It changed the map from a finished sheet into an analytical environment.</p>
      </div>
      <ol>
        {gisMilestones.map((item) => (
          <li key={item.year}>
            <time>{item.year}</time>
            <div><h4>{item.title}</h4><p>{item.body}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("origins");
  const [selected, setSelected] = useState<Exhibit | null>(null);
  const [comparison, setComparison] = useState(52);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openExhibit = (exhibit: Exhibit) => {
    returnFocus.current = document.activeElement as HTMLElement;
    setSelected(exhibit);
  };

  const closeExhibit = () => {
    setSelected(null);
    requestAnimationFrame(() => returnFocus.current?.focus());
  };

  useEffect(() => {
    const updateProgress = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60%", threshold: [0, 0.15, 0.4] },
    );
    chapters.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeExhibit();
    };
    window.addEventListener("keydown", onKeyDown);
    requestAnimationFrame(() => document.getElementById("exhibit-close")?.focus());
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <main id="top" className="min-h-screen overflow-x-clip bg-ink text-paper font-sans antialiased">
      <a className="skip-link" href="#journey">Skip to the history</a>

      <header className="site-header flex items-center justify-between" aria-label="Primary navigation">
        <a className="wordmark" href="#top" aria-label="The Cartographic Archive, home">
          <span className="wordmark__mark" aria-hidden="true">✣</span>
          The Cartographic Archive
        </a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="primary-menu" onClick={() => setMenuOpen((value) => !value)}>
          <span>{menuOpen ? "Close" : "Index"}</span><span aria-hidden="true">{menuOpen ? "×" : "≡"}</span>
        </button>
        <nav id="primary-menu" className={menuOpen ? "primary-nav is-open items-stretch" : "primary-nav items-stretch"}>
          {navItems.map(({ id, label, number }) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? "is-active" : ""} aria-current={activeSection === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>
              <span>{number}</span>{label}
            </a>
          ))}
        </nav>
      </header>

      <aside className="scroll-rail" aria-hidden="true"><span>Scroll to explore</span><i><b style={{ height: `${progress}%` }} /></i></aside>

      <section className="hero relative isolate min-h-svh overflow-hidden" aria-labelledby="hero-title">
        <img className="hero__map" src={HERO_MAP} alt="Detail from Willem Blaeu's richly engraved 1649 world map" fetchPriority="high" />
        <div className="hero__shade" />
        <div className="coordinate-grid" aria-hidden="true" />
        <div className="contours" aria-hidden="true"><span /><span /><span /><span /><span /></div>
        <div className="map-scale" aria-hidden="true"><span>30°</span><span>20°</span><span>10°</span><span>0°</span><span>10°</span><span>20°</span><span>30°</span></div>
        <p className="hero__coordinates" aria-hidden="true">41° 54′ N / 12° 29′ E</p>

        <div className="hero__content relative">
          <p className="eyebrow">An illustrated history of cartography</p>
          <h1 id="hero-title" aria-label="Nearly five millennia of seeing the world">
            Nearly five millennia<br aria-hidden="true" />of seeing the world
          </h1>
          <p className="hero__lede">From clay tablets to satellite layers, every map reveals how people measured, imagined, and shaped the world.</p>
          <a className="text-link hero__cta" href="#journey">Begin the journey <Arrow down /></a>
        </div>

        <a className="hero__chapter" href="#origins">
          <span className="hero__number">01</span>
          <span className="hero__chapter-copy"><small>Origins</small><strong>Before the compass</strong><em>c. 2500 BCE — 500 CE</em></span>
          <Arrow down />
        </a>
      </section>

      <section className="prologue relative" id="journey" aria-labelledby="prologue-title">
        <div className="section-label"><span>Prologue</span><i /><span>What maps remember</span></div>
        <div className="prologue__grid">
          <h2 id="prologue-title">A map is never<br />only geography.</h2>
          <div className="prologue__copy">
            <p>It is an argument about what matters: which roads are named, which borders are fixed, what is measured, and what remains beyond the edge.</p>
            <p>This archive follows cartography as a changing technology of memory—from cosmological diagrams and nautical charts to spatial databases, remote sensing, and maps that update in real time.</p>
          </div>
          <dl className="prologue__facts">
            <div><dt>5</dt><dd>historical eras</dd></div>
            <div><dt>13</dt><dd>landmark maps</dd></div>
            <div><dt>1</dt><dd>continuous human impulse</dd></div>
          </dl>
        </div>
      </section>

      {chapters.map((chapter, index) => (
        <ChapterSection
          key={chapter.id}
          chapter={chapter}
          onOpen={openExhibit}
          startIndex={chapterStartIndexes[index]}
        />
      ))}

      <section className="comparison" aria-labelledby="comparison-title">
        <div className="comparison__copy">
          <p className="eyebrow">1569 / 2002</p>
          <h2 id="comparison-title">From engraved projection to measured mosaic</h2>
          <p>Move the dividing line between Mercator’s navigational world and NASA’s satellite-composited Earth. The comparison is not a contest for “accuracy”: each image was built for a different purpose, with different evidence.</p>
        </div>
        <div className="comparison__interactive min-w-0">
          <div className="compare-frame" style={{ "--compare": `${comparison}%` } as CSSProperties}>
            <img className="compare-frame__before" src={MERCATOR_MAP} alt="Mercator's 1569 engraved world map" loading="lazy" />
            <div className="compare-frame__after"><img src={BLUE_MARBLE} alt="NASA Blue Marble 2002 satellite composite" loading="lazy" /></div>
            <span className="compare-frame__line" aria-hidden="true"><i>↔</i></span>
            <span className="compare-frame__label compare-frame__label--left">NASA / 2002</span>
            <span className="compare-frame__label compare-frame__label--right">Mercator / 1569</span>
          </div>
          <label htmlFor="map-comparison">Reveal the satellite mosaic</label>
          <input id="map-comparison" type="range" min="8" max="92" value={comparison} onChange={(event) => setComparison(Number(event.target.value))} />
        </div>
      </section>

      <section className="sources" id="sources" aria-labelledby="sources-title">
        <div className="section-label"><span>Open archive</span><i /><span>Rights &amp; records</span></div>
        <div className="sources__heading">
          <h2 id="sources-title">Every image leads back to its record.</h2>
          <p>Map scans are drawn from public-domain or openly reusable collections. Dates describe the original work unless a later facsimile or reconstruction is identified.</p>
        </div>
        <ol className="source-list">
          {allExhibits.map((exhibit, index) => (
            <li key={exhibit.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><strong>{exhibit.title}</strong><small>{exhibit.date} · {exhibit.rights}</small></div>
              <a href={exhibit.imageRecord} target="_blank" rel="noreferrer">Image record <Arrow /></a>
            </li>
          ))}
        </ol>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#top"><span className="wordmark__mark" aria-hidden="true">✣</span>The Cartographic Archive</a>
        <p>An educational journey through the technologies and ideas that taught humanity to map.</p>
        <a href="#top">Return to north <span aria-hidden="true">↑</span></a>
      </footer>

      {selected ? (
        <div className="modal-backdrop fixed inset-0 z-50 grid place-items-center p-4 sm:p-8" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeExhibit(); }}>
          <section className="exhibit-modal relative grid max-h-[92vh] w-full max-w-[1180px] overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="exhibit-modal-title">
            <button id="exhibit-close" className="modal-close" type="button" onClick={closeExhibit} aria-label="Close map detail">Close <span aria-hidden="true">×</span></button>
            <div className="exhibit-modal__image"><img src={selected.image} alt={selected.alt} style={{ objectPosition: selected.position }} /></div>
            <div className="exhibit-modal__copy">
              <p className="eyebrow">Object record / {selected.date}</p>
              <h2 id="exhibit-modal-title">{selected.title}</h2>
              <p className="exhibit-modal__maker">{selected.maker}</p>
              <p>{selected.summary}</p>
              <h3>Why it matters</h3>
              <p>{selected.significance}</p>
              <div className="exhibit-modal__rights"><span>{selected.sourceLabel}</span><span>{selected.rights}</span></div>
              <div className="exhibit-modal__links">
                <a href={selected.imageRecord} target="_blank" rel="noreferrer">View image record <Arrow /></a>
                {selected.collectionRecord ? <a href={selected.collectionRecord} target="_blank" rel="noreferrer">View collection record <Arrow /></a> : null}
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
}
