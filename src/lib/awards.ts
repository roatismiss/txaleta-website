// ============================================================================
// Awards — shown on the homepage and /dining, and fed to schema.org `award` on
// the Resort and Restaurant nodes and to /llms.txt.
//
// Same rules as press.ts and the guest quotes:
//   - Only an award we hold a plaque or certificate for, worded as that plaque
//     words it. `name` and `event` are proper nouns and stay as printed in
//     every locale; the sentence under them is localized (home-sections.ts).
//   - `subject` decides which entity claims it. The municipality's award is
//     for the accommodation; the Christmas table was cooked by the restaurant.
//     Neither may borrow the other's.
//   - Always name who gave it. "Award-winning" with no awarding body is the
//     kind of claim a reader is right to ignore.
// ============================================================================

export type Award = {
  id: "mabuhay2026" | "nocheBuena2026";
  /** The award, as printed. */
  name: string;
  /** The programme or competition it belongs to, as printed. */
  event: string;
  /** Who gave it. */
  awardedBy: string;
  /** ISO date on the plaque or certificate. */
  date: string;
  subject: "resort" | "restaurant";
  image: string;
  imageAlt: string;
  /** English slug of the guide that tells the story. */
  guideKey: string;
};

export const awards: Award[] = [
  {
    id: "mabuhay2026",
    name: "Best Mabuhay Accommodation",
    event: "Garbo sa Mambajao Excellence Award",
    awardedBy: "Municipality of Mambajao",
    date: "2026-12-12",
    subject: "resort",
    image: "/images/awards/garbo-sa-mambajao-best-mabuhay-accommodation-plaque-front.webp",
    imageAlt:
      "The Garbo sa Mambajao Excellence Award plaque naming Txaleta de Camiguin Best Mabuhay Accommodation, dated 12 December 2026",
    guideKey: "award-winning-resort-in-camiguin",
  },
  {
    id: "nocheBuena2026",
    name: "First Place",
    event: "Noche Buena sa Camiguin",
    awardedBy: "Province of Camiguin",
    date: "2026-12-04",
    subject: "restaurant",
    image: "/images/awards/noche-buena-sa-camiguin-first-place-cafe-mamba.webp",
    imageAlt:
      "The First Place envelope from Noche Buena sa Camiguin held up in front of the Cafe Mamba by Txaleta sign and its Christmas lights",
    guideKey: "noche-buena-menu",
  },
];

/** One-line form for schema.org `award` and /llms.txt, which take plain text. */
export const awardText = (a: Award) =>
  `${a.name}, ${a.event} ${a.date.slice(0, 4)} (${a.awardedBy})`;

/** The awards one entity may claim, or null so `compact()` drops the key. */
export function awardTexts(subject: Award["subject"]): string[] | null {
  const own = awards.filter((a) => a.subject === subject).map(awardText);
  return own.length ? own : null;
}
