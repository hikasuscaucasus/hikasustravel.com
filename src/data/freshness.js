// Factual-freshness registry.
//
// The site carries facts that go stale: border rules, visa terms, fares,
// train services. This file records which pages carry such facts, which
// shared facts they depend on, where those facts are verified, and when each
// page was last checked. It is read by:
//   - scripts/content-freshness.js  (`npm run content:freshness`) — the due /
//     overdue report, year-in-title check and blog-date regression check;
//   - VisaPage.jsx and BorderCrossingPage.jsx — the visible "Last reviewed"
//     line and the Article `dateModified`.
//
// Rules (see docs/content-freshness.md):
//   - `lastVerified` moves only when the page was actually re-checked against
//     current authoritative sources. `lastChanged` moves only when the copy
//     materially changed. Neither is ever bumped for appearance.
//   - A year in a title (yearInTitle) may change only after that page has been
//     re-verified in the new year.
//   - Blog `date` (datePublished) is never touched by an audit.

export const AUDIT_INTERVAL_DAYS = 90

// The last full audit that completed, and the next one due.
export const lastFullAudit = '2026-12-31'
export const nextFullAudit = '2027-03-31'

// Shared volatile facts. Research each ONCE per audit, then update every page
// in `usedOn` so the wording cannot drift between pages.
export const facts = {
  azLandEntry: {
    fact: 'Azerbaijan: ordinary foreign travellers may enter by land only with Task Force permission; they may leave by land without it. Special quarantine regime runs to 06:00 on 1 July 2027 (Cabinet of Ministers Decision No. 448 of 29 December 2026) and has always been extended.',
    sources: ['https://www.mfa.gov.az/en/category/entry-rules-to-the-republic-of-azerbaijan-during-covid-19-pandemic', 'https://nk.gov.az/az/senedler/qerarlar/azerbaycan-respublikasinin-erazisinde-xususi-karan-9987', 'https://en.apa.az/', 'https://report.az/en/'],
    usedOn: ['azerbaijanBorderCrossings', 'borderCrossingsOverview', 'redBridgeBorderCrossing', 'lagodekhiBalakanBorderCrossing', 'azerbaijanVisaGuide', 'aboutAzerbaijan', 'blog:ultimate-guide-to-traveling-to-azerbaijan', 'blog:ultimate-guide-to-traveling-to-georgia', 'blog:azerbaijan-georgia-armenia-2-weeks-current-borders', 'tour:14-day-caucasus-tour'],
  },
  azGeRail: {
    fact: 'Baku–Tbilisi passenger rail: since 25 May 2026 entry/exit by rail is open to Azerbaijani citizens and to foreigners with visa-free entry rights to Azerbaijan only. Two trains a day each way (one daytime, one overnight) since 1 November 2026 (secondary: Report.az).',
    sources: ['https://www.mfa.gov.az/en/category/entry-rules-to-the-republic-of-azerbaijan-during-covid-19-pandemic', 'https://migration.gov.az/en/news_detail/16833', 'https://ticket.ady.az/en', 'https://ady.az/'],
    usedOn: ['azerbaijanBorderCrossings', 'borderCrossingsOverview', 'azerbaijanVisaGuide', 'tbilisiRailwayStation', 'blog:ultimate-guide-to-traveling-to-azerbaijan', 'blog:azerbaijan-georgia-armenia-2-weeks-current-borders'],
  },
  azEvisa: {
    fact: 'Azerbaijan ASAN e-Visa: standard within 3 working days, urgent 3 hours, single entry, stay up to 30 days, valid 90 days; state fee USD 20 plus USD 9 service fee. Visa-free 90 days now includes Jordan; the temporary exemptions (Hong Kong/Macao to 2 Feb 2027, Gulf four to 15 Feb 2027, Japan/Korea to 1 Jul 2027, Bosnia/Singapore to 1 Aug 2027) allow three entries of up to 30 days.',
    sources: ['https://evisa.gov.az/en/information', 'https://evisa.gov.az/en/conditions', 'https://mfa.gov.az/en/category/viza/vizasiz-gedis-gelis-rejimi-tetbiq-olunan-olkeler'],
    usedOn: ['azerbaijanVisaGuide', 'blog:ultimate-guide-to-traveling-to-azerbaijan', 'blog:azerbaijan-georgia-armenia-2-weeks-current-borders'],
  },
  geInsurance: {
    fact: 'Georgia: travel health and accident insurance is mandatory for foreign visitors since 1 January 2026 (Decree No. 602 of 26 December 2025): minimum cover GEL 30,000 for the whole stay, policy in Georgian or English; it can be checked at entry. Diplomatic/service passport holders and international transport drivers are exempt.',
    sources: ['https://matsne.gov.ge/ka/document/view/6728816', 'https://www.evisa.gov.ge/GeoVisa/en/VisaApp', 'https://ge.usembassy.gov/georgia-to-require-insurance-for-all-tourists-starting-1-1-2026/'],
    usedOn: ['visaGuide', 'borderCrossingsOverview', 'aboutGeorgia', 'blog:ultimate-guide-to-traveling-to-georgia', 'blog:azerbaijan-georgia-armenia-2-weeks-current-borders'],
  },
  geVisa: {
    fact: 'Georgia: citizens of 90 states enter visa-free for up to one year and 11 more for shorter stays (Iran 45 days, China 30 per stay, Uruguay 90, eight at 90/180). The e-Visa portal is open to 32 nationalities only (USD 20 + 2% service fee, DuVerify check USD 15, decision in not less than 5 working days); other visa-required nationalities apply at an embassy.',
    sources: ['https://www.evisa.gov.ge/GeoVisa/', 'https://www.evisa.gov.ge/GeoVisa/en/Home/FAQ', 'https://www.geoconsul.gov.ge/', 'https://gc-api.mfa.gov.ge/v1/VisaInformation'],
    usedOn: ['visaGuide', 'aboutGeorgia', 'blog:ultimate-guide-to-traveling-to-georgia'],
  },
  amVisa: {
    fact: 'Armenia: visa-free nationals (EU, UK, US, Australia and others — NOT Canada, NOT Vietnam ordinary passports) may stay up to 180 days within a year; others use the e-Visa (AMD 3,000 for 21 days, AMD 15,000 for 120 days, fees in force from 1 January 2026) or a consulate. Unresolved: Gulf-state citizens reported visa-free since July 2025 and the invitation-only category reported suspended in mid-2026 (secondary sources only).',
    sources: ['https://www.mfa.am/en/visa/', 'https://www.mfa.am/en/visafreelist', 'https://www.mfa.am/en/whoneedvisa', 'https://www.mfa.am/en/fees/', 'https://evisa.mfa.am/'],
    usedOn: ['armeniaVisaGuide', 'aboutArmenia', 'blog:ultimate-guide-to-traveling-to-armenia'],
  },
  amBorders: {
    fact: 'Armenia: borders with Georgia (Bagratashen, Bavra, Gogavan) and Iran (Agarak) are open; borders with Turkey and Azerbaijan are closed to travellers. Margara is prepared but not opened (official statements of December 2026 gave no date).',
    sources: ['https://www.mfa.am/en/', 'https://www.petekamutner.am/'],
    usedOn: ['armeniaBorderCrossings', 'borderCrossingsOverview', 'sadakhloBagratashenBorderCrossing', 'ninotsmindaBavraBorderCrossing', 'gugutiGogavanBorderCrossing', 'aboutArmenia', 'blog:ultimate-guide-to-traveling-to-armenia', 'blog:azerbaijan-georgia-armenia-2-weeks-current-borders', 'tour:10-day-georgia-armenia-tour', 'tour:14-day-caucasus-tour'],
  },
  geFx: {
    fact: 'Georgian lari reference rate (dated example only): about 2.6 GEL per USD and 2.8 GEL per EUR in December 2026 (NBG 11 Dec 2026: USD 2.588, EUR 2.814). NBG 31 Dec 2026: USD 2.584, EUR 2.741 — EUR now rounds to 2.7; the move is under the 3% threshold, so the dated example was left; update it at the next audit.',
    sources: ['https://nbg.gov.ge/en/monetary-policy/currency'],
    usedOn: ['lariGuide', 'aboutGeorgia', 'blog:ultimate-guide-to-traveling-to-georgia'],
  },
  tbilisiFares: {
    fact: 'Tbilisi public transport: 1 GEL per ride with 90 minutes of transfers; Rike–Narikala cable car 2.5 GEL; Mtatsminda funicular about 10–12 GEL plus a 2 GEL card (secondary sources only); official airport taxi fixed 40 GEL to the centre, 50 GEL to the suburbs; MetroMoney and Travel cards cost 2 GEL each.',
    sources: ['https://ttc.com.ge/en/tariff/10', 'https://ttc.com.ge/en/tariff/49', 'https://www.tbilisiairport.com/en-EN/taxi/page/taxi', 'https://www.tbilisiairport.com/en-EN/bus/page/bus'],
    usedOn: ['tbilisiMetro', 'tbilisiAirportGuide', 'rikeNarikalaCableCar', 'tbilisiFunicular', 'blog:ultimate-guide-to-traveling-to-georgia'],
  },
  geRail: {
    fact: 'Georgian Railway Tbilisi–Batumi day trains take about four hours since 3 August 2026 (winter 2026–27 timetable: Batumi 17:00 → Tbilisi 21:00 and 18:30 → 22:30; the former 16:50 departure is gone); second class from about 35 GEL; timetable changes seasonally. Baku trains since 26 May 2026, two a day since 1 November 2026; Yerevan night train on alternate nights. The Borjomi–Bakuriani Kukushka reopened on 24 December 2026.',
    sources: ['https://gr.com.ge/', 'https://www.railway.ge/en/', 'https://tkt.ge/', 'https://economy.ge/index.php?nw=3184', 'https://bm.ge/en/news/tbilisi-batumi-train-journey-to-be-reduced-to-4-hours-from-august-3'],
    usedOn: ['tbilisiRailwayStation', 'blog:ultimate-guide-to-traveling-to-georgia', 'tour:5-day-private-tour-from-tbilisi-to-batumi', 'tour:georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'tour:12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', 'tour:ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', 'tour:georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', 'tour:13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'tour:20-day-georgia-grand-tour-wine-hiking-and-culture'],
  },
  unesco: {
    fact: 'UNESCO World Heritage properties: Georgia 4, Armenia 3, Azerbaijan 5 (no additions at the 2025 or 2026 sessions).',
    sources: ['https://whc.unesco.org/en/list/'],
    usedOn: ['aboutGeorgia', 'aboutArmenia', 'aboutAzerbaijan', 'blog:ultimate-guide-to-traveling-to-armenia', 'blog:ultimate-guide-to-traveling-to-azerbaijan'],
  },
}

const A = 'A', B = 'B', C = 'C', D = 'D'
// Pages whose copy materially changed in the 2026-12-31 audit.
const CHANGED_2026_12_31 = new Set(["azerbaijanBorderCrossings","azerbaijanVisaGuide","aboutAzerbaijan","lagodekhiBalakanBorderCrossing","armeniaBorderCrossings","armeniaVisaGuide","visaGuide","kartsakhiBorderCrossing","kazbegiUpperLarsBorderCrossing","valeBorderCrossing","akhkerpiBorderCrossing","tbilisiRailwayStation","tbilisiAirportGuide","airportGuide","tbilisiMetro","tbilisiFunicular","blog:ultimate-guide-to-traveling-to-georgia","blog:ultimate-guide-to-traveling-to-azerbaijan","blog:azerbaijan-georgia-armenia-2-weeks-current-borders","blog:is-the-caucasus-safe-to-visit-2027","blog:why-georgia-is-called-georgia-sakartvelo","tour:13-day-georgia-armenia-tour","tour:5-day-private-tour-from-tbilisi-to-batumi","tour:georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi","tour:13-day-georgia-grand-tour-from-kutaisi-culture-and-nature","tour:20-day-georgia-grand-tour-wine-hiking-and-culture","tour:georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration","tour:12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi","tour:ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty","data:embassyData"])
// Pages whose copy materially changed in the 2026-10-03 audit.
const CHANGED_2026_10_03 = new Set(["borderCrossingsOverview","armeniaBorderCrossings","azerbaijanBorderCrossings","visaGuide","armeniaVisaGuide","azerbaijanVisaGuide","kazbegiUpperLarsBorderCrossing","lagodekhiBalakanBorderCrossing","gugutiGogavanBorderCrossing","kartsakhiBorderCrossing","sadakhloBagratashenBorderCrossing","aboutGeorgia","aboutArmenia","aboutAzerbaijan","tbilisiAirportGuide","tbilisiRailwayStation"])
const page = (id, path, country, type, tier, factCategories, factIds, extra = {}) => ({
  id, path, country, type, tier, factCategories, facts: factIds,
  lastVerified: '2026-12-31', yearInTitle: false, visibleReviewed: false, ...extra,
  // an explicit lastChanged in `extra` is older than this audit, so the audit set wins
  lastChanged: CHANGED_2026_12_31.has(id) ? '2026-12-31' : (extra.lastChanged || (CHANGED_2026_10_03.has(id) ? '2026-10-03' : null)),
})

// Every tracked page. `id` is the pages.json content key, or `blog:<slug>` /
// `tour:<slug>` / `data:<file>` for content that lives elsewhere.
export const pages = [
  // ---- Tier A: highly volatile (title carries the year, visible review date)
  page('borderCrossingsOverview', '/georgia/border-crossings', 'georgia', 'border-guide', A, ['border status', 'rail', 'insurance', 'permits'], ['azLandEntry', 'azGeRail', 'geInsurance', 'amBorders'], { yearInTitle: false, visibleReviewed: true, lastChanged: '2026-12-11' }),
  page('armeniaBorderCrossings', '/armenia/border-crossings', 'armenia', 'border-guide', A, ['border status', 'rail', 'visa'], ['amBorders', 'amVisa'], { yearInTitle: true, visibleReviewed: true }),
  page('azerbaijanBorderCrossings', '/azerbaijan/border-crossings', 'azerbaijan', 'border-guide', A, ['border status', 'rail', 'e-Visa', 'Nakhchivan access'], ['azLandEntry', 'azGeRail', 'azEvisa'], { yearInTitle: true, visibleReviewed: true }),
  page('visaGuide', '/georgia-visa-entry-requirements', 'georgia', 'visa-guide', A, ['visa-free list', 'e-Visa', 'insurance', 'passport validity'], ['geVisa', 'geInsurance'], { yearInTitle: true, visibleReviewed: true }),
  page('armeniaVisaGuide', '/armenia-visa-entry-requirements', 'armenia', 'visa-guide', A, ['visa-free list', 'e-Visa', 'stay length'], ['amVisa'], { yearInTitle: true, visibleReviewed: true }),
  page('azerbaijanVisaGuide', '/azerbaijan-visa-entry-requirements', 'azerbaijan', 'visa-guide', A, ['e-Visa', 'visa-free list', 'registration', 'land entry'], ['azEvisa', 'azLandEntry', 'azGeRail'], { yearInTitle: true, visibleReviewed: true }),
  ...[
    ['akhkerpiBorderCrossing', 'akhkerpi-border-crossing', ['amBorders']],
    ['gugutiGogavanBorderCrossing', 'guguti-gogavan-border-crossing', ['amBorders']],
    ['kartsakhiBorderCrossing', 'kartsakhi-border-crossing', []],
    ['kazbegiUpperLarsBorderCrossing', 'kazbegi-dariali-upper-lars-border-crossing', []],
    ['lagodekhiBalakanBorderCrossing', 'lagodekhi-balakan-border-crossing', ['azLandEntry', 'geInsurance']],
    ['ninotsmindaBavraBorderCrossing', 'ninotsminda-bavra-border-crossing', ['amBorders']],
    ['redBridgeBorderCrossing', 'red-bridge-border-crossing', ['azLandEntry']],
    ['sadakhloBagratashenBorderCrossing', 'sadakhlo-bagratashen-border-crossing', ['amBorders']],
    ['sarpiBorderCrossing', 'sarpi-border-crossing', []],
    ['valeBorderCrossing', 'vale-border-crossing', []],
  ].map(([id, slug, f]) => page(id, `/georgia/border-crossings/${slug}`, 'georgia', 'border-crossing', A, ['open/closed status', 'operating hours', 'who may cross'], f, { visibleReviewed: true })),

  // ---- Tier B: moderately volatile practical content
  page('aboutGeorgia', '/about-georgia', 'georgia', 'about', B, ['entry', 'currency', 'transport', 'SIM', 'statistics', 'UNESCO'], ['geVisa', 'geInsurance', 'geFx', 'unesco']),
  page('aboutArmenia', '/about-armenia', 'armenia', 'about', B, ['entry', 'currency', 'transport', 'borders', 'UNESCO'], ['amVisa', 'amBorders', 'unesco']),
  page('aboutAzerbaijan', '/about-azerbaijan', 'azerbaijan', 'about', B, ['entry', 'land border', 'e-Visa', 'currency', 'Nakhchivan', 'UNESCO'], ['azLandEntry', 'azEvisa', 'unesco']),
  page('tbilisiAirportGuide', '/tbilisi-international-airport', 'georgia', 'transport-guide', B, ['airport bus', 'fares', 'airlines', 'taxi prices'], ['tbilisiFares']),
  page('airportGuide', '/kutaisi-international-airport', 'georgia', 'transport-guide', B, ['airlines', 'shuttle operators', 'shuttle fares'], [], { lastVerified: '2026-12-11', lastChanged: '2026-12-11' }),
  page('tbilisiMetro', '/tbilisi-metro', 'georgia', 'transport-guide', B, ['fares', 'hours', 'lines'], ['tbilisiFares']),
  page('tbilisiRailwayStation', '/tbilisi-railway-station', 'georgia', 'transport-guide', B, ['train routes', 'international trains', 'ticketing'], ['geRail', 'azGeRail']),
  page('lariGuide', '/georgian-lari-currency-guide', 'georgia', 'practical-guide', B, ['exchange rate', 'prices', 'cards'], ['geFx'], { lastVerified: '2026-12-11', lastChanged: '2026-12-11' }),
  page('rikeNarikalaCableCar', '/georgia/tbilisi/rike-narikala-cable-car', 'georgia', 'attraction', B, ['fare', 'hours'], ['tbilisiFares']),
  page('tbilisiFunicular', '/georgia/tbilisi/tbilisi-funicular', 'georgia', 'attraction', B, ['fare', 'hours'], ['tbilisiFares']),

  // ---- Tier C: every published blog article and guide card
  page('blog:ultimate-guide-to-traveling-to-georgia', '/blog/ultimate-guide-to-traveling-to-georgia', 'georgia', 'blog', C, ['visa', 'insurance', 'prices', 'transport', 'borders', 'SIM'], ['geVisa', 'geInsurance', 'geFx', 'tbilisiFares', 'geRail', 'azLandEntry'], { lastVerified: '2026-12-11', lastChanged: '2026-12-11' }),
  page('blog:ultimate-guide-to-traveling-to-armenia', '/blog/ultimate-guide-to-traveling-to-armenia', 'armenia', 'blog', C, ['visa', 'borders', 'transport', 'UNESCO'], ['amVisa', 'amBorders', 'unesco']),
  page('blog:ultimate-guide-to-traveling-to-azerbaijan', '/blog/ultimate-guide-to-traveling-to-azerbaijan', 'azerbaijan', 'blog', C, ['e-Visa', 'land border', 'registration', 'UNESCO'], ['azEvisa', 'azLandEntry', 'azGeRail', 'unesco']),
  page('blog:azerbaijan-georgia-armenia-2-weeks-current-borders', '/blog/azerbaijan-georgia-armenia-2-weeks-current-borders', 'caucasus', 'blog', C, ['border direction', 'rail exception', 'insurance', 'visa'], ['azLandEntry', 'azGeRail', 'azEvisa', 'geInsurance', 'amBorders']),
  page('blog:food-drink-caucasus-georgia-armenia-azerbaijan', '/blog/food-drink-caucasus-georgia-armenia-azerbaijan', 'caucasus', 'blog', C, ['UNESCO intangible-heritage inscriptions', 'Cognac naming rule', 'tour inclusions'], []),
  page('blog:armenia-in-7-days', '/blog/armenia-in-7-days', 'armenia', 'blog', C, ['season window', 'driving times', 'Wings of Tatev operation', 'tour inclusions'], []),
  page('blog:georgia-armenia-in-10-days', '/blog/georgia-armenia-in-10-days', 'georgia', 'blog', C, ['driving times', 'Sadakhlo border procedure', 'season window', 'tour inclusions'], []),
  page('blog:georgia-in-7-days', '/blog/georgia-in-7-days', 'georgia', 'blog', C, ['driving times', 'season window', 'tour inclusions', 'Military Highway winter closures'], []),
  page('blog:azerbaijan-in-7-days', '/blog/azerbaijan-in-7-days', 'azerbaijan', 'blog', C, ['driving times', 'season window', 'tour inclusions', 'Gobustan mud-volcano access (Niva vs complex)'], []),
  page('blog:is-the-caucasus-safe-to-visit-2027', '/blog/is-the-caucasus-safe-to-visit-2027', 'caucasus', 'blog', C, ['FCDO advisory areas', 'Armenia–Azerbaijan border status', 'protests in Tbilisi', 'Georgia insurance requirement'], [], { lastChanged: '2026-12-19' }),
  page('blog:essential-georgian-words-phrases', '/blog/essential-georgian-words-phrases', 'georgia', 'blog', C, ['none time-sensitive'], [], { lastVerified: '2026-12-11', lastChanged: '2026-12-11' }),
  page('blog:essential-azerbaijani-words-phrases', '/blog/essential-azerbaijani-words-phrases', 'azerbaijan', 'blog', C, ['English proficiency statement'], [], { lastVerified: '2026-12-11', lastChanged: '2026-12-11' }),
  page('blog:essential-armenian-words', '/blog/essential-armenian-words', 'armenia', 'blog', C, ['English proficiency statement'], []),
  page('blog:why-georgia-is-called-georgia-sakartvelo', '/blog/why-georgia-is-called-georgia-sakartvelo', 'georgia', 'blog', C, ['population figure'], [], { lastVerified: '2026-12-11', lastChanged: '2026-12-11' }),
  page('blog:georgian-flag-history-meaning', '/blog/georgian-flag-history-meaning', 'georgia', 'blog', C, ['none time-sensitive'], []),
  page('languagesGuide', '/languages-of-georgia', 'georgia', 'blog-guide', C, ['none time-sensitive'], []),

  // ---- Tier D: other content carrying a volatile fact
  page('tour:14-day-caucasus-tour', '/private-tours/14-day-caucasus-tour', 'caucasus', 'tour', D, ['border direction', 'foot crossings', 'Azerbaijan visa'], ['azLandEntry', 'amBorders']),
  page('tour:13-day-georgia-armenia-tour', '/private-tours/13-day-georgia-armenia-tour', 'caucasus', 'tour', D, ['Sadakhlo–Bagratashen crossing', 'Georgia insurance', 'Vardzia access'], ['amBorders', 'geInsurance']),
  page('tour:9-day-georgia-food-wine-tour', '/private-tours/9-day-georgia-food-wine-tour', 'georgia', 'tour', D, ['Gelati opening days', 'Okro’s Wines operating since 2004', 'grape harvest dates'], []),
  page('tour:13-day-azerbaijan-georgia-tour', '/private-tours/13-day-azerbaijan-georgia-tour', 'caucasus', 'tour', D, ['border direction', 'foot crossing', 'Azerbaijan visa', 'Georgia insurance', 'Vardzia access'], ['azLandEntry', 'geInsurance']),
  page('tour:16-day-caucasus-tour', '/private-tours/16-day-caucasus-tour', 'caucasus', 'tour', D, ['border direction', 'foot crossings', 'Azerbaijan visa', 'Georgia insurance', 'Vardzia access'], ['azLandEntry', 'amBorders', 'geInsurance']),
  page('tour:15-day-caucasus-group-tour', '/group-tours/15-day-caucasus-group-tour', 'caucasus', 'tour', D, ['border direction', 'foot crossings', 'Azerbaijan visa', 'Georgia insurance'], ['azLandEntry', 'amBorders', 'geInsurance']),
  page('tour:11-day-caucasus-group-tour-azerbaijan-georgia', '/group-tours/11-day-caucasus-group-tour-azerbaijan-georgia', 'caucasus', 'tour', D, ['border direction', 'foot crossing', 'Azerbaijan visa', 'Georgia insurance'], ['azLandEntry', 'geInsurance']),
  page('tour:11-day-caucasus-group-tour-georgia-armenia', '/group-tours/11-day-caucasus-group-tour-georgia-armenia', 'caucasus', 'tour', D, ['Sadakhlo–Bagratashen crossing', 'Georgia insurance'], ['amBorders', 'geInsurance']),
  page('tour:10-day-georgia-armenia-tour', '/private-tours/10-day-georgia-armenia-tour', 'caucasus', 'tour', D, ['Sadakhlo–Bagratashen crossing'], ['amBorders']),
  page('tour:5-day-private-tour-from-tbilisi-to-batumi', '/private-tours/5-day-private-tour-from-tbilisi-to-batumi', 'georgia', 'tour', D, ['Batumi–Tbilisi train'], ['geRail']),
  page('tour:georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '/private-tours/georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', 'georgia', 'tour', D, ['Batumi–Tbilisi train'], ['geRail']),
  page('tour:13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', '/private-tours/13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'georgia', 'tour', D, ['Batumi–Tbilisi train'], ['geRail']),
  page('tour:20-day-georgia-grand-tour-wine-hiking-and-culture', '/private-tours/20-day-georgia-grand-tour-wine-hiking-and-culture', 'georgia', 'tour', D, ['Batumi–Tbilisi train'], ['geRail']),
  page('tour:georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', '/private-tours/georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgia', 'tour', D, ['Batumi–Tbilisi train'], ['geRail']),
  page('tour:12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '/private-tours/12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', 'georgia', 'tour', D, ['Batumi–Tbilisi train'], ['geRail']),
  page('tour:ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '/private-tours/ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', 'georgia', 'tour', D, ['Batumi–Tbilisi train'], ['geRail']),
  page('data:embassyData', '/embassies', 'caucasus', 'directory', D, ['embassy addresses and phone numbers'], [], { note: 'Re-verified 2026-12-31 against the Georgian and Azerbaijani MFA diplomatic lists of November 2026 and the Armenian MFA directory of October 2026; see docs/freshness/audit-2026-12-31.md for unverified fields.' }),
  page('data:shuttleData', '/shuttle-service', 'georgia', 'service', D, ['own prices (owner-controlled)'], [], { note: 'Owner-controlled prices; not an external fact. 2026-12-31: tariff integrity checked against the October 2026 EUR to USD conversion and the 12 November 2026 owner update (Telavi, Sighnaghi).' }),
]

const byId = new Map(pages.map((p) => [p.id, p]))

// Date to show as "Last reviewed" for a pages.json content key, or null.
export function reviewedDateFor(contentKey) {
  const p = byId.get(contentKey)
  return p && p.visibleReviewed && p.lastVerified ? p.lastVerified : null
}

// Date of the last material content change, for Article `dateModified`.
export function changedDateFor(contentKey) {
  const p = byId.get(contentKey)
  return p && p.lastChanged ? p.lastChanged : null
}
