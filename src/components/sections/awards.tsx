import Image from "next/image";
import Link from "next/link";

import { awards, type Award } from "@/lib/awards";
import { getGuides } from "@/lib/guides";
import { homeSections } from "@/locales/content/home-sections";
import { localePath, localeTags, type Locale } from "@/lib/i18n";

import { Reveal, Kicker } from "../reveal";

const longDate = (iso: string, lang: Locale) =>
  new Intl.DateTimeFormat(localeTags[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));

/**
 * Link to the guide behind an award, or null where it has not been translated.
 * Same rule as GuideLinks: never send a French reader to a page that does not
 * exist in French.
 */
function guideHref(award: Award, lang: Locale): string | null {
  const guide = getGuides(lang).find((g) => g.key === award.guideKey);
  return guide ? localePath(lang, `/guides/${guide.slug}`) : null;
}

const ctaClass =
  "label mt-6 inline-block text-[11px] text-brand underline decoration-sand decoration-1 underline-offset-4 transition-colors hover:text-ink";

/**
 * Homepage — both awards side by side, between the guest reviews and the press:
 * what guests said, what the town said, what writers wrote. The photographs
 * are the evidence, so they run large and uncropped enough to read.
 */
export function Awards({ lang = "en" }: { lang?: Locale }) {
  if (awards.length === 0) return null;
  const tt = homeSections[lang].awards;

  return (
    <section className="bg-white pb-24 sm:pb-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="border-t border-sand/40 pt-20 sm:pt-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Kicker>{tt.kicker}</Kicker>
            <h2 className="font-display mt-5 text-4xl font-light leading-tight text-ink sm:text-5xl">
              {tt.title}
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-14">
            {awards.map((a, i) => {
              const href = guideHref(a, lang);
              return (
                <Reveal key={a.id} delay={i * 0.1}>
                  <figure className="flex h-full flex-col text-center">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
                      <Image
                        src={a.image}
                        alt={a.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 480px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="pt-8">
                      <h3 lang="en" className="font-display text-2xl font-light leading-snug text-ink sm:text-3xl">
                        {a.name}
                      </h3>
                      <p lang="en" className="font-display mt-2 text-base italic text-ink/75">
                        {a.event}
                      </p>
                      <p className="mx-auto mt-4 max-w-sm text-[15px] leading-relaxed text-ink/65">
                        {tt.lines[a.id]}
                      </p>
                      <p className="mt-3 text-xs text-ink/60">{longDate(a.date, lang)}</p>
                      {href ? (
                        <Link href={href} className={ctaClass}>
                          {tt.cta}
                        </Link>
                      ) : null}
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/** /dining — the kitchen's own award, as one image-and-text row. */
export function RestaurantAward({ lang = "en" }: { lang?: Locale }) {
  const a = awards.find((x) => x.subject === "restaurant");
  if (!a) return null;
  const tt = homeSections[lang].awards;
  const href = guideHref(a, lang);

  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src={a.image}
              alt={a.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Kicker className="text-brand">{tt.kicker}</Kicker>
          <h2 lang="en" className="font-display mt-5 text-4xl font-light leading-tight text-ink sm:text-5xl">
            {a.name}, {a.event}
          </h2>
          <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-ink/70">{tt.lines[a.id]}</p>
          <p className="mt-3 text-[13px] text-ink/60">{longDate(a.date, lang)}</p>
          {href ? (
            <Link href={href} className={ctaClass}>
              {tt.cta}
            </Link>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
