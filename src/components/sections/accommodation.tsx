import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fetchDisplayRooms } from "@/lib/booking-api";
import { featuredRoomOrder } from "@/lib/site";
import { Reveal, Kicker } from "../reveal";
import { RattanWeave, PalmCorner } from "../brand-texture";

import { homeSections } from "@/locales/content/home-sections";
import { localePath, type Locale } from "@/lib/i18n";

export async function Accommodation({ lang = "en" }: { lang?: Locale }) {
  const t = homeSections[lang].accommodation;
  // Live Cloudbeds rooms (photos + rates), falling back to curated site.ts rooms.
  // The homepage shows only the featured rooms (they sort first); the full list
  // lives on /accommodation, linked below. Eight full-width rows made the page
  // far longer than it needed to be.
  const all = await fetchDisplayRooms();
  const rooms = all.slice(0, featuredRoomOrder.length);
  return (
    <section id="accommodation" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <RattanWeave className="opacity-[0.10]" />
      <PalmCorner corner="tr" className="text-palm opacity-[0.12] lg:opacity-[0.18]" />
      <PalmCorner corner="bl" className="text-palm opacity-[0.11] lg:opacity-[0.16]" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Kicker className="text-brand">{t.kicker}</Kicker>
          <h2 className="font-display mt-5 text-4xl font-light leading-tight text-ink sm:text-5xl">
            {t.title}
          </h2>
          <p className="mt-6 text-[15px] leading-relaxed text-ink/65">{t.intro}</p>
        </Reveal>

        <div className="mt-20 flex flex-col gap-20 sm:gap-28">
          {rooms.map((room, i) => (
            <Reveal key={room.slug}>
              <div
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[direction:rtl]" : ""
                }`}
              >
                {/* Image */}
                <div className="group relative aspect-[4/3] w-full overflow-hidden [direction:ltr]">
                  <Image
                    src={room.cover}
                    alt={room.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                </div>

                {/* Text */}
                <div className="[direction:ltr]">
                  <Kicker className="text-brand">{room.kicker}</Kicker>
                  <h3 className="font-display mt-4 text-3xl font-light text-ink sm:text-4xl">
                    {room.name}
                  </h3>
                  <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink/70">
                    {room.description}
                  </p>

                  <ul className="mt-7 flex flex-wrap gap-2">
                    {room.amenities.map((a) => (
                      <li
                        key={a}
                        className="label rounded-full border border-ink/15 px-3.5 py-1.5 text-[9px] text-ink/60"
                      >
                        {a}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`${localePath(lang, "/book")}?room=${room.slug}`}
                    className="group/btn mt-9 inline-flex items-center gap-3 text-ink transition-colors hover:text-brand"
                  >
                    <span className="label relative pb-1 text-[11px]">
                      {t.cta}
                      <span className="absolute bottom-0 left-0 h-[2px] w-full bg-brand transition-colors group-hover/btn:bg-brand-dark"></span>
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {all.length > rooms.length && (
          <Reveal className="mt-20 text-center sm:mt-24">
            <Link
              href={localePath(lang, "/accommodation")}
              className="group/all inline-flex items-center gap-3 border border-ink/20 px-8 py-4 text-ink transition-colors hover:border-brand hover:text-brand"
            >
              <span className="label text-[11px]">
                {t.ctaAll} ({all.length})
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover/all:translate-x-1" strokeWidth={1.5} />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
