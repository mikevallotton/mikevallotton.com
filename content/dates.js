export const contentDates = {
  topics: { published: "2026-07-24", modified: "2026-08-09" },
  operatingPrinciples: { published: "2026-07-30", modified: "2026-08-09" },
  newsInvestigator: { published: "2026-07-26", modified: "2026-08-08" },
  agenticSoc: { published: "2026-08-07", modified: "2026-08-07" },
  aiJobSearch: { published: "2026-08-08", modified: "2026-08-24" },
  videos: { modified: "2026-08-24" },
};

// Section updates use ISO calendar dates, so they sort in chronological order.
export function latestVideoUpdate(sections, baseline = contentDates.videos.modified) {
  return sections.reduce(
    (latest, { modified }) => (modified && modified > latest ? modified : latest),
    baseline,
  );
}
