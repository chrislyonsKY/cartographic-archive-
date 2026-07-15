"use client";

/* eslint-disable @next/next/no-img-element -- Map scans are pre-optimized local WebP assets served directly by Vite. */

import type { CSSProperties, PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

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

const allExhibits = chapters.flatMap((chapter) => chapter.exhibits);
const archiveEntries = chapters.flatMap((chapter) =>
  chapter.exhibits.map((exhibit) => ({
    ...exhibit,
    eraId: chapter.id,
    eraLabel: chapter.navLabel,
    eraNumber: chapter.number,
    period: chapter.period,
  })),
);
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

const laboratoryMilestones = [
  { id: "ga-sur", year: "2500 BCE" },
  { id: "imago-mundi", year: "600 BCE" },
  { id: "waldseemuller", year: "1507" },
  { id: "mercator", year: "1569" },
  { id: "blaeu", year: "1649" },
  { id: "landsat", year: "1972" },
  { id: "blue-marble", year: "Today" },
].map((milestone) => ({
  ...milestone,
  exhibit: allExhibits.find((exhibit) => exhibit.id === milestone.id)!,
}));

type LaboratoryLayer = "coastlines" | "projection" | "tradeRoutes" | "relief";
type LaboratoryLayers = Record<LaboratoryLayer, boolean>;

function Arrow({ down = false }: { down?: boolean }) {
  return <span aria-hidden="true" className={down ? "arrow arrow--down" : "arrow"}>{down ? "↓" : "↗"}</span>;
}

function GeospatialLaboratory({
  comparison,
  onComparisonChange,
  onOpen,
}: {
  comparison: number;
  onComparisonChange: (value: number) => void;
  onOpen: (exhibit: Exhibit) => void;
}) {
  const [timelineIndex, setTimelineIndex] = useState(4);
  const [projection, setProjection] = useState<"mercator" | "equal-earth">("mercator");
  const [layers, setLayers] = useState<LaboratoryLayers>({
    coastlines: true,
    projection: true,
    tradeRoutes: true,
    relief: false,
  });
  const active = laboratoryMilestones[timelineIndex];

  const toggleLayer = (layer: LaboratoryLayer) => {
    setLayers((current) => ({ ...current, [layer]: !current[layer] }));
  };

  return (
    <section className="laboratory" id="laboratory" aria-labelledby="laboratory-title">
      <div className="laboratory__intro">
        <p className="laboratory__kicker">Geospatial laboratory / 01</p>
        <h1 id="laboratory-title">Nearly five millennia of mapmaking</h1>
        <p className="laboratory__lede">
          From clay tablets to live spatial data, trace how humanity learned to
          picture, measure, and model the world.
        </p>
        <div className="laboratory__actions">
          <a className="laboratory__primary-action" href="#journey">
            Explore the timeline <span aria-hidden="true">→</span>
          </a>
          <button type="button" onClick={() => onOpen(active.exhibit)}>
            Open map viewer <span aria-hidden="true">↗</span>
          </button>
        </div>
        <div className="laboratory__count" aria-label="13 maps in the collection">
          <span>Collection</span><strong>13</strong><em>Maps</em>
        </div>
      </div>

      <div className={`laboratory__map-shell laboratory__map-shell--${projection}`}>
        <div
          className={`laboratory__map-stage${layers.relief ? " has-relief" : ""}`}
          style={{ "--compare": `${comparison}%` } as CSSProperties}
        >
          <img
            className="laboratory__historic-map"
            src={active.exhibit.image}
            alt={active.exhibit.alt}
            style={{ objectPosition: active.exhibit.position }}
            fetchPriority="high"
          />
          <div className="laboratory__modern-map" aria-hidden="true">
            <img src={BLUE_MARBLE} alt="" />
          </div>
          <div className="laboratory__map-shade" aria-hidden="true" />
          {layers.projection ? <div className="laboratory__projection-grid" aria-hidden="true" /> : null}
          {layers.coastlines ? <div className="laboratory__coastline-glow" aria-hidden="true" /> : null}
          {layers.tradeRoutes ? (
            <svg className="laboratory__routes" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
              <path d="M70 430 C230 335 310 360 455 280 S735 150 950 238" />
              <path d="M115 505 C270 445 360 430 510 458 S780 525 945 390" />
              <path d="M340 90 C415 180 520 205 610 182 S805 92 930 135" />
            </svg>
          ) : null}
          <span className="laboratory__compare-line" aria-hidden="true"><i>↔</i></span>
          <span className="laboratory__map-label laboratory__map-label--historic">
            {active.year} / Archive
          </span>
          <span className="laboratory__map-label laboratory__map-label--modern">2002 / Earth data</span>
          <label className="sr-only" htmlFor="laboratory-comparison">Compare the historical map with modern Earth imagery</label>
          <input
            id="laboratory-comparison"
            className="laboratory__compare-input"
            type="range"
            min="8"
            max="92"
            value={comparison}
            onChange={(event) => onComparisonChange(Number(event.target.value))}
          />
        </div>

        <aside className="laboratory__layers" aria-label="Map layers">
          <p>Map layers</p>
          {(
            [
              ["coastlines", "≈", "Coastlines"],
              ["projection", "◎", "Projection grid"],
              ["tradeRoutes", "⌁", "Trade routes"],
              ["relief", "△", "Relief contrast"],
            ] as const
          ).map(([key, icon, label]) => (
            <button
              key={key}
              type="button"
              role="switch"
              aria-checked={layers[key]}
              onClick={() => toggleLayer(key)}
            >
              <span aria-hidden="true">{icon}</span><b>{label}</b><i className={layers[key] ? "is-on" : ""} />
            </button>
          ))}
          <div className="laboratory__projection-switch" aria-label="Projection framing">
            <button type="button" className={projection === "mercator" ? "is-active" : ""} onClick={() => setProjection("mercator")}>Mercator</button>
            <button type="button" className={projection === "equal-earth" ? "is-active" : ""} onClick={() => setProjection("equal-earth")}>Equal Earth</button>
          </div>
        </aside>

        <article className="laboratory__spotlight">
          <div className="laboratory__spotlight-image">
            <img src={active.exhibit.image} alt="" style={{ objectPosition: active.exhibit.position }} />
          </div>
          <div>
            <p>Selected exhibit / {String(timelineIndex + 1).padStart(2, "0")}</p>
            <h2>{active.exhibit.title}</h2>
            <time>{active.exhibit.date}</time>
            <button type="button" onClick={() => onOpen(active.exhibit)}>View artifact <span aria-hidden="true">→</span></button>
          </div>
        </article>
      </div>

      <div
        className="laboratory__timeline"
        style={{ "--timeline-progress": `${(timelineIndex / (laboratoryMilestones.length - 1)) * 100}%` } as CSSProperties}
      >
        <div className="laboratory__timeline-heading">
          <span>Time / 2500 BCE — Today</span><strong>{active.year}</strong>
        </div>
        <input
          aria-label="Choose an era in the mapmaking timeline"
          type="range"
          min="0"
          max={laboratoryMilestones.length - 1}
          step="1"
          value={timelineIndex}
          onChange={(event) => setTimelineIndex(Number(event.target.value))}
        />
        <ol>
          {laboratoryMilestones.map((milestone, index) => (
            <li key={milestone.id} className={timelineIndex === index ? "is-active" : timelineIndex > index ? "is-past" : ""}>
              <button type="button" onClick={() => setTimelineIndex(index)} aria-label={`Show ${milestone.exhibit.title}, ${milestone.year}`}>
                <i /><span>{milestone.year}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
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

function ArchiveExplorer({ onOpen }: { onOpen: (exhibit: Exhibit) => void }) {
  const [query, setQuery] = useState("");
  const [era, setEra] = useState("all");
  const [layout, setLayout] = useState<"atlas" | "catalog">("atlas");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredEntries = archiveEntries.filter((entry) => {
    const matchesEra = era === "all" || entry.eraId === era;
    const haystack = `${entry.title} ${entry.date} ${entry.maker} ${entry.summary} ${entry.eraLabel}`.toLowerCase();
    return matchesEra && (!normalizedQuery || haystack.includes(normalizedQuery));
  });

  return (
    <section className="archive-lab" id="archive" aria-labelledby="archive-title">
      <div className="archive-lab__heading">
        <div>
          <p className="eyebrow">Collection interface / 13 records</p>
          <h2 id="archive-title">Interrogate the archive.</h2>
        </div>
        <p>
          Search by maker, date, method, or idea. Each record opens in a high-resolution
          study view with comparative imagery and complete rights information.
        </p>
      </div>

      <div className="archive-lab__controls">
        <label className="archive-search">
          <span>Search the collection</span>
          <span className="archive-search__field">
            <i aria-hidden="true">⌕</i>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try “projection” or “NASA”"
            />
            {query ? <button type="button" onClick={() => setQuery("")} aria-label="Clear archive search">×</button> : null}
          </span>
        </label>

        <div className="archive-era" aria-label="Filter maps by era">
          <span>Era filter</span>
          <div>
            <button type="button" className={era === "all" ? "is-active" : ""} onClick={() => setEra("all")}>All eras</button>
            {chapters.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                className={era === chapter.id ? "is-active" : ""}
                onClick={() => setEra(chapter.id)}
              >
                {chapter.navLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="archive-view" aria-label="Choose archive layout">
          <span>View</span>
          <div>
            <button type="button" className={layout === "atlas" ? "is-active" : ""} aria-pressed={layout === "atlas"} onClick={() => setLayout("atlas")}>▦ Atlas</button>
            <button type="button" className={layout === "catalog" ? "is-active" : ""} aria-pressed={layout === "catalog"} onClick={() => setLayout("catalog")}>☷ Catalog</button>
          </div>
        </div>
      </div>

      <div className="archive-lab__status" aria-live="polite">
        <span>{String(filteredEntries.length).padStart(2, "0")} records visible</span>
        <i />
        <span>{era === "all" ? "All temporal layers" : chapters.find((chapter) => chapter.id === era)?.period}</span>
      </div>

      {filteredEntries.length ? (
        <div className={`archive-results archive-results--${layout}`}>
          {filteredEntries.map((entry) => {
            const index = allExhibits.findIndex((exhibit) => exhibit.id === entry.id);
            return (
              <article className="archive-record" key={entry.id}>
                <button type="button" onClick={() => onOpen(entry)} aria-label={`Open ${entry.title} in the archival viewer`}>
                  <span className="archive-record__image">
                    <img src={entry.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: entry.position }} />
                    <i aria-hidden="true">＋</i>
                    <b>{String(index + 1).padStart(2, "0")}</b>
                  </span>
                  <span className="archive-record__copy">
                    <span className="archive-record__meta"><i>{entry.eraNumber} / {entry.eraLabel}</i><time>{entry.date}</time></span>
                    <strong>{entry.title}</strong>
                    <small>{entry.maker}</small>
                    <em>{entry.summary}</em>
                    <span className="archive-record__action">Study object <i aria-hidden="true">↗</i></span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="archive-empty">
          <span aria-hidden="true">⌖</span>
          <h3>No map occupies those coordinates.</h3>
          <p>Broaden the search or restore every era.</p>
          <button type="button" onClick={() => { setQuery(""); setEra("all"); }}>Reset archive</button>
        </div>
      )}
    </section>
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

const clampZoom = (value: number) => Math.min(4, Math.max(1, value));

function MapLightbox({
  selectedIndex,
  onIndexChange,
  onClose,
}: {
  selectedIndex: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const exhibit = allExhibits[selectedIndex];
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [compareMode, setCompareMode] = useState(false);
  const [comparePosition, setComparePosition] = useState(52);
  const [metadataOpen, setMetadataOpen] = useState(true);
  const dialogRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const dragGesture = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const pinchGesture = useRef<{ distance: number; zoom: number } | null>(null);
  const comparisonImage = exhibit.id === "blue-marble" ? MERCATOR_MAP : BLUE_MARBLE;
  const comparisonLabel = exhibit.id === "blue-marble" ? "Mercator / 1569" : "NASA Earth mosaic / 2002";

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const adjustZoom = useCallback((delta: number) => {
    setZoom((current) => {
      const next = clampZoom(current + delta);
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const showPrevious = useCallback(() => {
    resetView();
    onIndexChange((selectedIndex - 1 + allExhibits.length) % allExhibits.length);
  }, [onIndexChange, resetView, selectedIndex]);
  const showNext = useCallback(() => {
    resetView();
    onIndexChange((selectedIndex + 1) % allExhibits.length);
  }, [onIndexChange, resetView, selectedIndex]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab") {
        const focusable = Array.from(
          dialogRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ) ?? [],
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      if (event.target instanceof HTMLInputElement) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        adjustZoom(0.25);
      } else if (event.key === "-") {
        event.preventDefault();
        adjustZoom(-0.25);
      } else if (event.key === "0") {
        event.preventDefault();
        resetView();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [adjustZoom, onClose, resetView, showNext, showPrevious]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, input, a")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 1) {
      dragGesture.current = { x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y };
    } else if (pointers.current.size === 2) {
      const [first, second] = Array.from(pointers.current.values());
      pinchGesture.current = { distance: Math.hypot(second.x - first.x, second.y - first.y), zoom };
      dragGesture.current = null;
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2 && pinchGesture.current) {
      const [first, second] = Array.from(pointers.current.values());
      const distance = Math.hypot(second.x - first.x, second.y - first.y);
      setZoom(clampZoom(pinchGesture.current.zoom * (distance / pinchGesture.current.distance)));
    } else if (pointers.current.size === 1 && dragGesture.current && zoom > 1) {
      setPan({
        x: dragGesture.current.panX + event.clientX - dragGesture.current.x,
        y: dragGesture.current.panY + event.clientY - dragGesture.current.y,
      });
    }
  };

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(event.pointerId);
    pinchGesture.current = null;
    const remaining = Array.from(pointers.current.values())[0];
    dragGesture.current = remaining ? { x: remaining.x, y: remaining.y, panX: pan.x, panY: pan.y } : null;
  };

  const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    adjustZoom(event.deltaY > 0 ? -0.15 : 0.15);
  };

  return (
    <div className="lightbox-backdrop" role="presentation">
      <section
        className={`archive-lightbox${metadataOpen ? " has-metadata" : ""}`}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        aria-describedby="lightbox-instructions"
      >
        <header className="lightbox-header">
          <div className="lightbox-header__identity">
            <span aria-hidden="true">✣</span>
            <div><small>Archival study view</small><strong>{String(selectedIndex + 1).padStart(2, "0")} / {allExhibits.length}</strong></div>
          </div>
          <div className="lightbox-header__title">
            <span>{exhibit.date}</span>
            <h2 id="lightbox-title">{exhibit.title}</h2>
          </div>
          <div className="lightbox-header__actions">
            <button type="button" className={compareMode ? "is-active" : ""} aria-pressed={compareMode} onClick={() => setCompareMode((value) => !value)}>
              <span aria-hidden="true">◫</span> Compare
            </button>
            <button type="button" className={metadataOpen ? "is-active" : ""} aria-expanded={metadataOpen} aria-controls="lightbox-metadata" onClick={() => setMetadataOpen((value) => !value)}>
              <span aria-hidden="true">ⓘ</span> Record
            </button>
            <button ref={closeButtonRef} type="button" className="lightbox-close" onClick={onClose} aria-label="Close archival viewer">
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
        </header>

        <div className="lightbox-workspace">
          <div
            className={`lightbox-canvas${zoom > 1 ? " is-zoomed" : ""}`}
            role="group"
            aria-label={`${exhibit.title}. Drag to pan when zoomed; use the mouse wheel or viewer controls to zoom.`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onWheel={handleWheel}
            onDoubleClick={() => { if (zoom > 1) resetView(); else setZoom(2); }}
          >
            <div className="lightbox-canvas__grid" aria-hidden="true" />
            <div className="lightbox-image-transform" style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }}>
              <img className="lightbox-primary-image" src={exhibit.image} alt={exhibit.alt} draggable="false" style={{ objectPosition: exhibit.position }} />
              {compareMode ? (
                <div className="lightbox-compare-image" aria-hidden="true" style={{ clipPath: `inset(0 0 0 ${comparePosition}%)` }}>
                  <img src={comparisonImage} alt="" draggable="false" />
                </div>
              ) : null}
            </div>

            {compareMode ? (
              <>
                <span className="lightbox-compare-line" aria-hidden="true" style={{ left: `${comparePosition}%` }}><i>↔</i></span>
                <span className="lightbox-compare-label lightbox-compare-label--left">{exhibit.date} / selected</span>
                <span className="lightbox-compare-label lightbox-compare-label--right">{comparisonLabel}</span>
                <label className="sr-only" htmlFor="lightbox-comparison">Compare this map with {comparisonLabel}</label>
                <input
                  id="lightbox-comparison"
                  className="lightbox-compare-slider"
                  type="range"
                  min="6"
                  max="94"
                  value={comparePosition}
                  onChange={(event) => setComparePosition(Number(event.target.value))}
                />
              </>
            ) : null}

            <button type="button" className="lightbox-nav lightbox-nav--previous" onClick={showPrevious} aria-label={`Previous map: ${allExhibits[(selectedIndex - 1 + allExhibits.length) % allExhibits.length].title}`}>
              <span aria-hidden="true">←</span><small>Previous</small>
            </button>
            <button type="button" className="lightbox-nav lightbox-nav--next" onClick={showNext} aria-label={`Next map: ${allExhibits[(selectedIndex + 1) % allExhibits.length].title}`}>
              <small>Next</small><span aria-hidden="true">→</span>
            </button>

            <div className="lightbox-toolbar" aria-label="Image controls">
              <button type="button" onClick={() => adjustZoom(-0.25)} disabled={zoom <= 1} aria-label="Zoom out">−</button>
              <output aria-label="Current zoom">{Math.round(zoom * 100)}%</output>
              <button type="button" onClick={() => adjustZoom(0.25)} disabled={zoom >= 4} aria-label="Zoom in">＋</button>
              <i />
              <button type="button" onClick={resetView}><span aria-hidden="true">⊡</span> Fit</button>
            </div>
          </div>

          {metadataOpen ? (
            <aside className="lightbox-metadata" id="lightbox-metadata" aria-label="Map metadata and rights">
              <div className="lightbox-metadata__index"><span>Object record</span><strong>{String(selectedIndex + 1).padStart(2, "0")}</strong></div>
              <p className="eyebrow">{chapters.find((chapter) => chapter.exhibits.some((item) => item.id === exhibit.id))?.navLabel} / {exhibit.date}</p>
              <h3>{exhibit.title}</h3>
              <p className="lightbox-metadata__maker">{exhibit.maker}</p>
              <p>{exhibit.summary}</p>
              <div className="lightbox-metadata__section">
                <span>Why it matters</span>
                <p>{exhibit.significance}</p>
              </div>
              <dl>
                <div><dt>Source</dt><dd>{exhibit.sourceLabel}</dd></div>
                <div><dt>Rights</dt><dd>{exhibit.rights}</dd></div>
                <div><dt>Asset</dt><dd>Locally optimized WebP</dd></div>
              </dl>
              <div className="lightbox-metadata__links">
                <a href={exhibit.imageRecord} target="_blank" rel="noreferrer">Image record <Arrow /></a>
                {exhibit.collectionRecord ? <a href={exhibit.collectionRecord} target="_blank" rel="noreferrer">Collection record <Arrow /></a> : null}
              </div>
              <div className="lightbox-shortcuts" id="lightbox-instructions">
                <span>Keyboard</span>
                <p><kbd>←</kbd><kbd>→</kbd> maps <kbd>+</kbd><kbd>−</kbd> zoom <kbd>0</kbd> fit <kbd>esc</kbd> close</p>
              </div>
            </aside>
          ) : <p className="sr-only" id="lightbox-instructions">Use left and right arrows for maps, plus and minus to zoom, zero to fit, and Escape to close.</p>}
        </div>
        <p className="sr-only" aria-live="polite">Showing map {selectedIndex + 1} of {allExhibits.length}: {exhibit.title}, {exhibit.date}.</p>
      </section>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("origins");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [comparison, setComparison] = useState(52);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openExhibit = (exhibit: Exhibit) => {
    returnFocus.current = document.activeElement as HTMLElement;
    const index = allExhibits.findIndex((item) => item.id === exhibit.id);
    if (index >= 0) setSelectedIndex(index);
  };

  const closeExhibit = () => {
    setSelectedIndex(null);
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

  return (
    <main id="top" className="min-h-screen overflow-x-clip bg-ink text-paper font-sans antialiased">
      <a className="skip-link" href="#journey">Skip to the history</a>

      <header className="lab-header" aria-label="Primary navigation">
        <a className="lab-wordmark" href="#top" aria-label="The Cartographic Archive, home">
          <span className="lab-wordmark__mark" aria-hidden="true">✣</span>
          <span>The Cartographic Archive</span>
        </a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="primary-menu" onClick={() => setMenuOpen((value) => !value)}>
          <span>{menuOpen ? "Close" : "Index"}</span><span aria-hidden="true">{menuOpen ? "×" : "≡"}</span>
        </button>
        <nav id="primary-menu" className={menuOpen ? "lab-nav is-open" : "lab-nav"}>
          <a href="#archive" onClick={() => setMenuOpen(false)}>Archive</a>
          <a href="#origins" onClick={() => setMenuOpen(false)}>Timeline</a>
          <a href="#digital" className={activeSection === "digital" ? "is-active" : ""} onClick={() => setMenuOpen(false)}>Methods</a>
          <a href="#sources" onClick={() => setMenuOpen(false)}>Sources</a>
        </nav>
        <a className="lab-header__count" href="#archive">13 maps <span aria-hidden="true">⌘</span></a>
        <span className="lab-header__progress" aria-hidden="true" style={{ width: `${progress}%` }} />
      </header>

      <GeospatialLaboratory comparison={comparison} onComparisonChange={setComparison} onOpen={openExhibit} />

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

      <ArchiveExplorer onOpen={openExhibit} />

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

      {selectedIndex !== null ? (
        <MapLightbox selectedIndex={selectedIndex} onIndexChange={setSelectedIndex} onClose={closeExhibit} />
      ) : null}
    </main>
  );
}
