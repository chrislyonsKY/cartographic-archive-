import archiveJson from "@/content/archive.json";

export type EraId = "origins" | "manuscript" | "print" | "survey" | "digital";

export type ArchiveEra = {
  id: EraId;
  number: string;
  label: string;
  period: string;
  title: string;
  thesis: string;
};

export type ArchiveRecord = {
  slug: string;
  shortTitle: string;
  title: string;
  objectName: string;
  date: string;
  sortYear: number;
  era: EraId;
  maker: string;
  place: string;
  method: string;
  holding: string;
  image: string;
  width: number;
  height: number;
  objectPosition: string;
  alt: string;
  summary: string;
  significance: string;
  reading: string;
  keywords: string[];
  imageRecord: string;
  collectionRecord: string | null;
  sourceLabel: string;
  rights: string;
  citation: string;
};

const archive = archiveJson as {
  eras: ArchiveEra[];
  records: ArchiveRecord[];
};

export const eras = archive.eras;
export const records = archive.records;

export const eraById = new Map(eras.map((era) => [era.id, era]));

export function getRecord(slug: string) {
  return records.find((record) => record.slug === slug);
}

export function getAdjacentRecords(slug: string) {
  const index = records.findIndex((record) => record.slug === slug);
  if (index < 0) return { previous: undefined, next: undefined };

  return {
    previous: records[(index - 1 + records.length) % records.length],
    next: records[(index + 1) % records.length],
  };
}

export function recordsForEra(eraId: EraId) {
  return records.filter((record) => record.era === eraId);
}
