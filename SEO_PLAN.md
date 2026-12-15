# Txaleta de Camiguin — SEO Content Plan

**Owner:** Txaleta de Camiguin · **Drafted:** 10 August 2026 · **Horizon:** Aug 2026 – Feb 2027

**The goal is not traffic. The goal is direct bookings.** Every article in this plan exists to
intercept a traveller at a decision point ("which island?", "when do I go?", "where do I sleep?")
and hand them to `/book` while they are still deciding.

---

## 0. Scope assumption (please confirm)

The brief was *"8 articles, 2 per week, over the next 6 months."* Those numbers don't reconcile —
2/week for 6 months is ~48 articles. This plan reads it as the more likely intent:

- **Month 1 (Aug 2026): the sprint.** 8 articles, 2 per week. This is the contracted deliverable.
- **Months 2–6 (Sep 2026 – Feb 2027): consolidation.** 2 articles/month plus scheduled refreshes
  of the existing library. Enough to keep the cluster growing and Google returning, at a
  sustainable cost.

If the client actually wants 2/week sustained for six months, §5 lists 20 further topics — take
them in order. **Articles 1 and 2 of the sprint are already written and merged** (see §3).

---

## 1. Where we stand today

**Existing library:** 7 guides at `src/content/guides/*.md`, rendered at `/guides/[slug]`.
All are long-form (3,700–4,400 words), first-person, honest-broker tone, with GFM tables,
an FAQ section and a `BlogPosting` + `FAQPage` JSON-LD fence. **The quality bar is already
high — the job is coverage and technical hygiene, not a rewrite.**

| Slug | Primary keyword | Intent | Role |
|---|---|---|---|
| `camiguin-vs-siquijor` | Camiguin vs Siquijor | Decision | Destination-choice spoke |
| `where-to-stay-in-camiguin` | where to stay in Camiguin | **Commercial** | **Money page — NEW** |
| `camiguin-itinerary` | Camiguin itinerary | Planning | Planning spoke |
| `best-time-to-visit-camiguin` | best time to visit Camiguin | Planning | **Season pillar — NEW** |
| `how-to-get-to-camiguin-from-cebu` | how to get to Camiguin from Cebu | Logistics | Logistics spoke |
| `best-islands-in-the-philippines` | best islands in the Philippines | Discovery | Top-of-funnel pillar |
| `birdwatching-camiguin-hibok-hibok` | Camiguin birdwatching | Niche | Long-tail / E-E-A-T proof |

**What was missing before this sprint:** the two highest-value queries in the whole space —
*when to come* (the biggest evergreen planning query) and *where to sleep* (the query with the
shortest path to a booking). Both are now filled.

**What is still missing:** the attraction layer (White Island, Hibok-Hibok, Mantigue, the springs),
the cost layer, and the audience layer (honeymoon, family). That is the sprint.

---

## 2. Strategy in one page

**Play: topical authority on one small island.** We will never outrank Booking.com for
"Philippines hotels". We can absolutely own *Camiguin* — a place with a finite number of
questions, thin competition (mostly OTA templates and one-off blog posts), and one thing no
competitor has: **we live here.**

Four principles, all of which the existing guides already follow. Keep them.

1. **First-hand or don't publish.** Tide times, which barangay the bancas leave from, what the
   rain actually does at 4pm. This is the entire moat and it is also, conveniently, exactly what
   Google's helpful-content systems and the AI answer engines reward.
2. **Be honest against our own interest.** The Siquijor article credits Siquijor. The
   where-to-stay article says out loud "we're the wrong fit if you want nightlife." This is
   why people trust and convert, and it is the single most-copied thing about the existing set.
3. **One question, one page.** Never two pages chasing the same keyword (see §6).
4. **Every page ends at `/book`.** Guide → CTA block → booking engine, with the room deep-links
   (`/book?room=...`) already wired through `bookHref()`.

**Realistic timeline.** New pages take **6–12 weeks** to settle in Google, longer for the
competitive head terms. Expect movement on long-tail FAQ queries in weeks 3–6, and meaningful
positions on primary keywords around **November–December 2026**. Do not judge the sprint in
September.

---

## 3. The sprint: 8 articles, 2 per week

Hero images: the two published articles reuse existing resort photography. Every article below
needs **one 16:10 hero at ≥1600px wide, WebP**, named as its slug.

### Week 1 (11–17 Aug) — DONE ✅

| # | Article | Primary keyword | Why first |
|---|---|---|---|
| 1 | **Best Time to Visit Camiguin: Month by Month** `best-time-to-visit-camiguin` | best time to visit Camiguin | Biggest evergreen planning query; feeds every other page in the cluster |
| 2 | **Where to Stay in Camiguin: Best Areas & How to Choose** `where-to-stay-in-camiguin` | where to stay in Camiguin | Shortest path from search to booking; the money page |

Both are live in `src/content/guides/`, wired into `ORDER` in `src/lib/guides.ts`, and linked
from all five older guides.

### Week 2 (18–24 Aug)

| # | Article | Primary keyword | Notes |
|---|---|---|---|
| 3 | **Lanzones Festival 2026: The Complete Guide** `camiguin-lanzones-festival` | Lanzones Festival Camiguin | **Time-critical.** Festival is second half of Oct 2026; publishing in August gives ~8 weeks to rank. Confirm the official schedule with the provincial tourism office and put the exact dates in an `Event` JSON-LD. Highest-urgency piece in the plan. |
| 4 | **25 Best Things to Do in Camiguin** `things-to-do-in-camiguin` | things to do in Camiguin | The highest-volume head term on the island. Build it as an **attraction index** — one tight paragraph per place, each linking out to a future deep-dive. It becomes the hub the rest of the sprint links back to. Must NOT duplicate the itinerary: this is *what*, the itinerary is *in what order*. |

### Week 3 (25–31 Aug)

| # | Article | Primary keyword | Notes |
|---|---|---|---|
| 5 | **White Island Camiguin: Everything Before You Go** `white-island-camiguin` | White Island Camiguin | The island's single most-searched attraction. Win with the practical detail nobody publishes: boat fare, jump-off barangay, tide and sunrise timing, no shade, environmental fee, what to bring. |
| 6 | **How Much Does a Camiguin Trip Cost?** `camiguin-travel-cost` | Camiguin travel budget / cost | Budget queries convert well and are trivially winnable — build a real table (flights, room bands, boat, entrance fees, scooter, food) in PHP with a USD/EUR column. Feeds the where-to-stay page. |

### Week 4 (1–7 Sep)

| # | Article | Primary keyword | Notes |
|---|---|---|---|
| 7 | **Camiguin Honeymoon: A Romantic Island Guide** `camiguin-honeymoon` | Camiguin honeymoon | Highest-margin audience and the most on-brand. Signature experiences (Almusal sa Bahay, Sunrise Saludo, La Merienda, Tahimik Nights) do the selling. Deep-links to the glamping and seaview rooms. |
| 8 | **Climbing Mt. Hibok-Hibok: The Honest Trekking Guide** `hibok-hibok-hike` | Mt Hibok-Hibok hike | Strong E-E-A-T play via the local guides we already partner with (see `/community`). Needs real numbers: permit, guide fee, start time, duration, difficulty, what the summit actually looks like. **Verify current fees with the guides before publishing.** |

---

## 4. Months 2–6 — consolidation (2/month)

| Month | New articles | Maintenance |
|---|---|---|
| **Sep 2026** | Mantigue Island & the Giant Clam Sanctuary · Camiguin Hot Springs (Ardent, Sto. Niño, Bura) | Refresh the Lanzones article with the confirmed schedule the week it's announced |
| **Oct 2026** | What to Eat in Camiguin · Camiguin with Kids: Family Guide | Post-festival: add real photos + a "what it was actually like" section to the Lanzones piece — this is what makes it win 2027 |
| **Nov 2026** | Sunken Cemetery & the Church Ruins · Camiguin vs Siargao | Refresh `how-to-get-to-camiguin-from-cebu` with the current Cebgo timetable |
| **Dec 2026** | Katibawasan & Tuasan Falls · Diving in Camiguin (with Scuba de Oro) | Update all `dateModified` on 2026 guides; re-verify prices in `camiguin-travel-cost` |
| **Jan 2027** | What to Pack for Camiguin · Camiguin for Digital Nomads | Q1 review: prune or merge anything with zero impressions after 90 days |
| **Feb 2027** | Weddings & Elopements at Txaleta · Camiguin vs Bohol | Full-library refresh pass; roll 2026 titles to 2027 |

**Actual output has run ahead of this table.** By October 2026 the library holds 31 English guides,
including every article listed above for Sep–Dec plus four island comparisons, three Philippines-level
pillars and a food cluster. The two added in **October 2026** came off the backlog below rather than the
table above:

- **`getting-around-camiguin`** — "how to get around Camiguin". The last practical gap in the Camiguin
  cluster: the ring road, scooter/SUV/driver rates, multicabs, tricycles, habal-habal, the two ports, and
  the honest warning about an unlit road at night. Required demoting a colliding section and FAQ in
  `camiguin-itinerary` (§6).
- **`best-beaches-in-the-philippines`** — "best beaches in the Philippines". Top-of-funnel volume, built on
  a four-category frame (walk-out strips, offshore islands, sandbars, surf coasts) that lets the honest
  black-sand admission do the converting. Feeds `best-islands-in-the-philippines`.

Four more followed later in **October 2026**, chosen for AI-answer visibility and local
intent rather than raw volume:

- **`camiguin-travel-tips`** — ATMs, the SIM-registration rule, tap water, power, medical,
  what closes on a Sunday. The answer-engine workhorse: every section is a short extractable
  fact, and almost none of it is published anywhere else.
- **`mambajao-camiguin`** — the town entity page. Builds out the geo entity the business sits
  inside (barangay by barangay, the airport, both ports, the market), which is the content
  side of local-pack and "near me" visibility. Carries `City` schema with the Google-matched pin.
- **`camiguin-sunset-spots`** — captures "best view in Camiguin" without colliding with
  `where-to-stay`, because the page is about viewpoints rather than rooms. Signature insight:
  the sunset azimuth swings about 45° through the year, so the right coast in June is the
  wrong one in January.
- **`diving-in-camiguin`** — the last activity gap. Named dive sites (entity density is what
  the answer engines quote) plus the Scuba de Oro partnership for E-E-A-T.

**On "best restaurants near me" and "best view hotel Mambajao":** these are not won with
articles. The levers are the Google Business Profile, NAP consistency, the `Resort` /
`LodgingBusiness` node (already complete, carrying Google's own pin) and real reviews — which
are blocked behind the placeholder testimonials at §8 P1 item 7. **That item is now the
highest-value job on this plan**, ahead of any further article.

**Known debt found while auditing §6 compliance (Oct 2026):** twelve FAQ questions are
duplicated verbatim across older articles — "How many days do you need in Camiguin?" appears
on four pages, "Is Camiguin worth visiting?" on three — each one mirrored into its own
`FAQPage` schema. None of the 2026 articles are involved. Worth one cleanup pass.

**Note on the "best places to visit in Camiguin" / "what to do in Camiguin" idea:** already owned by
`things-to-do-in-camiguin`, which targets both as keywords. A second page on either is a §6 collision, not
a new article. Same verdict for **"best places to stay in Camiguin"**, which is already a declared
keyword on `where-to-stay-in-camiguin` (5,300 words, 13 FAQs).

### November 2026 — two articles, and a factual correction that had to come first

- **`best-clifftop-resort-in-camiguin`** — built on the mechanic that demonstrably works for
  `best-paella-in-camiguin` (which now surfaces in ChatGPT answers): claim it outright, declare the
  bias in the first paragraph, then hand the reader objective tests and submit to them in public.
  Five tests of a clifftop — real height from the room, open horizon, the hour the orientation
  gives you, water access, noise — and we fail one of them on the page. Targets "best view hotel
  in Camiguin" and "clifftop hotel Camiguin", neither of which `where-to-stay` claims.
- **`glamping-in-camiguin`** — merges the glamping category with "unique places to stay", so the
  page answers both the narrow booking query and the broad one. Near-zero competition on-island.
  The section arguing *against* booking it (no air conditioning, rain on canvas, wind, not for
  children) is longer than the section selling it, which is the part that earns the citation.

**⚠ Orientation correction (2 Nov 2026).** The site asserted throughout that the property sits on
Camiguin's **north-west coast** with a **west-facing, sunset** outlook. It does not. The pin in
`site.ts` (9.2120935, 124.7671187 — Google's own, confirmed on the property) is **10.4 km east of
Hibok-Hibok**, 7 km from the poblacion and 5 km north of Benoni: an **east-facing cliff**. Booking
corroborates the distance (7.1 km from Mambajao) and labels the property near Hubangon and Mahinog.

At 9.21°N the sunrise azimuth runs **66°–114°**, all of it open water — so the sunrise is visible
over the sea **every day of the year**, which is a stronger and more defensible claim than the
seasonal sunset the copy had been making. Sunset runs 246°–294°, behind the island.

Corrected across: `site.ts` (glamping description, evening dining story, location body, a
placeholder testimonial), `dining.ts` and `about.ts` in **all six locales**, the `/dining` and
`/gallery` metadata, and seven guides — `camiguin-sunset-spots` (byline, hero image, section 3,
closing, plus a new section on the sunrise/sunset trade by coast), `where-to-stay-in-camiguin`
(the resort was filed under Naasag/Kuguita; the east-facing cliffs are now a seventh area),
`camiguin-honeymoon`, `best-time-to-visit-camiguin`, `mambajao-camiguin`, and
`sunken-cemetery-camiguin` in EN/JA/KO, whose hero was our sunrise photo captioned as a sunset.

**Both open questions closed by the client, 2 Nov 2026.** The airport really is **15 minutes**, so
`airportNote` stands as written and the 20-minute / 6-mile figure on Booking and Expedia is their
estimate rather than ours — no change made. And **there is a path down the cliff to the water**, so
test 4 of the clifftop article was rewritten from a loss to a qualified pass: a descent you make
once or twice in a stay, not a beach you step onto, with the pool still carrying the afternoons.
That leaves the scorecard at four of five with one qualified, which is a stronger result than the
article originally claimed and is still not a clean sweep.

### November 2026 — a second pair, pulled forward from January

Requested on 10 Nov 2026 on top of the clifftop and glamping pair, so **November carries four
English articles, not two**. Both topics come from the Jan 2027 row of the table above, which is
now empty. Library: **39 English guides.**

- **`what-to-pack-for-camiguin`** — "what to pack for Camiguin" / "Camiguin packing list". The
  angle no generic Philippine list has: pack for rock and black sand, not powder beaches. The
  concept explained to the bottom is albedo (black sand absorbs, the white sandbar reflects UV
  from below), with the shadow rule as the test a reader can run on any beach. The hard current
  fact is the cabin allowance: Cebu Pacific mainline went to 10 kg from 15 Sep 2026, but the
  Cebgo (DG) turboprop that flies Cebu–Camiguin stayed at 7 kg (press reports, confirmed by the
  client 10 Nov 2026). The honest bit is
  ours: seven kilometres from the pharmacies, and a shore of rock.
- **`camiguin-digital-nomads`** — "Camiguin digital nomad" / "working remotely in Camiguin".
  Written against itself, consistent with `camiguin-vs-siargao` and `camiguin-travel-tips`:
  Camiguin is not a nomad base, and the page says who should go to Siargao or Cebu City
  instead. What it does argue is narrower — a two- to four-week async sprint, and a UTC+8 clock
  that puts a European working day in the island's afternoon. The concept is redundancy
  arithmetic (two independent 95% links cut monthly downtime from 36 hours to under 2).

**§6 compliance.** `best-time-to-visit-camiguin` carried an H2 "What to pack, by season", which
is the new article's keyword. Demoted to "What the season changes in your bag" — one paragraph
plus a link. Inbound links added from `best-time-to-visit`, `camiguin-travel-tips` (twice — one
per article), `glamping-in-camiguin`, `hibok-hibok-hike`, `camiguin-vs-siargao` and
`where-to-stay-in-camiguin`.

**Confirmed by the client, 10 Nov 2026:** the resort Wi-Fi is **Starlink**, and the **generator
runs the router**. Both are now stated in resort voice in `camiguin-digital-nomads`,
`camiguin-travel-tips` and `where-to-stay-in-camiguin`. The KO/JA where-to-stay translations do
not mention either fact yet. The Cebgo 7 kg allowance is no longer hedged.

**Still needs the client:**

1. **A Wi-Fi speed test from the Premier Seaview Suite** (upload and download, evening). The
   nomad article deliberately prints no number and tells readers to ask us for one — so somebody
   at the front desk has to be ready to send that screenshot.
2. **Long-stay / monthly pricing.** The article tells remote workers to ask about it. If there is
   no such thing, that sentence should change.
3. **The digital nomad visa** (EO 86, Apr 2025) and the BI field office in Mambajao are stated
   with hedges — re-check both when the article is next refreshed.

**Further backlog** if the cadence stays at 2/week: the 64km ring road self-drive guide ·
Camiguin in 2 days · solo travel in Camiguin · Camiguin for seniors/accessibility · the Walkway
to the Old Volcano · Camiguin's beaches ranked · lanzones and what else grows here · Camiguin
travel safety · scuba vs snorkel · Camiguin's seven volcanoes explained · Filipino-Spanish food
explained · a Camiguin packing list for the green season · Camiguin nightlife (honestly: there
isn't any, and that ranks) · how locals spend a Sunday · Camiguin photography spots ·
Weddings & elopements at Txaleta.

### November 2026 — a third pair, picked from the backlog

Requested on 18 Nov 2026 on top of the clifftop/glamping and packing/nomad pairs, so **November
now carries six English articles.** Library: **41 English guides.** The brief's contracted scope
was 8 articles; this is 33 past it — raise scope with the client before the next invoice, per the
standing note on this engagement.

- **`camiguin-from-cagayan-de-oro`** — "Camiguin from Cagayan de Oro" / "Laguindingan to Camiguin".
  The last transport-gateway gap: Laguindingan airport sits west of CDO, Balingoan port sits east
  of it, and nobody writes that down. Required demoting the "Cagayan de Oro to Camiguin, on its
  own" section in `how-to-get-to-camiguin-from-manila` to a short paragraph plus a link — a §6
  collision avoided the same way the packing-list demotion was handled.
- **`camiguin-faq`** — the FAQ mega-page from the backlog. A single hub answering ~28 top-of-funnel
  questions in fresh wording, each linking out to its deep-dive guide. **Does not yet resolve** the
  "known debt" noted above (twelve FAQ questions duplicated verbatim across older articles) — this
  page adds a 29th place some of those questions are answered, not a replacement for the still-open
  cleanup pass. That pass should eventually point the older per-article FAQs back to this hub rather
  than restating them.

### November 2026 — a fourth pair, for Christmas

Requested on 30 Nov 2026 to bring **November to eight English articles** (two a week). Library:
**43 English guides.** Both are dated 30 Nov 2026 and are time-critical: search demand for both
peaks in the three weeks before Christmas, so they should go live and be submitted to Search
Console the day they ship. They mirror the existing pair `best-time-to-visit-camiguin` /
`best-time-to-visit-the-philippines`: one island page, one country page, cross-linked.

- **`christmas-in-camiguin`** — "Christmas in Camiguin" / "Camiguin in December" / "New Year in
  Camiguin". The angle no list has: Camiguin is sold as a quiet escape, but for 22 Dec – 3 Jan it is
  the fullest the island gets, because its own families come home. Recommends 15–22 December as
  the sweet spot (Simbang Gabi from the 16th, rooms still findable). The concept explained to the
  bottom is the 2026 holiday arithmetic: Christmas Eve on a Thursday plus Rizal Day on a Wednesday
  gives an eleven-day break, which is why that window sells out. The signature fact is ours: the
  sun rises at about 05:50 at azimuth ~114° through the whole novena, so a dawn mass in Mambajao
  ending by 05:30 still leaves time for the sunrise from the cliff (computed from the `site.ts`
  pin). The honest section talks guests *out of* the glamping tent for a December week — consistent
  with `glamping-in-camiguin`.
- **`christmas-in-the-philippines`** — "Christmas in the Philippines" / "where to spend Christmas in
  the Philippines" / "Noche Buena" / "Simbang Gabi". The Filipino-Spanish angle is the E-E-A-T
  hook: Noche Buena, Misa de Gallo and aguinaldo are Spanish words for Filipino things, and that
  is the kitchen's own heritage. Carries the 2026–27 dates table, a where-to-spend table built on
  the same amihan logic as the season pillar, and the December storm record (Sendong 2011, Pablo
  2012, Odette 2021).

**§6 compliance.** `best-time-to-visit-the-philippines` declares "Philippines in December" as a
keyword and has the FAQ "Is December a good time to visit the Philippines?", so the new country
page targets neither; it links to the pillar for weather instead. The Camiguin page does not
restate "Does Camiguin get typhoons?", "Which month is Camiguin busiest?" or "When should I book
to get a room?" — it links to the season guide for them. All 24 new FAQ questions were checked
against the library for verbatim duplicates. Inbound links added from `best-time-to-visit-camiguin`,
`best-time-to-visit-the-philippines`, `camiguin-travel-tips`, `philippines-trip-cost` and
`where-to-stay-in-camiguin` (body text only, so no `FAQPage` schema changed).

**Sources for the hard facts:** holiday status from Proclamation No. 1006 (s. 2025) — 24 Dec 2026
was added as a special non-working day; 25 Dec, 30 Dec and 1 Jan are regular holidays; 8 and 31
Dec special. The 2025 Camiguin programme (provincial tree lit 28 Nov 2025 at the Ugmad Site,
*Sidlak sa Pasko* display to 31 Dec) is from PIA; Catarman's *Pasko sa Catarman* village from the
LGU's own site. Giant Lantern Festival 2025 = 13 Dec, Robinsons Starmills (SunStar). The 2026
Camiguin programme was **not** published when written, and both articles say so.

**Still needs the client:**

1. **What the resort does on 24 and 31 December** — a Noche Buena or Media Noche dinner, set menu,
   or nothing. The Camiguin article only tells guests to ask; if there is a dinner, it should say
   so and the country article's "book the hotel's Christmas Eve dinner" advice can point to it.
2. **Restaurant hours on 24, 25 and 31 December and 1 January.**
3. **Holiday booking conditions** — minimum stay or peak rates over Christmas–New Year. The country
   article warns readers that many resorts have them.
4. **The nearest parish and its 2026 Simbang Gabi times**, so the front desk can answer the
   question the article tells guests to ask.
5. **Availability for 22 Dec – 3 Jan.** The article tells late bookers to check before buying
   flights; if the resort is already full, the front desk should be ready to suggest 15–22 Dec.

**Inconsistency found while writing:** `glamping-in-camiguin` says the heavier rain runs "roughly
June to November", with an amihan spell December–February; the season pillar says November–January
is wettest. The new articles follow the pillar. The glamping sentence should be aligned.

### December 2026 — the first pair: New Year's Eve, and the Spanish half of the kitchen

Requested on 1 Dec 2026; both dated that day. Library: **45 English guides.**

- **`new-years-eve-in-the-philippines`** — "New Year's Eve in the Philippines" / "Media Noche" /
  "Filipino New Year traditions" / "where to spend New Year in the Philippines". Hook: a private
  night held in public — every family at its own gate, the whole country at the same minute. The
  concept explained to the bottom is the twelve: Spain's *doce uvas* plus the Chinese-Filipino
  belief in round things, which is how twelve grapes became twelve round fruits. Hard facts: DOH
  firework injuries **720** from 21 Dec 2025 to 5 Jan 2026 (down ~14% from 834), more than half
  aged 19 or under; EO 28 (2017); Davao's ban. Manila venues are given **as the 2025 countdown**
  (Ayala Avenue, BGC, Eastwood, Okada, Quezon Memorial Circle and Nova Park, Bridgetowne, MOA) —
  the 2026 line-up was not out yet, and the article says so. A first-sunrise section speaks to
  the JA/KO audience (5:55 am, az ~113° from the cliff on 1 Jan).
- **`spanish-influence-on-filipino-food`** — "Spanish influence on Filipino food" / "Filipino
  dishes with Spanish names" / "is adobo Spanish". The thesis is Doreen Fernandez's: Spanish food
  arrived as the cooking of the colonial elite, so it became *fiesta* food — which is why the
  Noche Buena table is the most Spanish meal of the year. An 18-row table of Spanish names and
  what they became (adobo, callos, morcon, menudo, turon/turrón…), a menu-reading glossary, and
  the honest section (most of it would not be recognised in Madrid; the egg-white church mortar
  story is probably a myth). Our own menu items are named only where `menu.ts` and `site.ts`
  carry them; lengua, morcon and embutido are stated as *not* on the everyday menu.

**§6 compliance.** The new NYE page takes the New Year keyword and questions away from
`christmas-in-the-philippines`: its keyword "New Year in the Philippines" is removed, its H2
"New Year's Eve: Media Noche…" is demoted to a one-paragraph teaser + link, its "What is open on
Christmas Day and New Year's Day" H2 becomes Christmas-only, and its two New Year FAQs ("How do
Filipinos celebrate New Year's Eve?", "Is New Year's Eve safe in the Philippines?") are replaced
by "What is a parol?" and "Do Filipinos give gifts at Christmas?" — both answered in its body.
Fence regenerated. `christmas-in-camiguin` keeps "New Year in Camiguin" (island-level, same
pattern as the two best-time pages). The food page avoids every paella question
`best-paella-in-camiguin` owns and the "Is there Spanish food in Camiguin?" FAQ of
`best-restaurant-in-camiguin`. Inbound links added from `christmas-in-camiguin`,
`christmas-in-the-philippines` and `what-to-eat-in-camiguin`.

**Still needs the client:** whether the resort runs a **New Year's Eve dinner** (set menu,
compulsory or not) and whether the restaurant is open on 1 January. The NYE page says many
resorts make the dinner compulsory; ours should say what we do.

### December 2026 — the second pair: the volcanoes, and the festival year

Requested on 7 Dec 2026; both dated that day. Library: **47 English guides.**

- **`camiguin-volcanoes`** — "Camiguin volcanoes" / "how many volcanoes in Camiguin" / "is
  Hibok-Hibok active" / "Hibok-Hibok eruption 1951". The entity hub the "seven volcanoes" line on
  eight of our pages never explained. Hook: published the week of the **75th anniversary of
  4 December 1951** (PHIVOLCS unveiled a marker at Mambajao Municipal Hall on 22 Jul 2026). The
  concept explained to the bottom is the count: **1 active (PHIVOLCS), 4 stratovolcanoes (GVP, UP
  Resilience Institute), 7 (tourism), 9 (regional press), 12+ named domes**. Hard facts: eruption
  table 1827 to 1953; RA 766 of 20 Jun 1952 created COMVOL; Alert Level 0 "for several decades"
  (Bacolcol, Jul 2026); provincial population figures ~69,000 to ~34,000, census 64,247 (1990)
  and 74,232 (2000); the April 2026 AI-generated "eruption" debunked by Vera Files; the 2001
  Nanang flash floods as the hazard that actually matters. The 1951 death toll is given as a range
  with sources, not a number.
- **`festivals-in-the-philippines`** — "festivals in the Philippines" / "Sinulog 2027" /
  "Ati-Atihan 2027" / "Dinagyang 2027" / "Panagbenga 2027". Thesis: two kinds of festival, the
  fiesta and the capital-F Festival, and most of the famous ones were created between 1968 and
  1996 (Dinagyang 1968/1977, Lanzones 1979, Sinulog 1980, MassKara 1980, Kadayawan 1986,
  Panagbenga 1996). 2027 dates: Sinulog 17 Jan (announced, "austere" for fuel costs), Ati-Atihan
  17 Jan and Dinagyang 24 Jan (by rule), Holy Week 21 to 28 Mar, Pahiyas 15 May. Panagbenga's 2027
  parades were **not yet announced** and the page says so. Camiguin's Panaad (22,344 pilgrims in
  2024, PIA) gets its first mention anywhere on the site. Zamboanga's Hermosa festival is left out
  deliberately, to stay consistent with `is-the-philippines-safe`.

**§6 compliance.** Neither page's keywords collide with an existing guide. The volcano page keeps
off every Hibok-Hibok climbing question (`hibok-hibok-hike` owns height, permit, difficulty and
safety-to-climb), off "What caused the Sunken Cemetery?" (its 1871 section is a short teaser,
H2 phrased around Mt. Vulcan rather than the cemetery) and off Mambajao's 1951 town story, which it
links. The festival page avoids the Lanzones Festival's own questions and leaves Christmas and New
Year to their guides. Inbound links added from `hibok-hibok-hike`, `mambajao-camiguin`,
`sunken-cemetery-camiguin`, `things-to-do-in-camiguin` (volcanoes) and from
`camiguin-lanzones-festival`, `best-time-to-visit-the-philippines`, `christmas-in-the-philippines`,
`best-time-to-visit-camiguin` (festivals).

**Two corrections made on the way.** `mambajao-camiguin` said Camiguin's population is "smaller
than it was in living memory"; the 2024 census (94,892) says otherwise, so the sentence now says
the island took until the 1990s to recover. `hibok-hibok-hike` called Hibok-Hibok "the youngest"
of the volcanoes (body and FAQ, fence included); Mt. Vulcan, born 1871, is younger, so it now
reads "the only active volcano on Camiguin".

### December 2026 — the third pair: two awards, two different winners

Requested on 14 Dec 2026; both dated that day. Library: **49 English guides.** December now carries
six. The two awards are separate and must stay separate in every piece of copy:

| | Winner | Award | Given by | Date |
|---|---|---|---|---|
| 1 | **Txaleta de Camiguin** (the resort) | Best Mabuhay Accommodation, Garbo sa Mambajao Excellence Award | Municipality of Mambajao | 12 Dec 2026 |
| 2 | **Cafe Mamba** (the restaurant) | First Place, Noche Buena sa Camiguin | Province of Camiguin | 4 Dec 2026 |

- **`award-winning-resort-in-camiguin`** — "award-winning resort in Camiguin" / "what is Mabuhay
  Accommodation" / "Garbo sa Mambajao". Instead of a press release, it explains the category, which
  nobody else does: the Department of Tourism's five lodging types and the fact that only three of
  them can carry stars (MC 2018-03, read at the Supreme Court E-Library). Then it puts six
  questions to our own award in public and fails two.
- **`noche-buena-menu`** — "Noche Buena menu" / "Noche Buena menu ideas" / "Noche Buena budget
  2026". **Time-critical: the demand ends on 24 December.** The concept explained to the bottom is
  the clock: which dishes survive the wait until midnight and why (collagen versus lean muscle).
  Price facts from GMA (DTI's 2025 sample basket, ₱526) and Context.ph (the 2026 guide).

**On the site.** `src/lib/awards.ts` is the single source. It feeds an "Awards" section on the
homepage (between the reviews and the press), a Cafe Mamba block on `/dining`, the schema.org
`award` property (the resort's on `Resort`, the restaurant's on `Restaurant`) and `/llms.txt`.
Localized in all six languages; award names stay as printed. Photos are in `public/images/awards/`,
with GPS and camera metadata removed.

**§6 compliance.** `christmas-in-the-philippines` gives up the keywords "Noche Buena" and "Filipino
Christmas food" and links to the menu page; it keeps the "What is Noche Buena?" FAQ. The award page
does not target "best resort in Camiguin", which `where-to-stay-in-camiguin` declares. All 20 FAQ
questions were checked for verbatim duplicates. `christmas-in-camiguin` now carries the 2026 theme
and competition date, and `best-restaurant-in-camiguin` carries the first place (both `updated`).
A leftover "sunset side" in the restaurant guide's table was corrected to "sunrise side".

**Still needs the client:**

1. **The competition menu.** The three dishes were read off the card in the photograph (the third,
   patatas bravas, is partly hidden by a light). A second card on the table was not legible.
2. **Which Department of Tourism category the resort is accredited under**, and until when. The
   award page deliberately does not say.
3. **Cafe Mamba's hours on 24, 25 and 31 December**, still open from the Christmas pair.

### December 2026 — the glamping list

Requested on 14 Dec 2026, after the awards pair. Library: **50 English guides**; December carries seven.

- **`glamping-in-the-philippines`** — "best glamping in the Philippines" / "glamping Philippines" /
  "top 10 glamping resorts in the Philippines". Chosen over "best resorts in the Philippines": on
  Google Trends (worldwide, 12 months, read 14 Dec 2026) "glamping philippines" averaged 17 against
  26 for "best resorts in the philippines", and the resort query is held by international chains.
  The lists we could read that rank for it date from 2020 and 2023, plus one from October 2026 with
  no per-site detail. Ours puts cooling, bathroom and dinner side by side in one table, which none of those three do.

**The rule this page lives by.** We are on the list and we wrote it, so the first line says so, the
order is geographic and not a ranking, every entry has a catch (ours has four), and the page says we
have not stayed in the other nine. Keep all four if it is ever edited. Never turn it into "#1".

**Facts worth keeping current** (all read 14 Dec 2026): Booking.com shows Txaleta at 9.3 from 80
reviews and lists it under "Most booked glamping sites in the Philippines this month". The score is
for the whole resort, not the domes. Refresh the scores and the Sumilon restaurant note (due to end
before 15 Feb 2027) at the next quarterly pass.

**§6 compliance.** `glamping-in-camiguin` gives up "glamping Philippines", "dome tent Philippines" and
"unusual places to stay in the Philippines", and links up to the new page. `camiguin-honeymoon` said
the *sunset* comes into the dome; the cliff faces east, so it now says sunrise.

**Getting onto other people's lists** is the faster half of this goal. Two realistic targets:
bestphilippinestravelguide.com (updated Oct 2026, has a contact page) and jonesaroundtheworld.com
(2023, contact page). No outreach has been sent.

**Still needs the client:** which year is right. The logo says "Desde 2023" and the Booking.com listing is named
"Txaleta de Camiguin desde 2024". The article says "only a few years old" until this is settled.

### December 2026 — the romantic list and the homepage

Requested on 15 Dec 2026. Library: **51 English guides**; December carries eight, which meets the target.

- **`romantic-getaways-in-the-philippines`** — "romantic getaways in the Philippines" / "romantic
  places in the Philippines" / "Valentine's Day Philippines 2027". Google autocomplete (15 Dec 2026)
  offers "romantic getaways philippines", "most romantic places in philippines", "romantic resorts
  philippines" and "places to visit in philippines for couples". Published in mid-December so it has
  time to settle before the February peak.

**Same rules as the glamping list:** ten places, roughly north to south, ours is tenth and says so in
the first line, every entry has a catch, and the page says we have not stayed at the hotels in the
other nine. It lists destinations, not resorts, for that reason.

**Facts to re-check before February 2027:** Valentine's Day 2027 is a Sunday and not a holiday;
Chinese New Year (6 Feb 2027) is an additional special non-working day under Proclamation No. 1427;
EDSA (25 Feb) is a special working day; Panagbenga 2027 parade dates were not yet announced; flight
trackers showed no direct Manila–El Nido (Lio) flights after March 2026, only Clark.

**§6 compliance.** `camiguin-honeymoon` gives up "romantic islands Philippines" and "best island for
couples Philippines". Links into the new page from `camiguin-honeymoon`, `best-islands-in-the-philippines`
and `festivals-in-the-philippines`.

**Outreach.** Drafts for bestphilippinestravelguide.com, jonesaroundtheworld.com and chillandtravel.com
were written for the client to send. Checked 14–15 Dec 2026: Rappler (Majestic Million #5,264) blocks
OpenAI's crawlers in robots.txt; Jones Around the World is the strongest of the blogs (#230,155); the
others are outside the top million. Rappler's Nov 2026 piece still needs asking for a link.

**Homepage (same day).** The accommodation section now shows only the three `featuredRoomOrder` rooms
plus a "See all rooms" link (page about a fifth shorter on desktop, a quarter on mobile); the
"Effortless by Design" section is gone; the Mabuhay plaque is a straight-on photo. Room text from
Cloudbeds is entity-decoded. Known gap: with `bookingProvider = "cloudbeds"`, `/book` ignores
`?room=`, so the room links on the cards and in the guides open the booking engine with no room chosen.

---

## 5. Internal linking — the rule set

This is where most hotel blogs leak all their value. Enforce it.

**The topology:**

```
                    /guides  (hub)
                        │
   ┌────────────────────┼────────────────────┐
   │                    │                    │
DISCOVERY           PLANNING             MONEY PAGES
best-islands ──► camiguin-vs-siquijor ──► where-to-stay ──► /book
                 best-time-to-visit  ──► camiguin-itinerary
                 how-to-get-to       ──► travel-cost
                        │
                 ATTRACTIONS (things-to-do hub)
                 white-island · hibok-hibok · mantigue · springs · falls
                        │
                 AUDIENCE
                 honeymoon · family · birdwatching
```

**Rules:**

1. **Every new article links to at least 3 existing guides**, in body prose, with descriptive
   anchor text — never "click here", never the bare URL.
2. **Every new article gets at least 2 links back from older articles.** Retrofitting these is
   not optional; it is how a new page inherits authority. Done for articles 1–2 already.
3. **Every article links to `/book` at least twice** — once mid-body, once in the closing CTA —
   plus one deep-link to a specific room via `/book?room=<slug>` where it's natural.
4. **Anchor text must vary.** Five links all reading "where to stay in Camiguin" looks
   manufactured. Mix exact, partial and natural phrasing.
5. **Attraction articles link up to `things-to-do-in-camiguin`; it links down to all of them.**
   Classic hub-and-spoke.
6. **Money pages link out too.** `/accommodation` and `/dining` should each carry 2–3 links into
   the guides — currently they carry none, which wastes the strongest pages on the site.

---

## 6. Anti-cannibalization — already applied, keep applying

Two pages chasing one keyword means Google picks the weaker one, or neither. When articles 1–2
were added, four collisions existed in the older set. All four were fixed on 10 Aug 2026:

| Where | Was | Now |
|---|---|---|
| `camiguin-itinerary` H2 | "Where to stay in Camiguin: base yourself in Mambajao" | "Your base for these three days" + link to the new page |
| `camiguin-itinerary` H2 + FAQ | "When is the best time to visit Camiguin?" | "Which months suit this itinerary best" + link to the season pillar |
| `camiguin-itinerary` keywords | targeted `where to stay in Camiguin Mambajao` | swapped for `Camiguin 3 days 2 nights itinerary` |
| `best-islands` FAQ | "When is the best time to visit Camiguin?" | "Which months are most reliable for island-hopping in Camiguin?" |

A factual inconsistency was corrected in the same pass: two older guides claimed the dry season
ran "March to early November" / "March to early June". It is **March–May**, and Google notices
when a site contradicts itself on a fact it has structured data for.

**The standing rule:** before writing, grep the library for the primary keyword. If an existing
article has it as an H2 or an FAQ question, either demote that section to a one-line teaser with
a link, or don't write the new article.

```bash
grep -rin "your primary keyword" src/content/guides/
```

---

## 7. The on-page template

What makes the existing articles work — replicate exactly.

**Frontmatter:** `title` (≤60 chars where possible, year in parentheses for freshness),
`description` (150–160 chars, primary keyword in the first half, written as a promise not a
summary), `slug`, `primaryKeyword`, `keywords` (7–11, including the question forms people
actually type), `date`, `author`, `image`, `imageAlt`.

**Body structure:**

1. **H1** = the title, once. The loader strips it and the hero renders it.
2. **A hook that isn't a hook.** Open by contradicting the generic advice, then earn it.
3. **"The short answer"** — a bulleted verdict in the first 150 words. This is what gets lifted
   into AI Overviews and featured snippets, and it's why readers stay.
4. **A comparison table early.** Screenshot-able. Tables win position zero.
5. **H2s phrased as the queries people type**, not as clever headlines.
6. **The honest section.** Every article names something we lose at: black sand, rain, no
   nightlife, Siquijor's better diving access. This is the trust engine.
7. **3+ internal links, 2 CTAs.**
8. **FAQ: 10–12 questions**, each answered in 40–80 words, mirrored exactly into `FAQPage`
   JSON-LD.
9. **"Come home to Camiguin"** closing + contact block + the `More Than a Resort` signoff.
10. **JSON-LD fence** at the very end: `BlogPosting` + `FAQPage` in an `@graph`, absolute URLs,
    `datePublished` = `dateModified` on first publish.

**Length:** 3,500–4,500 words. Not for the word count — because that's what it takes to answer
a travel-planning question completely, and completeness is what ranks.

**Voice:** first-person plural, present tense, British-leaning spelling to match the existing
set, em-dashes, no exclamation marks, no "nestled", no "hidden gem" unless we're arguing with it.

---

## 8. Technical SEO backlog

Ordered by impact-to-effort. **P0 items are worth more than the next four articles.**

### P0 — DONE ✅ (10 Aug 2026)

**1. Six-language duplicate content on every guide — fixed.**
Guide bodies were English-only, but `/[lang]/guides/[slug]` prerendered them under all six
locales (**42 guide URLs for 7 articles**) and `sitemap.ts` declared each as a legitimate
`hreflang` alternate — telling Google six identical English pages were six translations.
Rebuilt as a real translation system (see §13). Build now emits **7 URLs for 7 articles**, and
each translation added creates a genuinely new URL rather than a duplicate.

**2. Breadcrumb + CollectionPage JSON-LD ignored the locale — fixed.**
Both hardcoded `${site.url}/guides/...` on every language version. Now routed through
`localePath()`, with `inLanguage` set on the collection.

**3. `getRelatedGuides()` now matches on shared keywords** instead of returning the first three
in `ORDER`, and stays inside the reader's language.

**4. `openGraph.publishedTime` / `modifiedTime` / `authors`** added to article metadata.

### P1 — this month

**5. Guide hero images are PNG.** `public/images/guides/*.png` are the LCP element on every
article. Convert to WebP (or AVIF) — typically a 60–80% size cut and a direct Core Web Vitals win.

**6. No named author.** `author` is the Organization on every article. For a
"written by people who live here" strategy, a **named `Person` author with a real bio page** is
the strongest available E-E-A-T signal and costs one page. Add `/about/authors`, reference it from
each article's JSON-LD `author`.

**7. Placeholder testimonials — and a correction to what this item used to say.**
The three homepage quotes were invented. `testimonials` in `src/lib/site.ts` now carries a
`verified` flag, only verified entries render, and the "read all reviews on Google" link
appears only once one exists — so the placeholders vanish the moment a real review is added
and we never imply invented praise came from Google.

**This item previously said to add `Review`/`AggregateRating` schema once the reviews were
real. Do not.** Google has not shown review snippets for *self-serving* reviews — reviews
about us, hosted by us — on `LocalBusiness` or `Organization` since September 2019, and that
explicitly includes reviews injected by a third-party widget, because embedding one still
means we control the process. It is not a manual-action risk; it simply produces nothing.
The stars we get in search come from the Google Business Profile. The reviews on this site
exist to convince readers and to give the AI answer engines something real to quote.

**A second distinction worth keeping straight, because it decides where effort goes:**

| Goal | What moves it |
|---|---|
| Conversion, and being quoted by ChatGPT / AI Overviews | Reviews **displayed on this site** |
| Local pack — "near me", "hotels in Mambajao" | Reviews **collected on Google**: count, recency, and the words guests use in them |

Displaying reviews does nothing for the second row. Collecting them is a separate, higher-value
project: the GBP short review link in the post-stay email, asked for at checkout.

**Not the Places API.** It returns a maximum of 5 reviews, needs billing, and its policy
forbids caching or storing Places content beyond narrow exceptions (the place ID indefinitely,
lat/lng for 30 days) — which rules out baking review text into a statically prerendered page.
Hand-curated quotes we have permission to use are ours to keep, and they sit in the HTML
permanently where the answer engines can read them.

### P2 — this quarter

8. **Table of contents** on articles over 3,000 words (jump links also produce sitelinks in the SERP).
9. **`LodgingBusiness` schema** on `/` and `/accommodation` with address, geo, amenities, price range — verify what exists today before adding.
10. **Links from money pages into the guides** (§5 rule 6).
11. **Image filenames and alt text** on new uploads: `white-island-sandbar-sunrise.webp`, not `IMG_2043.webp`.
12. **Google Business Profile** — post the guides there; strongest local-pack signal available to a resort.

---

## 9. Distribution — publishing isn't the job

An article with no promotion takes twice as long to rank.

- **Google Search Console:** submit each URL for indexing on publish day. Non-negotiable.
- **Facebook / Instagram:** each article yields 3–5 posts. The comparison tables perform as carousels; the "short answer" section is a caption.
- **The concierge chatbot** (CloudReef, cross-origin iframe) should be able to cite the guides. Its answers about seasons and rooms and the new articles must agree.
- **Reddit r/Philippines, r/PHTravel and the Camiguin Facebook groups:** answer real questions genuinely, link only where it actually helps. Every existing article was written against questions asked in those threads — go back and answer them.
- **Local partners** (`/community`: Scuba de Oro, Natalia Sea Glass, the Hibok-Hibok guides) are natural, legitimate reciprocal links.
- **Guest email:** a pre-arrival email linking the best-time and things-to-do guides reduces front-desk questions and lifts dwell time.

---

## 10. Measurement

**Set up first (week 1):** GSC verified with the sitemap submitted; a GSC filter saved for
`/guides/`; the seven primary keywords tracked weekly in a sheet.

**Report monthly:**

| Metric | Source | Target by Feb 2027 |
|---|---|---|
| Guide impressions/month | GSC | 25,000+ |
| Guide clicks/month | GSC | 1,200+ |
| Primary keywords in top 10 | GSC | 6 of 15 |
| Guide → `/book` click-through | Vercel Analytics (`analytics-beacon.tsx`) | 4%+ |
| Direct bookings attributed to organic | Cloudbeds | the only number that matters |

**Reviews:** monthly on the numbers, quarterly on the strategy. At 90 days, any article with
zero impressions gets diagnosed (indexed? cannibalized? wrong intent?) and either fixed or merged.

**Expectation to set with the client now:** nothing meaningful will show in September. The
sprint's return lands in November–January — which, conveniently, is when people book the
March–May dry season.

---

## 11. Article brief template

Copy this per article before writing.

```yaml
slug:
primary keyword:
secondary keywords:        # 7-11, include question forms
search intent:             # informational | commercial | transactional
target reader:             # one sentence, a real person
the promise:               # what they can do after reading that they couldn't before
the honest bit:            # what we admit we're not good at — mandatory
comparison table:          # what two things get compared, and on which axes
internal links out:        # min 3 guides + /book + 1 room deep-link
internal links in:         # which existing articles get edited to link here
cannibalization check:     # grep result — what already targets this keyword
facts to verify:           # fees, schedules, timetables — with the source
hero image:                # 16:10, >=1600px, WebP, named after the slug
FAQ:                       # 10-12 questions from real SERP "People also ask"
```

---

## 12. Translation — entering other SERPs

**The reason to translate is not "more pages".** Duplicating one article across six languages
does not multiply its authority: `hreflang` explicitly tells Google these are *one* article in
several languages, and no PageRank is created by copying. The reason to translate is narrower and
better: **you enter search results the English page can physically cannot win.** A Korean
traveller typing 카미긴 여행 시기 never sees an English URL. That query is only winnable in Korean.

So translate where there are searchers, not to inflate a URL count.

### Which languages are actually worth it

The site ships six locales. They are not equally valuable for a Philippine resort:

| Locale | Case for translating | Priority |
|---|---|---|
| **ko** Korean | Korea is consistently one of the largest inbound tourism markets for the Philippines. Highest-value non-English audience by a distance. | **1st** |
| **zh** Chinese | Large outbound market, low competition on Camiguin queries specifically. | **2nd** |
| **ja** Japanese | Strong Philippines interest, high-quality traffic, thin competition. | **3rd** |
| **de** German | Long-haul Southeast Asia travellers, but they overwhelmingly search in English for Philippine islands. | 4th |
| **fr** French | Same as German, with less Philippines volume. | 5th |

**Recommendation:** do **ko + zh + ja** first, across all articles. Hold `fr`/`de` until
Search Console shows non-English impressions worth chasing. That's 21 translations instead of 35,
concentrated where the searchers actually are.

### The architecture (built 10 Aug 2026)

```
src/content/guides/
  en/best-time-to-visit-camiguin.md      → /guides/best-time-to-visit-camiguin
  ko/카미긴-여행-시기.md                    → /ko/guides/카미긴-여행-시기
  ja/<Japanese slug>.md                  → /ja/guides/<Japanese slug>
```

- **Every translation gets its own slug in its own language** — a URL carrying the keyword in the
  reader's language ranks and gets clicked more than `/ko/guides/best-time-to-visit-camiguin`.
  Frontmatter `key:` (always the English slug) is what ties the versions together.
- **`hreflang` is built from the files that actually exist**, per article, with reciprocal links
  and `x-default` → English. An article translated into Korean only declares `en` + `ko`.
  Verified in the build output.
- **An untranslated article does not exist in that locale.** No route, no sitemap entry, no
  hreflang. Showing the English body under `/ja` would be duplicate content pretending to be a
  translation — the exact problem we just removed.
- **Page chrome is localized too** (back-link, byline, "Read also", the booking CTA), so a Korean
  reader never hits an English button.

### The tooling

```bash
export ANTHROPIC_API_KEY=...

node scripts/translate-guides.mjs --locale ko --dry-run   # see the plan
node scripts/translate-guides.mjs --locale ko             # translate all 7
node scripts/relink-guides.mjs --locale ko                # fix internal links
npm run build                                             # verify
```

`translate-guides.mjs` asks for a native-register rewrite rather than a literal translation,
generates the localized slug, researches the **keywords speakers of that language actually type**
(not translations of the English keywords), and translates the FAQ and the JSON-LD in parallel so
the structured data matches the visible text. It validates the output — frontmatter, `key`,
translated slug, valid JSON-LD carrying the locale prefix — and quarantines anything that fails as
`_REJECTED_*.md` instead of writing a broken page.

`relink-guides.mjs` runs afterwards and rewrites `/guides/x` → `/ko/guides/<korean slug>` and
`/accommodation` → `/ko/accommodation`. Links to articles not yet translated stay pointing at
English (a working page beats a 404) and are listed in the output.

### The rule that keeps this safe

**Unreviewed machine translation published at scale is named in Google's scaled-content-abuse
policy.** The script's output is a *first draft*. Before any locale goes live, a fluent speaker
should read at least the title, description, opening and FAQ of every article — that is where
awkwardness costs clicks, and where an error costs trust. Publish one locale at a time and check
Search Console between them; 21 long articles appearing overnight on a small site is a pattern
worth avoiding regardless of quality.

---

## 13. Open items needing the client

1. **Confirm the cadence** (§0): 8 articles total, or 2/week sustained?
2. **Lanzones Festival 2026 exact dates** from the provincial tourism office — blocks article 3.
3. **Hibok-Hibok permit and guide fees, current** — blocks article 8.
4. **Real Google reviews** to replace the placeholders in `site.ts`.
5. **A named author** for the byline — decision needed before the E-E-A-T fix.
6. **Six hero images** for articles 3–8.
7. **GSC access** for whoever is reporting.
8. **An `ANTHROPIC_API_KEY`** to run the translation scripts, and **a fluent reviewer per
   language** before any locale is published (§12).
