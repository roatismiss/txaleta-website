// ============================================================================
// Txaleta de Camiguin — /guides travel-guide loader (locale-aware)
//
// Layout:  src/content/guides/<locale>/<localized-slug>.md
//
// Each file is frontmatter + body + a trailing ```json JSON-LD fence.
//
// Frontmatter dates:
//   date:    first publication. Set once, never touched again.
//   updated: OPTIONAL. The last time the article's SUBSTANCE changed — new
//            prices, a rewritten section, a corrected ferry schedule. Omit it
//            until that happens; it falls back to `date`.
//
//            Bump it for a real revision. Do NOT bump it for a typo, a styling
//            pass or a site-wide find-and-replace — claiming freshness that a
//            reader would not notice is how the signal stops being believed.
//            The `dateModified` written inside the JSON-LD fence is IGNORED and
//            overridden from here (see linkGuideGraph in lib/schema.ts), so the
//            frontmatter is the only date you ever need to edit.
// Translations carry their OWN slug in the target language — /ko/guides/카미긴-여행-시기
// rather than /ko/guides/best-time-to-visit-camiguin — because a URL that
// contains the keyword in the reader's language ranks and converts better.
// They are tied back to the English original by `key` (the English slug), which
// is what powers the hreflang cluster and "related guides".
//
// An article that has NOT been translated into a locale simply does not exist
// there: no page, no sitemap entry, no hreflang alternate. That is deliberate —
// serving the English body under /fr, /de, /ja … is duplicate content, and
// declaring it a "translation" in hreflang is worse.
//
// Server-only (uses fs); imported only by the /guides server components.
// ============================================================================
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export type Guide = {
  /** Stable cross-language identifier — always the ENGLISH slug. */
  key: string;
  /** URL segment in THIS locale. Equals `key` for English. */
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  primaryKeyword: string;
  keywords: string[];
  /** First publication — frontmatter `date`. Never changes once shipped. */
  dateISO: string;
  dateLabel: string;
  /**
   * Last substantive revision — frontmatter `updated`, falling back to
   * `date` when the article has not been revised since publication.
   *
   * This is the ONE place a guide's freshness is declared. It feeds the visible
   * "Updated …" byline, the OpenGraph `modifiedTime`, schema.org `dateModified`,
   * the sitemap's `lastmod` and the plain-text mirrors — so a refresh is a
   * one-line edit, not six places to remember.
   */
  updatedISO: string;
  updatedLabel: string;
  author: string;
  image: string;
  imageAlt: string;
  body: string; // markdown with the H1 + hero image stripped (rendered in the hero instead)
  jsonLd: unknown; // parsed JSON-LD @graph (or null)
  readingTime: number;
};

const GUIDES_DIR = path.join(process.cwd(), "src", "content", "guides");

// Curated cluster order, keyed by the ENGLISH slug: decision + planning first
// (highest intent), then logistics, then the top-of-funnel pillar.
const ORDER = [
  "camiguin-vs-siquijor",
  "camiguin-vs-siargao",
  "camiguin-vs-bohol",
  "camiguin-vs-boracay",
  "camiguin-honeymoon",
  "romantic-getaways-in-the-philippines",
  "camiguin-with-kids",
  "camiguin-digital-nomads",
  "where-to-stay-in-camiguin",
  "best-clifftop-resort-in-camiguin",
  "award-winning-resort-in-camiguin",
  "glamping-in-camiguin",
  "glamping-in-the-philippines",
  "things-to-do-in-camiguin",
  "white-island-camiguin",
  "mantigue-island-camiguin",
  "camiguin-itinerary",
  "camiguin-travel-cost",
  "camiguin-springs",
  "diving-in-camiguin",
  "camiguin-sunset-spots",
  "camiguin-waterfalls",
  "sunken-cemetery-camiguin",
  "hibok-hibok-hike",
  "camiguin-volcanoes",
  "what-to-eat-in-camiguin",
  "best-restaurant-in-camiguin",
  "best-paella-in-camiguin",
  "noche-buena-menu",
  "spanish-influence-on-filipino-food",
  "best-time-to-visit-camiguin",
  "camiguin-lanzones-festival",
  "christmas-in-camiguin",
  "getting-around-camiguin",
  "camiguin-travel-tips",
  "what-to-pack-for-camiguin",
  "mambajao-camiguin",
  "how-to-get-to-camiguin-from-cebu",
  "how-to-get-to-camiguin-from-manila",
  "2-weeks-in-the-philippines",
  "philippines-trip-cost",
  "best-time-to-visit-the-philippines",
  "christmas-in-the-philippines",
  "new-years-eve-in-the-philippines",
  "festivals-in-the-philippines",
  "best-islands-in-the-philippines",
  "best-beaches-in-the-philippines",
  "is-the-philippines-safe",
  "birdwatching-camiguin-hibok-hibok",
  "camiguin-from-cagayan-de-oro",
  "camiguin-faq",
];

// Date labels in the reader's language ("Updated August 2026").
const DATE_LOCALES: Record<Locale, string> = {
  en: "en-US",
  fr: "fr-FR",
  de: "de-DE",
  ja: "ja-JP",
  ko: "ko-KR",
  zh: "zh-CN",
};

function toISO(d: unknown): string {
  if (d instanceof Date) return d.toISOString().slice(0, 10);
  return String(d ?? "");
}

function parseGuide(locale: Locale, file: string): Guide {
  const raw = fs.readFileSync(path.join(GUIDES_DIR, locale, file), "utf8");
  const { data, content } = matter(raw);

  // Separate the JSON-LD fence from the prose body.
  let body = content;
  let jsonLd: unknown = null;
  const fence = content.match(/```json\s*([\s\S]*?)```\s*$/);
  if (fence) {
    try {
      jsonLd = JSON.parse(fence[1]);
    } catch {
      jsonLd = null;
    }
    body = content.slice(0, fence.index);
  }

  // Strip the leading H1 (the page renders the title once, in the hero) so we
  // keep a single H1 per page.
  body = body.replace(/^\s*#\s+.*$/m, "");

  // Strip the hero image if it appears inline at the top (avoids showing it twice).
  const image = (data.image as string) || "";
  if (image) {
    const esc = image.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    body = body.replace(new RegExp(`!\\[[^\\]]*\\]\\(${esc}\\)\\s*`), "");
  }
  body = body.trim();

  // CJK has no spaces, so word-splitting under-counts badly. Count characters
  // there instead (~500 chars/min is the usual reading rate).
  const cjk = locale === "ja" || locale === "ko" || locale === "zh";
  const readingTime = cjk
    ? Math.max(1, Math.round(body.replace(/\s/g, "").length / 500))
    : Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));

  const slug = (data.slug as string) || file.replace(/\.md$/, "");
  const monthYear = (iso: string) =>
    iso ? new Date(iso).toLocaleDateString(DATE_LOCALES[locale], { month: "long", year: "numeric" }) : "";

  const dateISO = toISO(data.date);
  const dateLabel = monthYear(dateISO);

  // `updated` is optional and deliberately NOT derived from git: the last commit
  // to touch a guide file is usually a site-wide sweep (a phone number, a round
  // of internal relinking), and stamping every article as fresh on the strength
  // of that is the exact noise that teaches Google to ignore the signal. Set it
  // by hand when the article's substance actually changes.
  const updatedISO = toISO(data.updated) || dateISO;
  const updatedLabel = updatedISO === dateISO ? dateLabel : monthYear(updatedISO);

  return {
    key: (data.key as string) || slug,
    slug,
    locale,
    title: data.title as string,
    description: data.description as string,
    primaryKeyword: (data.primaryKeyword as string) || "",
    keywords: (data.keywords as string[]) || [],
    dateISO,
    dateLabel,
    updatedISO,
    updatedLabel,
    author: (data.author as string) || "Txaleta de Camiguin",
    image,
    imageAlt: (data.imageAlt as string) || (data.title as string),
    body,
    jsonLd,
    readingTime,
  };
}

let cache: Map<Locale, Guide[]> | null = null;

function load(): Map<Locale, Guide[]> {
  if (cache) return cache;
  const map = new Map<Locale, Guide[]>();

  for (const locale of locales) {
    const dir = path.join(GUIDES_DIR, locale);
    if (!fs.existsSync(dir)) {
      map.set(locale, []);
      continue;
    }
    const guides = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => parseGuide(locale, f));

    guides.sort((a, b) => {
      const ia = ORDER.indexOf(a.key);
      const ib = ORDER.indexOf(b.key);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    map.set(locale, guides);
  }

  cache = map;
  return map;
}

/** Every guide available in `locale`, in curated cluster order. */
export function getGuides(locale: Locale): Guide[] {
  return load().get(locale) ?? [];
}

/**
 * The locales that have at least one translated article.
 *
 * The /guides hub is the one page that is NOT simply "translated everywhere":
 * it is a list, and in a language with nothing in it the page is a banner, a
 * heading and no content. So the hub follows its articles — the footer does
 * not link it and the sitemap does not advertise it where the list would be
 * empty. Translate one article into a locale and both come back on their own.
 */
export function localesWithGuides(): Locale[] {
  return locales.filter((l) => getGuides(l).length > 0);
}

/** Does this locale have any guides at all? */
export function hasGuides(locale: Locale): boolean {
  return getGuides(locale).length > 0;
}

/**
 * One guide by its slug **in that locale**.
 *
 * Translated slugs are written in the target script (/ko/guides/카미긴-여행-시기),
 * and Next hands those back percent-encoded, so the incoming param must be
 * decoded before it can match the filename on disk. Without this every
 * non-Latin slug 404s at prerender time.
 */
export function getGuide(locale: Locale, slug: string): Guide | undefined {
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    // Malformed escape sequence — fall back to the raw value.
  }
  return getGuides(locale).find((g) => g.slug === decoded || g.slug === slug);
}

/**
 * Every { lang, slug } pair that should be prerendered — the ONLY source of
 * truth for which guide pages exist. Untranslated articles produce no route.
 */
export function getAllGuidePaths(): { lang: Locale; slug: string }[] {
  return locales.flatMap((lang) => getGuides(lang).map((g) => ({ lang, slug: g.slug })));
}

/**
 * The hreflang cluster for one article: every locale it has been translated
 * into, mapped to that locale's own slug. Locales without a translation are
 * absent — never point hreflang at a page that doesn't exist in that language.
 */
export function getGuideAlternates(key: string): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = {};
  for (const locale of locales) {
    const match = getGuides(locale).find((g) => g.key === key);
    if (match) out[locale] = match.slug;
  }
  return out;
}

/** True when the English original exists — used for the x-default fallback. */
export function hasEnglish(key: string): boolean {
  return getGuides(defaultLocale).some((g) => g.key === key);
}

/**
 * The guides immediately before and after this one in cluster order, within the
 * same locale. Powers the prev/next rail at the foot of an article — it keeps
 * readers moving through the cluster instead of bouncing, and gives every guide
 * two more internal links from a consistent position.
 */
export function getAdjacentGuides(
  locale: Locale,
  key: string
): { prev: Guide | null; next: Guide | null } {
  const all = getGuides(locale);
  const i = all.findIndex((g) => g.key === key);
  if (i === -1) return { prev: null, next: null };
  return {
    prev: i > 0 ? all[i - 1] : null,
    next: i < all.length - 1 ? all[i + 1] : null,
  };
}

/**
 * Related reading, within the same locale. Prefers guides that share keywords
 * with this one (a real topical relationship), then falls back to cluster order
 * so the slots are always filled.
 */
export function getRelatedGuides(locale: Locale, key: string, limit = 3): Guide[] {
  const all = getGuides(locale);
  const self = all.find((g) => g.key === key);
  if (!self) return all.slice(0, limit);

  const mine = new Set(self.keywords.map((k) => k.toLowerCase()));
  const scored = all
    .filter((g) => g.key !== key)
    .map((g) => ({
      guide: g,
      score: g.keywords.filter((k) => mine.has(k.toLowerCase())).length,
    }))
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.guide);
}

// Single source of truth for building booking links. Today bookingProvider is
// "cloudbeds" (the embed reads only checkin/checkout/guests), so ?room= is a
// harmless no-op; it activates automatically when the property flips to the
// CloudReef BookingFlow, which reads ?room=. Routing every CTA through here
// means the day that changes, nothing else has to.
export function bookHref(opts: { room?: string } = {}): string {
  return opts.room ? `/book?room=${encodeURIComponent(opts.room)}` : "/book";
}

/**
 * Rewrite the site-relative Markdown links in a guide body to absolute URLs.
 *
 * Guides link to each other and to /book with root-relative hrefs, which is
 * right for the rendered page. But the plain-text surfaces (/llms.txt's corpus
 * and the /guides/<slug>.md mirror) get read far from this origin, where
 * "/book" means nothing. Absolute URLs there mean a model that cites us can
 * hand the reader a link that actually works.
 */
export function absoluteLinks(markdown: string): string {
  return markdown.replace(/\]\((\/[^)\s]*)\)/g, `](${site.url}$1)`);
}
