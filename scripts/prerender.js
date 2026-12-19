/**
 * Pre-render SEO meta tags at build time.
 *
 * Reads dist/index.html as a template, then for every route × language
 * combination writes a directory-based HTML file with correct <title>,
 * <meta description>, <meta keywords>, OG tags, Twitter Card tags,
 * canonical URL, hreflang alternates, and <html lang>.
 *
 * Run after `vite build`:  node scripts/prerender.js
 */

import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'fs'
import { fileURLToPath, pathToFileURL } from 'url'
import { dirname, join } from 'path'
import { load } from 'cheerio'

const __dirname = dirname(fileURLToPath(import.meta.url))

// Canonical-URL helper (trailing-slash normalisation to match how the static
// host actually serves each page).
const { withTrailingSlash } = await import(
  pathToFileURL(join(__dirname, '../src/utils/url.js')).href
)

// Destination registry (regions / cities / sites) — published detail pages and
// the legacy flat-city URLs that must redirect to their new nested location.
const { publishedDestinationPages, legacyRedirects, countrySocialImage, countryHubSocialImage, countryHubMeta } = await import(
  pathToFileURL(join(__dirname, '../src/data/places.js')).href
)

// Published border-crossing pages (overview guide + individual crossings).
const { publishedBorderPages } = await import(
  pathToFileURL(join(__dirname, '../src/data/borders.js')).href
)

// Generated "<Entity> Tours" listing pages (destination/attraction -> tours).
const { entityTourPages } = await import(
  pathToFileURL(join(__dirname, '../src/data/entityTours.js')).href
)

// Private Tours collection pages (starting point / category -> tours).
const { privateTourCollectionPages } = await import(
  pathToFileURL(join(__dirname, '../src/data/privateTourCollections.js')).href
)

// The complete tour records, and the shared builder that turns one into the
// page's JSON-LD graph. Importing the module (rather than re-deriving the
// graph here) is the point: the browser and the build cannot disagree about
// structured data if they run the same function.
const { tours: tourRecords, tourHubRobots } = await import(
  pathToFileURL(join(__dirname, '../src/data/tours.js')).href
)
// Hub registry: the chooser/hub social images below come from the same record
// the runtime pages read, so the static and hydrated <head> cannot disagree.
const { tourHubById, TOUR_HUB_CHOOSER_IMAGE } = await import(
  pathToFileURL(join(__dirname, '../src/data/tourHubs.js')).href
)
const { buildTourSeo } = await import(
  pathToFileURL(join(__dirname, '../src/utils/tourSeo.js')).href
)
// Blog articles' structured data: the same builder BlogArticlePage runs, fed
// by the full article records (author, date, FAQ and translations), which this
// file's own summary list below does not carry.
const { blogArticles: blogRecords } = await import(
  pathToFileURL(join(__dirname, '../src/data/blogData.js')).href
)
const { buildBlogJsonLd } = await import(
  pathToFileURL(join(__dirname, '../src/utils/blogSeo.js')).href
)

// Crawlable internal-link graph (parent / children / siblings / translations)
// written into #root as fallback content — see scripts/seo-links.js.
const { createLinkGraph } = await import(
  pathToFileURL(join(__dirname, 'seo-links.js')).href
)

// Build-time structured data (entity nodes, hero ImageObject, breadcrumbs) —
// see scripts/seo-jsonld.js. Runtime useSEO() overwrites this same element.
const { createJsonLdBuilder } = await import(
  pathToFileURL(join(__dirname, 'seo-jsonld.js')).href
)

// Trailing-slash normaliser for JSON-LD item/url/@id keys, shared with useSEO.
const { normalizeJsonLdUrls } = await import(
  pathToFileURL(join(__dirname, '../src/utils/url.js')).href
)
// Image Metadata fallbacks (license / acquireLicensePage on every ImageObject),
// shared with useSEO so the static and hydrated graphs carry the same fields.
const { withImageLicensing } = await import(
  pathToFileURL(join(__dirname, '../src/utils/imageLicense.js')).href
)

// Build-time React renderer (dist-ssr, produced by `vite build --ssr`). Renders
// the real page body into #root so the article text is in the static HTML
// without executing JavaScript. See src/entry-server.jsx.
const { prepareLocale, renderPage } = await import(
  pathToFileURL(join(__dirname, '../dist-ssr/entry-server.js')).href
)

const DIST = join(__dirname, '..', 'dist')
const SITE_URL = 'https://www.hikasustravel.com'
const LANGS = ['en', 'es', 'fr', 'de', 'pl', 'cs', 'nl']

const localeMap = {
  en: 'en_US', es: 'es_ES', fr: 'fr_FR',
  de: 'de_DE', pl: 'pl_PL', cs: 'cs_CZ', nl: 'nl_NL',
}

// Native language names — anchor text for the root document's locale links.
const langNames = {
  en: 'English', es: 'Español', fr: 'Français',
  de: 'Deutsch', pl: 'Polski', cs: 'Čeština', nl: 'Nederlands',
}

// ---------------------------------------------------------------------------
// 1. Load data sources
// ---------------------------------------------------------------------------

// --- Page SEO (title / description / keywords, per locale) ---
// Imported straight from the authoring source, which now exports the object.
// This replaces a regex-and-new-Function parse of the old seoData.js — the
// runtime file no longer holds the data, only the per-locale lookup.
const { seo } = await import(
  pathToFileURL(join(__dirname, '../src/data/seoData.source.js')).href
)

function getSEO(pageKey, lang = 'en') {
  const page = seo[pageKey]
  if (!page) return { title: 'Hikasus Travel', description: '', keywords: '' }
  return page[lang] || page.en
}

// --- tours.js (tour slugs, types, titles, descriptions, images, days, itinerary) ---
const toursFile = readFileSync(join(__dirname, '../src/data/tours.js'), 'utf-8')

function parseTours(source) {
  const tours = []
  // Match each tour object to extract key fields, splitting the source by slug.
  // Split by slug to get chunks
  const slugMatches = [...source.matchAll(/"slug":\s*"([^"]+)"/g)]
  for (let i = 0; i < slugMatches.length; i++) {
    const start = slugMatches[i].index
    const end = i + 1 < slugMatches.length ? slugMatches[i + 1].index : source.length
    const chunk = source.slice(start, end)

    const slug = slugMatches[i][1]
    const typeM = chunk.match(/"type":\s*"([^"]+)"/)
    const titleM = chunk.match(/"title":\s*"([^"]+)"/)
    const descM = chunk.match(/"description":\s*"([^"]+)"/)
    const heroM = chunk.match(/"heroImage":\s*"([^"]+)"/)
    // A tour with no approved photo yet sets `"heroImage": null` (rather than
    // omitting the key) so og:image/twitter:image are explicitly stripped
    // instead of silently inheriting the template's Georgian default — same
    // `=== null` sentinel staticPageImages already uses for a country page
    // with no photo of its own. The regex above only matches a quoted
    // string, so it would otherwise see this tour as heroless-but-undefined
    // (empty string) rather than heroless-on-purpose (null), and the
    // fallback-stays-Georgian branch below would run unintentionally.
    const heroIsExplicitNull = /"heroImage":\s*null\b/.test(chunk)
    // Optional dedicated 1.91:1 social image + dimensions (e.g. the Gudauri ski
    // tour). `ogImage` is `{ src, width, height }`; when absent, og:image falls
    // back to the hero below.
    const ogImageM = chunk.match(/"ogImage":\s*\{\s*"src":\s*"([^"]+)",\s*"width":\s*(\d+),\s*"height":\s*(\d+)/)
    // Per-locale hero alt text from imageMeta.alt (the first "alt": {...} block in
    // the tour object). Used as og:image:alt when a social image is defined.
    const altBlockM = chunk.match(/"alt":\s*\{([\s\S]*?)\}/)
    const imageAlt = {}
    if (altBlockM) {
      for (const m of altBlockM[1].matchAll(/"(\w+)":\s*"([^"]*)"/g)) imageAlt[m[1]] = m[2]
    }
    const daysM = chunk.match(/"days":\s*(\d+)/)
    const seoTitleM = chunk.match(/"seoTitle":\s*"([^"]+)"/)
    const metaDescM = chunk.match(/"metaDescription":\s*"([^"]+)"/)
    const formerSlugM = chunk.match(/"formerSlug":\s*"([^"]+)"/)
    // A tour renamed more than once carries an array of every prior slug so
    // each old URL keeps redirecting. Both `formerSlug` (single) and
    // `formerSlugs` (array) are supported and merged into one list.
    const formerSlugsM = chunk.match(/"formerSlugs":\s*\[([\s\S]*?)\]/)
    const formerSlugs = [
      ...(formerSlugM ? [formerSlugM[1]] : []),
      ...(formerSlugsM ? [...formerSlugsM[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]) : []),
    ]

    // Extract itinerary day titles for keywords
    const itineraryTitles = []
    const itinMatches = chunk.matchAll(/"title":\s*"(Day \d+[^"]+)"/g)
    for (const m of itinMatches) itineraryTitles.push(m[1])

    tours.push({
      slug,
      type: typeM?.[1] || 'private',
      title: titleM?.[1] || slug,
      description: descM?.[1] || '',
      seoTitle: seoTitleM?.[1] || '',
      metaDescription: metaDescM?.[1] || '',
      heroImage: heroIsExplicitNull ? null : (heroM?.[1] || ''),
      ogImage: ogImageM?.[1] || '',
      ogImageWidth: ogImageM?.[2] || '',
      ogImageHeight: ogImageM?.[3] || '',
      imageAlt,
      days: daysM ? parseInt(daysM[1]) : 0,
      formerSlugs,
      itineraryTitles,
    })
  }
  return tours
}

const tours = parseTours(toursFile)

// --- Tour translations (per language) ---
function loadTourTranslations(lang) {
  try {
    const filePath = join(__dirname, `../src/i18n/locales/${lang}/tours.json`)
    return JSON.parse(readFileSync(filePath, 'utf-8'))
  } catch {
    return {}
  }
}

// --- Blog data ---
const blogArticles = [
  {
    slug: 'ultimate-guide-to-traveling-to-georgia',
    titleKey: 'blog.article1.title',
    descKey: 'blog.article1.desc',
    title: 'The Ultimate Guide to Traveling to Georgia: Everything You Need to Know Before You Go',
    excerpt: 'From visa requirements and the best time to visit, to must-try dishes, ancient wine traditions, and hidden gems most tourists never find — this is the only Georgia travel guide you will ever need.',
    heroImage: '/images/files/ushguli-svan-towers-shkhara-georgia-1200.webp',
    ogImageAlt: {
      en: "Medieval Svan stone towers of Ushguli village on green slopes below the snow-capped Shkhara massif, Upper Svaneti, Georgia",
      de: "Mittelalterliche swanische Steintürme des Dorfes Ushguli an grünen Hängen unter dem schneebedeckten Schchara-Massiv, Oberswanetien, Georgien",
      fr: "Tours de pierre svanes médiévales du village d'Ushguli sur des pentes verdoyantes sous le massif enneigé du Chkhara, Haute-Svanétie, Géorgie",
      es: "Torres de piedra svanas medievales del pueblo de Ushguli en laderas verdes bajo el macizo nevado de Shjara, Alta Esvanetia, Georgia",
      nl: "Middeleeuwse Svanetische stenen torens van het dorp Ushguli op groene hellingen onder het besneeuwde Sjchara-massief, Boven-Svanetië, Georgië",
      cs: "Středověké svanské kamenné věže vesnice Ushguli na zelených svazích pod zasněženým masivem Škhara, Horní Svanetie, Gruzie",
      pl: "Średniowieczne swańskie kamienne wieże wsi Uszguli na zielonych zboczach pod ośnieżonym masywem Szchara, Górna Swanetia, Gruzja",
    },
    tags: ['travel-guide', 'visa', 'food', 'wine', 'culture'],
  },
  {
    slug: 'essential-georgian-words-phrases',
    titleKey: 'blog.article2.title',
    descKey: 'blog.article2.desc',
    title: '25 Essential Georgian Words and Phrases for Travelers',
    seoTitle: '25 Essential Georgian Words & Phrases for Travelers',
    excerpt: 'Learn 25 essential Georgian words and phrases — hello, thank you, cheers, and more — with simple pronunciation, for travelers to Georgia (the country).',
    metaDescription: 'Learn 25 essential Georgian words and phrases — hello, thank you, cheers, and more — with simple pronunciation, for travelers to Georgia (the country).',
    heroImage: '/images/files/georgian-alphabet-mkhedruli-1200.webp',
    ogImage: '/images/files/georgian-alphabet-mkhedruli-og-1200x630.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      en: 'Chart of the 33 letters of the Georgian Mkhedruli alphabet with their romanized names',
      de: 'Tafel der 33 Buchstaben des georgischen Mchedruli-Alphabets mit ihren romanisierten Namen',
      fr: "Tableau des 33 lettres de l'alphabet géorgien mkhedruli avec leurs noms romanisés",
      es: 'Tabla de las 33 letras del alfabeto georgiano mkhedruli con sus nombres romanizados',
      nl: 'Overzicht van de 33 letters van het Georgische Mchedroeli-alfabet met hun geromaniseerde namen',
      cs: 'Přehled 33 písmen gruzínské abecedy mchedruli s jejich přepisem do latinky',
      pl: 'Tablica 33 liter gruzińskiego alfabetu mchedruli z ich zlatynizowanymi nazwami',
    },
    tags: ['language', 'culture', 'travel-tips'],
  },
  {
    slug: 'why-georgia-is-called-georgia-sakartvelo',
    titleKey: 'blog.article3.title',
    descKey: 'blog.article3.desc',
    title: "Why Is Georgia Called Georgia — and Why Do Georgians Call It Sakartvelo?",
    seoTitle: "Why Is Georgia Called Georgia — and Why Sakartvelo? | Hikasus Travel",
    excerpt: "Georgia is not named after St George — that's a medieval mistake that stuck. The real story runs through Persian, and Georgians call it Sakartvelo.",
    metaDescription: "Georgia is not named after St George — that's a medieval mistake that stuck. The real story runs through Persian, and Georgians call it Sakartvelo.",
    heroImage: '/images/files/kartlis-deda-statue-tbilisi-georgia-1200.webp',
    tags: ['history', 'culture', 'language'],
  },
  {
    slug: 'georgian-flag-history-meaning',
    titleKey: 'blog.article4.title',
    descKey: 'blog.article4.desc',
    title: 'The Georgian Flag: Five Crosses, Eight Centuries, and One Revolution',
    seoTitle: 'The Georgian Flag: History, Meaning & the Five Crosses | Hikasus Travel',
    excerpt: "Georgia's five-cross flag looks medieval and is — but it only became the national flag in 2004, carried first as a protest banner. The real story is stranger than the legend.",
    metaDescription: "Georgia's five-cross flag looks medieval and is — but it only became the national flag in 2004, carried first as a protest banner. The real story is stranger than the legend.",
    heroImage: '/images/files/georgian-flag-five-cross-flag-georgia-1600.webp',
    ogImage: '/images/files/georgian-flag-five-cross-flag-georgia-og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      en: 'The national flag of Georgia, the Five Cross Flag, with a central red cross and four smaller crosses, waving against a blue sky',
      de: 'Die Nationalflagge Georgiens, die Fünf-Kreuz-Flagge, mit einem zentralen roten Kreuz und vier kleineren Kreuzen, vor blauem Himmel',
      fr: 'Le drapeau national de la Géorgie, le drapeau aux cinq croix, avec une grande croix rouge centrale et quatre petites croix, flottant sur un ciel bleu',
      es: 'La bandera nacional de Georgia, la bandera de las cinco cruces, con una cruz roja central y cuatro cruces más pequeñas, ondeando contra un cielo azul',
      nl: 'De nationale vlag van Georgië, de vijfkruisenvlag, met een centraal rood kruis en vier kleinere kruisen, wapperend tegen een blauwe lucht',
      cs: 'Státní vlajka Gruzie, vlajka pěti křížů, s ústředním červeným křížem a čtyřmi menšími kříži, vlající proti modré obloze',
      pl: 'Flaga narodowa Gruzji, flaga pięciu krzyży, z centralnym czerwonym krzyżem i czterema mniejszymi krzyżami, powiewająca na tle błękitnego nieba',
    },
    tags: ['history', 'culture', 'flag'],
  },
  {
    slug: 'ultimate-guide-to-traveling-to-armenia',
    titleKey: 'blog.article5.title',
    descKey: 'blog.article5.desc',
    title: "The Ultimate Guide to Traveling to Armenia",
    seoTitle: "Armenia Travel Tips: What to Know Before You Go",
    seoTitleKey: 'blog.article5.seoTitle',
    metaDescKey: 'blog.article5.metaDesc',
    excerpt: "Plan a trip to Armenia: best time to visit, trip length, Yerevan, monasteries, Lake Sevan, food and wine, transport, money, visas and practical advice.",
    metaDescription: "Practical tips for travelling in Armenia: visas, currency, transport, when to visit, and local etiquette for a first trip to the South Caucasus.",
    heroImage: '/images/files/khor-virap-monastery-ararat-armenia-1086.webp',
    ogImage: '/images/files/khor-virap-monastery-ararat-armenia-og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      en: "Khor Virap Monastery on the Ararat plain with Mount Ararat rising behind it, Armenia",
      de: "Das Kloster Khor Virap in der Ararat-Ebene mit dem Berg Ararat im Hintergrund, Armenien",
      fr: "Le monastère de Khor Virap dans la plaine de l'Ararat, avec le mont Ararat en arrière-plan, Arménie",
      es: "El monasterio de Khor Virap en la llanura del Ararat, con el monte Ararat al fondo, Armenia",
      nl: "Het Khor Virap-klooster op de Araratvlakte met de berg Ararat op de achtergrond, Armenië",
      cs: "Klášter Khor Virap na Araratské planině s horou Ararat v pozadí, Arménie",
      pl: "Klasztor Khor Virap na równinie Ararat z górą Ararat w tle, Armenia",
    },
    tags: ['armenia','travel-guide','planning','food','wine','culture'],
    keywords: "Armenia travel guide, traveling to Armenia, travel to Armenia, Armenia travel tips, visit Armenia, best time to visit Armenia, places to visit in Armenia, things to do in Armenia, Armenia itinerary, Yerevan, Lake Sevan, Armenian monasteries, Armenia and Georgia trip",
  },
  {
    slug: 'ultimate-guide-to-traveling-to-azerbaijan',
    titleKey: 'blog.article6.title',
    descKey: 'blog.article6.desc',
    title: "The Ultimate Guide to Traveling to Azerbaijan",
    seoTitle: "The Ultimate Guide to Traveling to Azerbaijan | Hikasus Travel",
    excerpt: "Plan a trip to Azerbaijan: best time to visit, trip length, Baku, Sheki, mountains, food, visas, land border rules and how to combine it with Georgia and Armenia.",
    metaDescription: "Plan a trip to Azerbaijan: best time to visit, trip length, Baku, Sheki, mountains, food, visas, land border rules and how to combine it with Georgia and Armenia.",
    heroImage: '/images/files/baku-flame-towers-azerbaijan-1200.webp',
    ogImageAlt: {
      en: "Baku skyline across the Caspian waterfront — the three glass Flame Towers and the TV Tower above the city, with the Baku Boulevard promenade and an Azerbaijani flag in the foreground, Azerbaijan",
      de: "Die Skyline von Baku am kaspischen Ufer — die drei gläsernen Flame Towers und der Fernsehturm über der Stadt, mit der Uferpromenade Baku Boulevard und einer aserbaidschanischen Flagge im Vordergrund, Aserbaidschan",
      fr: "La silhouette de Bakou sur le front de mer caspien — les trois Flame Towers de verre et la tour de télévision au-dessus de la ville, avec la promenade du Boulevard de Bakou et un drapeau azerbaïdjanais au premier plan, Azerbaïdjan",
      es: "El perfil urbano de Bakú sobre la orilla del Caspio — las tres Torres de la Llama de vidrio y la torre de televisión sobre la ciudad, con el paseo del Bulevar de Bakú y una bandera azerbaiyana en primer plano, Azerbaiyán",
      nl: "De skyline van Bakoe aan de Kaspische boulevard — de drie glazen Flame Towers en de televisietoren boven de stad, met de promenade Baku Boulevard en een Azerbeidzjaanse vlag op de voorgrond, Azerbeidzjan",
      cs: "Panorama Baku nad kaspickým nábřežím — tři skleněné Plamenné věže a televizní věž nad městem, s promenádou Baku Boulevard a ázerbájdžánskou vlajkou v popředí, Ázerbájdžán",
      pl: "Panorama Baku nad kaspijskim nabrzeżem — trzy szklane Płomienne Wieże i wieża telewizyjna nad miastem, z promenadą Baku Boulevard i azerbejdżańską flagą na pierwszym planie, Azerbejdżan",
    },
    tags: ['azerbaijan','travel-guide','planning','food','culture'],
    keywords: "Azerbaijan travel guide, traveling to Azerbaijan, travel to Azerbaijan, Azerbaijan travel tips, visit Azerbaijan, best time to visit Azerbaijan, places to visit in Azerbaijan, things to do in Azerbaijan, Azerbaijan itinerary, Baku, Sheki, Azerbaijan visa, Azerbaijan and Georgia trip",
  },
  {
    slug: 'azerbaijan-georgia-armenia-2-weeks-current-borders',
    titleKey: 'blog.article7.title',
    descKey: 'blog.article7.desc',
    title: "Azerbaijan, Georgia and Armenia in 2 Weeks: A Route That Works with Current Borders",
    seoTitle: "Azerbaijan, Georgia & Armenia in 2 Weeks: Current Border Route | Hikasus",
    excerpt: "A practical 14-day route through Azerbaijan, Georgia and Armenia that fits current border rules: fly into Baku, cross two land borders, fly home from Yerevan.",
    metaDescription: "A practical 14-day route through Azerbaijan, Georgia and Armenia that fits current border rules: fly into Baku, cross two land borders, fly home from Yerevan.",
    heroImage: '/images/files/gergeti-trinity-church-kazbegi-georgia-1200.webp',
    ogImage: '/images/files/gergeti-trinity-church-kazbegi-georgia-og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      en: "Gergeti Trinity Church on its ridge above Stepantsminda with the snow-covered slopes of Mount Kazbek behind, Kazbegi, Georgia",
      de: "Die Gergeti-Dreifaltigkeitskirche auf ihrem Bergrücken über Stepanzminda, dahinter die schneebedeckten Hänge des Kasbek, Kasbegi, Georgien",
      fr: "L'église de la Trinité de Guerguéti sur sa crête au-dessus de Stepantsminda, avec les pentes enneigées du mont Kazbek en arrière-plan, Kazbegi, Géorgie",
      es: "La iglesia de la Trinidad de Gergeti sobre su cresta encima de Stepantsminda, con las laderas nevadas del monte Kazbek al fondo, Kazbegi, Georgia",
      nl: "De Drievuldigheidskerk van Gergeti op haar bergrug boven Stepantsminda, met de besneeuwde hellingen van de Kazbek erachter, Kazbegi, Georgië",
      cs: "Kostel Nejsvětější Trojice v Gergeti na hřebeni nad Stepancmindou, za ním zasněžené svahy hory Kazbek, Kazbegi, Gruzie",
      pl: "Kościół Świętej Trójcy w Gergeti na grzbiecie nad Stepancmindą, w tle ośnieżone zbocza góry Kazbek, Kazbegi, Gruzja",
    },
    tags: ['caucasus','itinerary','planning','borders'],
    keywords: "Azerbaijan Georgia Armenia itinerary, Caucasus 2 weeks, two week Caucasus itinerary, 14 day Caucasus, Georgia Armenia Azerbaijan route, Caucasus borders, Azerbaijan Georgia border, Georgia Armenia border, Azerbaijan land border, Baku to Yerevan overland, Caucasus tour",
  },
  {
    slug: 'essential-armenian-words',
    titleKey: 'blog.article8.title',
    descKey: 'blog.article8.desc',
    title: "25 Essential Armenian Words",
    seoTitle: "25 Essential Armenian Words for Travelers | Hikasus Travel",
    excerpt: "Learn 25 useful Armenian words and phrases for your trip, with Armenian script, simple pronunciation and practical examples for everyday travel in Armenia.",
    metaDescription: "Learn 25 useful Armenian words and phrases for your trip, with Armenian script, simple pronunciation and practical examples for everyday travel in Armenia.",
    heroImage: '/images/files/armenian-alphabet-chart-1200.webp',
    ogImage: '/images/files/armenian-alphabet-chart-og-1200x630.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      en: "Chart of the 39 letters of the Armenian alphabet, each shown in capital and small form with its Latin transliteration",
      de: "Tafel der 39 Buchstaben des armenischen Alphabets, jeweils als Groß- und Kleinbuchstabe mit lateinischer Umschrift",
      fr: "Tableau des 39 lettres de l'alphabet arménien, chacune en majuscule et en minuscule avec sa translittération latine",
      es: "Tabla de las 39 letras del alfabeto armenio, cada una en mayúscula y minúscula con su transliteración latina",
      nl: "Overzicht van de 39 letters van het Armeense alfabet, elk als hoofdletter en kleine letter met de Latijnse transliteratie",
      cs: "Přehled 39 písmen arménské abecedy, každé ve velké i malé podobě s přepisem do latinky",
      pl: "Tablica 39 liter alfabetu ormiańskiego, każda w postaci wielkiej i małej z transliteracją łacińską",
    },
    tags: ['armenia','language','culture','travel-tips'],
    keywords: "Armenian words, Armenian phrases, essential Armenian words, hello in Armenian, thank you in Armenian, Armenian for tourists, Armenian for travelers, Armenian language travel, Eastern Armenian phrases, Armenian alphabet, cheers in Armenian, Armenia travel tips",
  },
  {
    slug: 'essential-azerbaijani-words-phrases',
    titleKey: 'blog.article9.title',
    descKey: 'blog.article9.desc',
    title: "25 Essential Azerbaijani Words and Phrases for Travelers",
    seoTitle: "25 Essential Azerbaijani Words & Phrases for Travelers | Hikasus",
    excerpt: "Learn 25 useful Azerbaijani words and phrases for your trip, with simple pronunciation, meanings and practical examples for everyday travel in Azerbaijan.",
    metaDescription: "Learn 25 useful Azerbaijani words and phrases for your trip, with simple pronunciation, meanings and practical examples for everyday travel in Azerbaijan.",
    heroImage: '/images/files/azerbaijani-alphabet-chart-1200.webp',
    ogImage: '/images/files/azerbaijani-alphabet-chart-og-1200x630.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      en: "Chart of the 32 letters of the Azerbaijani Latin alphabet, each shown in capital and small form",
      de: "Tafel der 32 Buchstaben des aserbaidschanischen Lateinalphabets, jeweils als Groß- und Kleinbuchstabe",
      fr: "Tableau des 32 lettres de l'alphabet latin azerbaïdjanais, chacune en majuscule et en minuscule",
      es: "Tabla de las 32 letras del alfabeto latino azerbaiyano, cada una en mayúscula y minúscula",
      nl: "Overzicht van de 32 letters van het Azerbeidzjaanse Latijnse alfabet, elk als hoofdletter en kleine letter",
      cs: "Přehled 32 písmen ázerbájdžánské latinské abecedy, každé ve velké i malé podobě",
      pl: "Tablica 32 liter azerbejdżańskiego alfabetu łacińskiego, każda w postaci wielkiej i małej",
    },
    tags: ['azerbaijan','language','culture','travel-tips'],
    keywords: "Azerbaijani words, Azerbaijani phrases, essential Azerbaijani phrases, hello in Azerbaijani, thank you in Azerbaijani, Azerbaijani for tourists, Azerbaijani for travelers, Azerbaijan language, Azeri phrases, Azeri words, Azerbaijani alphabet, Azerbaijan travel tips",
  },
  {
    slug: 'food-drink-caucasus-georgia-armenia-azerbaijan',
    titleKey: 'blog.article10.title',
    descKey: 'blog.article10.desc',
    title: "Food and Drink in the Caucasus: A Traveler's Guide to Georgia, Armenia and Azerbaijan",
    seoTitle: "Food & Drink in the Caucasus: Georgia, Armenia & Azerbaijan | Hikasus",
    excerpt: "What to eat and drink in Georgia, Armenia and Azerbaijan: qvevri wine, Armenian brandy, Azerbaijani tea, dolma, kebabs, bread and how a Caucasian feast works.",
    metaDescription: "What to eat and drink in Georgia, Armenia and Azerbaijan: qvevri wine, Armenian brandy, Azerbaijani tea, dolma, kebabs, bread and how a Caucasian feast works.",
    heroImage: '/images/files/kakheti-vineyard-georgia-1200.webp',
    ogImage: '/images/files/kakheti-vineyard-georgia-og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      en: "Rows of grapevines in a vineyard in Kakheti at sunset, with the low sun casting long shadows across the grass, Georgia",
      de: "Rebzeilen in einem Weinberg in Kachetien bei Sonnenuntergang, die tief stehende Sonne wirft lange Schatten über das Gras, Georgien",
      fr: "Rangées de vignes dans un vignoble de Kakhétie au coucher du soleil, le soleil bas projetant de longues ombres sur l'herbe, Géorgie",
      es: "Hileras de vides en un viñedo de Kajetia al atardecer, con el sol bajo proyectando sombras alargadas sobre la hierba, Georgia",
      nl: "Rijen wijnstokken in een wijngaard in Kacheti bij zonsondergang, waarbij de lage zon lange schaduwen over het gras werpt, Georgië",
      cs: "Řady vinné révy na vinici v Kachetii při západu slunce, nízké slunce vrhá dlouhé stíny přes trávu, Gruzie",
      pl: "Rzędy winorośli w winnicy w Kachetii o zachodzie słońca, niskie słońce rzuca długie cienie na trawę, Gruzja",
    },
    tags: ['caucasus','food','wine','culture'],
    keywords: "Caucasus food, Caucasus cuisine, South Caucasus food, food and drink in the Caucasus, what to eat in the Caucasus, Georgia Armenia Azerbaijan food, Georgian wine, qvevri, Caucasus wine, Armenian brandy, Azerbaijani tea, armudu, dolma, tolma, khorovats, mtsvadi, lavash, Georgian supra, tamada",
  },
  {
    slug: 'armenia-in-7-days',
    titleKey: 'blog.article11.title',
    descKey: 'blog.article11.desc',
    title: "Armenia in 7 Days: The Perfect One-Week Itinerary",
    seoTitle: "Armenia in 7 Days: Perfect One-Week Itinerary | Hikasus",
    excerpt: "Plan 7 days in Armenia with a realistic one-week itinerary through Yerevan, Garni, Geghard, Khor Virap, Areni, Tatev, Lake Sevan and Dilijan.",
    metaDescription: "Plan 7 days in Armenia with a realistic one-week itinerary through Yerevan, Garni, Geghard, Khor Virap, Areni, Tatev, Lake Sevan and Dilijan.",
    heroImage: '/images/files/lake-sevan-armenia-1200.webp',
    ogImage: '/images/files/lake-sevan-armenia-og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      en: "Lake Sevan in Armenia, a wide blue mountain lake with hills and a lakeside town on the far shore under a blue sky with scattered clouds",
      de: "Der Sewansee in Armenien, ein weiter blauer Bergsee mit Hügeln und einer Ortschaft am gegenüberliegenden Ufer unter blauem Himmel mit vereinzelten Wolken",
      fr: "Le lac Sevan en Arménie, un vaste lac de montagne bleu bordé de collines, avec une ville sur la rive opposée sous un ciel bleu parsemé de nuages",
      es: "El lago Sevan, en Armenia: un amplio lago azul de montaña con colinas y una localidad en la orilla opuesta, bajo un cielo azul con nubes dispersas",
      nl: "Het Sevanmeer in Armenië, een breed blauw bergmeer met heuvels en een stadje aan de overkant van de oever, onder een blauwe lucht met verspreide wolken",
      cs: "Jezero Sevan v Arménii, široké modré horské jezero s kopci a městečkem na vzdáleném břehu pod modrou oblohou s roztroušenými mraky",
      pl: "Jezioro Sewan w Armenii, szerokie błękitne górskie jezioro ze wzgórzami i miasteczkiem na drugim brzegu pod niebem z pojedynczymi chmurami",
    },
    tags: ['armenia','itinerary','travel-guide','planning','culture'],
    keywords: "Armenia in 7 days, 7 days in Armenia, Armenia 7-day itinerary, one week in Armenia, Armenia one-week itinerary, what to see in Armenia in 7 days, Armenia itinerary, Yerevan, Garni, Geghard, Khor Virap, Areni, Noravank, Tatev, Lake Sevan, Dilijan",
  },
  {
    slug: 'georgia-armenia-in-10-days',
    titleKey: 'blog.article12.title',
    descKey: 'blog.article12.desc',
    title: "Georgia and Armenia in 10 Days: A Practical Tbilisi-to-Yerevan Itinerary",
    seoTitle: "Georgia and Armenia in 10 Days: Practical Itinerary | Hikasus",
    excerpt: "A realistic 10-day route from Tbilisi to Yerevan through Kazbegi, Kakheti, Haghpat and Lake Sevan, with practical advice for the Georgia–Armenia border.",
    metaDescription: "Plan 10 days in Georgia and Armenia from Tbilisi to Yerevan, with Kazbegi, Kakheti, Haghpat, Lake Sevan and practical border advice.",
    heroImage: '/images/files/svetitskhoveli-cathedral-mtskheta-georgia-1200.webp',
    ogImage: '/images/files/svetitskhoveli-cathedral-mtskheta-georgia-og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      en: "Svetitskhoveli Cathedral and the wall of its precinct in Mtskheta, Georgia",
      de: "Die Svetitskhoveli-Kathedrale und die Mauer ihres Bezirks in Mtskheta, Georgien",
      fr: "La cathédrale de Svetitskhoveli et le mur de son enceinte à Mtskheta, Géorgie",
      es: "La catedral de Svetitskhoveli y la muralla de su recinto en Mtskheta, Georgia",
      nl: "De Svetitskhoveli-kathedraal en de muur van haar ommuurde terrein in Mtskheta, Georgië",
      cs: "Katedrála Svetitskhoveli a zeď jejího areálu v Mtskhetě, Gruzie",
      pl: "Katedra Svetitskhoveli i mur jej dziedzińca w Mtskhecie, Gruzja",
    },
    tags: ['georgia','armenia','itinerary','travel-guide','planning'],
    keywords: "Georgia and Armenia in 10 days, 10 days in Georgia and Armenia, Georgia Armenia itinerary, 10-day Georgia Armenia itinerary, Tbilisi to Yerevan, Georgia Armenia border crossing, Sadakhlo Bagratashen, Kazbegi, Kakheti, Lake Sevan",
  },
  {
    slug: 'georgia-in-7-days',
    titleKey: 'blog.article13.title',
    descKey: 'blog.article13.desc',
    title: "Georgia in 7 Days: The Perfect One-Week Itinerary",
    seoTitle: "Georgia in 7 Days: Perfect One-Week Itinerary | Hikasus",
    excerpt: "Plan Georgia in 7 days with a realistic one-week itinerary through Tbilisi, Mtskheta, Kazbegi and Kakheti wine country, plus tips on timing and transport.",
    metaDescription: "Plan Georgia in 7 days with a realistic one-week itinerary through Tbilisi, Mtskheta, Kazbegi and Kakheti wine country, plus tips on timing and transport.",
    heroImage: '/images/files/gergeti-trinity-church-kazbegi-georgia-1200.webp',
    ogImage: '/images/files/gergeti-trinity-church-kazbegi-georgia-og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      en: "The Gergeti Trinity Church, a lone stone church with a bell tower on a hill below steep rocky Caucasus mountains near Kazbegi, Georgia",
      de: "Die Gergeti-Dreifaltigkeitskirche, eine einzeln stehende Steinkirche mit Glockenturm auf einem Hügel unter steilen felsigen Kaukasusbergen bei Kazbegi, Georgien",
      fr: "L'église de la Trinité de Guerguéti, église de pierre isolée avec clocher sur une colline au pied d'abruptes montagnes rocheuses du Caucase, près de Kazbegi, Géorgie",
      es: "La iglesia de la Trinidad de Gergeti, iglesia de piedra solitaria con campanario en una colina al pie de escarpadas montañas rocosas del Cáucaso, cerca de Kazbegi, Georgia",
      nl: "De Drie-eenheidskerk van Gergeti, een alleenstaande stenen kerk met klokkentoren op een heuvel onder steile rotsachtige Kaukasusbergen bij Kazbegi, Georgië",
      cs: "Gergetský kostel Nejsvětější Trojice, osamělý kamenný kostel se zvonicí na kopci pod strmými skalnatými kavkazskými horami u Kazbegi, Gruzie",
      pl: "Cerkiew Trójcy Świętej w Gergeti, samotny kamienny kościół z dzwonnicą na wzgórzu u stóp stromych, skalistych gór Kaukazu koło Kazbegi, Gruzja",
    },
    tags: ['georgia','itinerary','travel-guide','planning','culture'],
    keywords: "Georgia in 7 days, 7 days in Georgia, Georgia 7 day itinerary, one week in Georgia, Georgia itinerary 7 days, Tbilisi Kazbegi Kakheti itinerary, one week Georgia itinerary, Georgia road trip 7 days",
  },
  {
    slug: 'azerbaijan-in-7-days',
    titleKey: 'blog.article14.title',
    descKey: 'blog.article14.desc',
    title: "Azerbaijan in 7 Days: The Perfect One-Week Itinerary",
    seoTitle: "Azerbaijan in 7 Days: Perfect One-Week Itinerary | Hikasus",
    excerpt: "Plan Azerbaijan in 7 days with a realistic one-week itinerary through Baku, Gobustan, Shamakhi, Lahij, Sheki and Gabala, plus tips on timing and transport.",
    metaDescription: "Plan Azerbaijan in 7 days with a realistic one-week itinerary through Baku, Gobustan, Shamakhi, Lahij, Sheki and Gabala, plus tips on timing and transport.",
    heroImage: '/images/files/baku-flame-towers-azerbaijan-1200.webp',
    ogImage: '/images/files/baku-flame-towers-azerbaijan-og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      en: "Baku Flame Towers and TV tower seen across the bay, Azerbaijan",
      de: "Die Flame Towers und der Fernsehturm von Baku, über die Bucht hinweg gesehen, Aserbaidschan",
      fr: "Les Flame Towers et la tour de télévision de Bakou vues de l'autre côté de la baie, Azerbaïdjan",
      es: "Las Flame Towers y la torre de televisión de Bakú vistas al otro lado de la bahía, Azerbaiyán",
      nl: "De Flame Towers van Bakoe en de tv-toren, gezien over de baai, Azerbeidzjan",
      cs: "Flame Towers a televizní věž v Baku při pohledu přes záliv, Ázerbájdžán",
      pl: "Flame Towers i wieża telewizyjna w Baku widoczne nad zatoką, Azerbejdżan",
    },
    tags: ['azerbaijan','itinerary','travel-guide','planning','culture'],
    keywords: "Azerbaijan in 7 days, 7 days in Azerbaijan, Azerbaijan 7 day itinerary, one week in Azerbaijan, Azerbaijan itinerary 7 days, Baku Sheki Gabala itinerary, one week Azerbaijan itinerary, Azerbaijan road trip 7 days",
  },
  {
    slug: 'is-the-caucasus-safe-to-visit-2027',
    titleKey: 'blog.article15.title',
    descKey: 'blog.article15.desc',
    title: "Is the Caucasus Safe to Visit in 2027? Georgia, Armenia and Azerbaijan",
    seoTitle: "Is the Caucasus Safe in 2027? Georgia, Armenia, Azerbaijan | Hikasus",
    excerpt: "Is the Caucasus safe in 2027? What official advice says for Georgia, Armenia and Azerbaijan, which areas to avoid, everyday risks and practical safety tips.",
    metaDescription: "Is the Caucasus safe in 2027? What official advice says for Georgia, Armenia and Azerbaijan, which areas to avoid, everyday risks and practical safety tips.",
    heroImage: '/images/files/gergeti-trinity-church-kazbegi-georgia-1200.webp',
    ogImage: '/images/files/gergeti-trinity-church-kazbegi-georgia-og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: {
      "en": "Gergeti Trinity Church on its ridge above Stepantsminda with the snow-covered slopes of Mount Kazbek behind, Kazbegi, Georgia",
      "de": "Die Gergeti-Dreifaltigkeitskirche auf ihrem Bergrücken über Stepanzminda, dahinter die schneebedeckten Hänge des Kasbek, Kasbegi, Georgien",
      "fr": "L'église de la Trinité de Guerguéti sur sa crête au-dessus de Stepantsminda, avec les pentes enneigées du mont Kazbek en arrière-plan, Kazbegi, Géorgie",
      "es": "La iglesia de la Trinidad de Gergeti sobre su cresta encima de Stepantsminda, con las laderas nevadas del monte Kazbek al fondo, Kazbegi, Georgia",
      "nl": "De Drievuldigheidskerk van Gergeti op haar bergrug boven Stepantsminda, met de besneeuwde hellingen van de Kazbek erachter, Kazbegi, Georgië",
      "cs": "Kostel Nejsvětější Trojice v Gergeti na hřebeni nad Stepancmindou, za ním zasněžené svahy hory Kazbek, Kazbegi, Gruzie",
      "pl": "Kościół Świętej Trójcy w Gergeti na grzbiecie nad Stepancmindą, w tle ośnieżone zbocza góry Kazbek, Kazbegi, Gruzja"
    },
    tags: ['caucasus','planning','travel-tips','safety'],
    keywords: "is the Caucasus safe, is Georgia safe 2027, is Armenia safe, is Azerbaijan safe, Caucasus travel safety, Georgia Armenia Azerbaijan travel advisory, is it safe to travel to Georgia, Caucasus travel advice 2027, travel to Caucasus safe",
  },
]

// Blog title translation for a given article key from ui.json
function loadBlogTitle(lang, key) {
  try {
    const ui = JSON.parse(readFileSync(join(__dirname, `../src/i18n/locales/${lang}/ui.json`), 'utf-8'))
    return ui[key] || null
  } catch {
    return null
  }
}

// Full ui.json for a locale (used for the entity-tours listing meta templates).
function loadUi(lang) {
  try {
    return JSON.parse(readFileSync(join(__dirname, `../src/i18n/locales/${lang}/ui.json`), 'utf-8'))
  } catch {
    return {}
  }
}
const interp = (tpl, name) => (tpl || '').replace(/\{name\}/g, name)

// ---------------------------------------------------------------------------
// 2. Define all routes
// ---------------------------------------------------------------------------

const seoPageMap = {
  '': 'home',
  'about-us': 'aboutUs',
  'about-georgia': 'aboutGeorgia',
  'about-armenia': 'aboutArmenia',
  'about-azerbaijan': 'aboutAzerbaijan',
  'georgian-lari-currency-guide': 'lariGuide',
  'georgia-visa-entry-requirements': 'visaGuide',
  'armenia-visa-entry-requirements': 'armeniaVisaGuide',
  'azerbaijan-visa-entry-requirements': 'azerbaijanVisaGuide',
  'languages-of-georgia': 'languagesGuide',
  'kutaisi-international-airport': 'airportGuide',
  'tbilisi-international-airport': 'tbilisiAirportGuide',
  'tbilisi-metro': 'tbilisiMetro',
  'tbilisi-railway-station': 'tbilisiRailwayStation',
  'abkhazia': 'abkhazia',
  'georgia': 'destinations',
  'georgia/regions': 'destinationsRegions',
  'georgia/cities': 'destinationsCities',
  'georgia/places-to-visit': 'destinationsPlaces',
  'armenia': 'armenia',
  'armenia/regions': 'armeniaRegions',
  'armenia/cities': 'armeniaCities',
  'armenia/places-to-visit': 'armeniaPlaces',
  // Azerbaijan's landing and hubs are prerendered like Armenia's; while the
  // country is scaffolded, countryHubMeta('azerbaijan') puts a robots noindex
  // on each of the four (see staticPageRobots below) and generate-sitemap.js
  // leaves them out of the sitemap.
  'azerbaijan': 'azerbaijan',
  'azerbaijan/regions': 'azerbaijanRegions',
  'azerbaijan/cities': 'azerbaijanCities',
  'azerbaijan/places-to-visit': 'azerbaijanPlaces',
  // City detail pages + their things-to-do guides are emitted from the
  // destination registry (publishedDestinationPages), not from this map.
  'private-tours': 'privateTours',
  'group-tours': 'groupTours',
  // Country tours hubs. Robots (below) and sitemap inclusion are driven by the
  // SAME `tourHubRobots`/`countryHasAnyTours` tour-count check as the runtime
  // page — noindex while a country has zero tours, indexable the moment it
  // has one, with no manual toggle.
  'tours/georgia': 'toursGeorgia',
  'tours/armenia': 'toursArmenia',
  'tours/azerbaijan': 'toursAzerbaijan',
  'tours/caucasus': 'toursCaucasus',
  'shuttle-service': 'shuttle',
  'embassies': 'embassies',
  'embassies/georgia': 'embassiesGeorgia',
  'embassies/armenia': 'embassiesArmenia',
  'embassies/azerbaijan': 'embassiesAzerbaijan',
  'blog': 'blog',
  'faq': 'faq',
  'contact': 'contact',
  'privacy-policy': 'privacy',
  'terms-and-conditions': 'terms',
  'image-licensing': 'imageLicensing',
}

// Per-path og:image overrides for static pages (default is georgia-home.jpg).
const staticPageImages = {
  // Mirrors the `image` each embassies page passes to useSEO (see
  // EmbassiesPage.jsx / embassyData.js `embassyHosts`).
  'embassies': '/images/files/georgia-tour-03.jpg',
  'embassies/georgia': '/images/files/georgia-tour-03.jpg',
  'embassies/armenia': '/images/files/khor-virap-monastery-ararat-armenia-og.jpg',
  'embassies/azerbaijan': '/images/files/baku-flame-towers-azerbaijan-1200.webp',
  'kutaisi-international-airport': '/images/files/kutaisi-airport.jpg',
  'tbilisi-international-airport': '/images/files/tbilisi-old-town-narikala-mtkvari-georgia-1200.webp',
  'tbilisi-metro': '/images/files/tbilisi-metekhi-mtatsminda.jpg',
  'tbilisi-railway-station': '/images/files/old-tbilisi.jpg',
  'about-georgia': '/images/files/ushguli-svan-towers-village-svaneti-georgia-og-1200x630.jpg',
  'georgian-lari-currency-guide': '/images/files/georgian-lari-banknotes-currency-georgia-og.jpg',
  // Armenia's own 1.91:1 social crop. Without it this page inherited the
  // site-wide georgia-home.jpg default — a Georgian photo on an Armenian page.
  'armenia': '/images/files/khor-virap-monastery-ararat-armenia-og.jpg',
  'armenia-visa-entry-requirements': '/images/files/khor-virap-monastery-ararat-armenia-og.jpg',
  'about-armenia': '/images/files/khor-virap-monastery-ararat-armenia-og.jpg',
  // No Azerbaijan photograph exists in the repo yet — strip the site-wide
  // Georgian default rather than let this page inherit another country's photo.
  'about-azerbaijan': null,
  // Azerbaijan has no photograph of its own yet. `null` (not a missing key)
  // tells emitHtml to strip the site-wide Georgian default rather than let a
  // country's pages inherit another country's social card.
  'azerbaijan': null,
  'azerbaijan/regions': null,
  'azerbaijan/cities': null,
  'azerbaijan/places-to-visit': null,
  'azerbaijan-visa-entry-requirements': null,
  // The tour chooser and the four tour hubs: the same photo each hub's card
  // shows on /private-tours, from the one hub registry the runtime page also
  // reads (useSEO `image`), so the static head and the hydrated head agree.
  'private-tours': TOUR_HUB_CHOOSER_IMAGE,
  'tours/georgia': tourHubById.georgia.image,
  'tours/armenia': tourHubById.armenia.image,
  'tours/azerbaijan': tourHubById.azerbaijan.image,
  'tours/caucasus': tourHubById.caucasus.image,
}

// Dedicated social records ({ src, width, height, alt{lang} }) for a country's
// landing page and hubs, from the same places.js data the runtime reads. The
// three Armenia hubs used to fall through to the georgia-home.jpg default
// above — a Georgian photo on an Armenian page. Georgia declares none, so its
// landing and hubs keep the exact head they have always had.
const staticPageSocial = {
  'armenia': countryHubSocialImage('armenia', 'landing'),
  'armenia/regions': countryHubSocialImage('armenia', 'regions'),
  'armenia/cities': countryHubSocialImage('armenia', 'cities'),
  'armenia/places-to-visit': countryHubSocialImage('armenia', 'places'),
  // About Georgia's hero (Ushguli's Svan towers against the Greater
  // Caucasus — higher native resolution than the previous Gergeti panorama,
  // which was visibly soft on a retina/4K display), matching the width/height
  // of the existing -og-1200x630 crop this asset already ships with.
  'about-georgia': {
    src: '/images/files/ushguli-svan-towers-village-svaneti-georgia-og-1200x630.jpg',
    width: 1200,
    height: 630,
    alt: {
      en: 'Svan defensive towers in Ushguli village beneath the Greater Caucasus mountains, Svaneti, Georgia',
      de: 'Swanische Türme im Dorf Ushguli unter den Bergen des Großen Kaukasus, Svaneti, Georgien',
      fr: "Tours svanes du village d'Ushguli sous les montagnes du Grand Caucase, Svaneti, Géorgie",
      es: 'Torres svanas del pueblo de Ushguli bajo las montañas del Gran Cáucaso, Svaneti, Georgia',
      nl: 'Svaanse torens in het dorp Ushguli onder de bergen van de Grote Kaukasus, Svaneti, Georgië',
      cs: 'Svanské věže ve vesnici Ushguli pod horami Velkého Kavkazu, Svaneti, Gruzie',
      pl: 'Svańskie wieże we wsi Ushguli pod górami Wielkiego Kaukazu, Svaneti, Gruzja',
    },
  },
  // Georgian Lari guide's new hero/card image (20/50/100 lari banknotes),
  // matching the -og.jpg crop generated alongside it.
  'georgian-lari-currency-guide': {
    src: '/images/files/georgian-lari-banknotes-currency-georgia-og.jpg',
    width: 1200,
    height: 630,
    alt: {
      en: 'Georgian lari banknotes: 20, 50 and 100 GEL',
      de: 'Georgische Lari-Banknoten: 20, 50 und 100 GEL',
      fr: 'Billets en lari géorgien : 20, 50 et 100 GEL',
      es: 'Billetes de lari georgiano: 20, 50 y 100 GEL',
      nl: 'Georgische laribiljetten: 20, 50 en 100 GEL',
      cs: 'Bankovky gruzínského lari: 20, 50 a 100 GEL',
      pl: 'Banknoty gruzińskiego lari: 20, 50 i 100 GEL',
    },
  },
}

// Robots directive for a country's landing page and hubs, from the same
// places.js record the runtime reads (useSEO emits the identical tag on
// hydrate). Only a scaffolded country declares one; every other static page
// keeps a head with no robots meta at all, exactly as before.
const staticPageRobots = {
  'azerbaijan': countryHubMeta('azerbaijan'),
  'azerbaijan/regions': countryHubMeta('azerbaijan'),
  'azerbaijan/cities': countryHubMeta('azerbaijan'),
  'azerbaijan/places-to-visit': countryHubMeta('azerbaijan'),
  // Country tours hubs — a SEPARATE, tour-count-driven mechanism (unrelated to
  // countryHubMeta above, which gates the destination-guide hubs). Georgia
  // always has tours (it's the default tourCountry), so this always
  // resolves to null — added for consistency with the other three.
  'tours/georgia': tourHubRobots('georgia'),
  'tours/armenia': tourHubRobots('armenia'),
  'tours/azerbaijan': tourHubRobots('azerbaijan'),
  'tours/caucasus': tourHubRobots('caucasus'),
}

// ---------------------------------------------------------------------------
// 3. Build per-route HTML
// ---------------------------------------------------------------------------

// Internal-link graph, keyed by locale + route path. Built from the same
// registries as the routes above, so it can only ever reference pages this
// script actually emits.
const linkGraph = createLinkGraph({
  tours,
  blogArticles,
  langs: LANGS,
  seoTitle: getSEO,
  tourTitle: (lang, tour) => loadTourTranslations(lang)[tour.slug]?.title || tour.title,
  blogTitle: (lang, article) => loadBlogTitle(lang, article.titleKey) || article.title,
})

const jsonLdBuilder = createJsonLdBuilder({ seoFor: getSEO })

// Page-specific structured data, tagged data-seo-jsonld so the runtime hook
// replaces this element's contents instead of appending a second block. `<` is
// escaped so a description containing "</script>" cannot close the tag early.
function renderJsonLd(graph, lang) {
  if (!graph) return ''
  const json = JSON.stringify(normalizeJsonLdUrls(withImageLicensing(graph, lang))).replace(/</g, '\\u003c')
  return `<script type="application/ld+json" data-seo-jsonld>${json}</script>`
}

// Fallback navigation rendered inside #root. React mounts with createRoot(),
// which empties the container on first render, so this is only ever seen by a
// client that does not run JavaScript — which is exactly the client that
// otherwise sees a blank page and no links at all.
function renderCrawlLinks(links) {
  if (!links.length) return ''
  const items = links
    .map(({ href, text }) => `<li><a href="${escAttr(href)}">${escHtml(text)}</a></li>`)
    .join('')
  return `<nav class="prerender-nav" aria-label="Site navigation"><ul>${items}</ul></nav>`
}

const template = readFileSync(join(DIST, 'index.html'), 'utf-8')
// The company's own address, used for the geo tags on the home and contact
// pages only. Identical to the values the shared template used to hardcode
// onto every page.
const COMPANY_GEO = { region: 'GE-TB', placename: 'Tbilisi', lat: '41.7151', lng: '44.8271' }
let fileCount = 0

// Set a meta tag's content, appending the tag if the template doesn't have it.
// Used for the optional image-SEO tags (og:image:alt / width / height) that the
// base template doesn't ship. No-op when content is empty.
function setOrAppendMeta($, name, content, attr = 'property') {
  if (content === undefined || content === null || content === '') return
  const sel = `meta[${attr}="${name}"]`
  if ($(sel).length) $(sel).attr('content', String(content))
  else $('head').append(`<meta ${attr}="${name}" content="${escAttr(String(content))}">`)
}

// Page writes are queued rather than executed inline: rendering the body is
// async (see emitHtml), while the generation loops below are plain synchronous
// for-loops. drainPages() runs the queue once they have all been walked.
const pageQueue = []
function writeHtml(filePath, lang, meta) {
  pageQueue.push({ filePath, lang, meta })
}

async function drainPages() {
  for (const { filePath, lang, meta } of pageQueue) {
    await emitHtml(filePath, lang, meta)
  }
}

async function emitHtml(filePath, lang, { title, description, keywords, canonical, image, ogImage, ogImageAlt, ogImageWidth, ogImageHeight, heroPreload, homeHero, ogLocale, jsonLd, geo, robots }) {
  // Use the trailing-slash form the host serves at 200; this also flows through
  // to the hreflang/x-default alternates and og:url derived from it below.
  canonical = withTrailingSlash(canonical)
  const $ = load(template)

  // html lang
  $('html').attr('lang', lang)

  // title
  $('title').text(title)

  // meta description
  $('meta[name="description"]').attr('content', description)

  // Robots directive — only for a page that passes one (a scaffolded country's
  // landing and hubs). The template carries no robots meta, so every other
  // page's head is untouched here.
  if (robots) setOrAppendMeta($, 'robots', robots, 'name')

  // meta keywords
  if (keywords) {
    if ($('meta[name="keywords"]').length) {
      $('meta[name="keywords"]').attr('content', keywords)
    } else {
      $('head').append(`<meta name="keywords" content="${escAttr(keywords)}">`)
    }
  }

  // canonical
  $('link[rel="canonical"]').attr('href', canonical)

  // Optional LCP hero preload (only pages that set heroPreload) — a static
  // <link rel=preload as=image> so the browser fetches the hero (a CSS
  // background, discovered late) from the initial HTML. Tagged data-seo-preload
  // so the client-side useSEO reuses this element instead of appending a second.
  if (heroPreload) {
    $('head').append(
      `<link rel="preload" as="image" href="${escAttr(heroPreload)}" type="image/avif" fetchpriority="high" data-seo-preload>`,
    )
  }

  // Home page only: the hero is a video over a poster, and the poster (a CSS
  // background) is the LCP element. Preload the one that matches the viewport -
  // the media queries mirror `.hero--home-video` in styles.css and HeroVideo.jsx.
  // Own attribute (not data-seo-preload) so the client-side useSEO leaves them alone.
  if (homeHero) {
    const p = (size, media) =>
      `<link rel="preload" as="image" href="/videos/home-hero/hikasus-hero-poster-${size}.jpg" type="image/jpeg" media="${media}" fetchpriority="high" data-home-hero-preload>`
    $('head').append(
      p('mobile', '(orientation: portrait)'),
      p('tablet', '(orientation: landscape) and (max-width: 1023.98px)'),
      p('desktop', '(orientation: landscape) and (min-width: 1024px)'),
    )
  }

  // OG tags
  $('meta[property="og:title"]').attr('content', title)
  $('meta[property="og:description"]').attr('content', description)
  $('meta[property="og:url"]').attr('content', canonical)
  $('meta[property="og:locale"]').attr('content', ogLocale)
  // Prefer a dedicated 1.91:1 social image when supplied, otherwise the hero.
  // An `image` of exactly `null` means "this page has no honest social image":
  // the template's site-wide default (a Georgian photo) is REMOVED rather than
  // inherited, so a page of another country never ships a Georgian social card.
  // `undefined` keeps the long-standing behaviour: the template default stays.
  const ogImg = ogImage || image
  const noSocial = !ogImg && image === null
  if (ogImg) {
    const imgUrl = ogImg.startsWith('http') ? ogImg : `${SITE_URL}${ogImg}`
    $('meta[property="og:image"]').attr('content', imgUrl)
    setOrAppendMeta($, 'og:image:alt', ogImageAlt, 'property')
    setOrAppendMeta($, 'og:image:width', ogImageWidth, 'property')
    setOrAppendMeta($, 'og:image:height', ogImageHeight, 'property')
  } else if (noSocial) {
    $('meta[property="og:image"]').remove()
  }

  // Twitter Card
  $('meta[name="twitter:title"]').attr('content', title)
  $('meta[name="twitter:description"]').attr('content', description)
  if (ogImg) {
    const imgUrl = ogImg.startsWith('http') ? ogImg : `${SITE_URL}${ogImg}`
    $('meta[name="twitter:image"]').attr('content', imgUrl)
    setOrAppendMeta($, 'twitter:image:alt', ogImageAlt, 'name')
  } else if (noSocial) {
    $('meta[name="twitter:image"]').remove()
  }

  // Remove existing og:locale:alternate tags
  $('meta[property="og:locale:alternate"]').remove()

  // Add hreflang alternates
  // Remove any existing hreflang links
  $('link[rel="alternate"][hreflang]').remove()

  // Build the path portion from canonical (everything after SITE_URL/{lang})
  const canonicalPath = canonical.replace(`${SITE_URL}/${lang}`, '')

  // The Ivory theme is site-wide now, so `theme-ivory` lives on <html> in
  // index.html and arrives here with the template — there is no per-route hook
  // any more. The Google Fonts link it used to strip is gone from the template
  // too, so nothing needs removing here either.

  for (const altLang of LANGS) {
    const altUrl = `${SITE_URL}/${altLang}${canonicalPath}`
    $('head').append(`<link rel="alternate" hreflang="${altLang}" href="${altUrl}">`)
    if (altLang !== lang) {
      const altLocale = localeMap[altLang]
      $('meta[property="og:locale"]').after(`<meta property="og:locale:alternate" content="${altLocale}">`)
    }
  }
  // x-default points to English version
  $('head').append(`<link rel="alternate" hreflang="x-default" href="${SITE_URL}/en${canonicalPath}">`)

  // Geo tags. Emitted ONLY for a page with one real location: a place record
  // that carries `geoMeta`, or the two site pages that legitimately describe
  // the company address. A hub, an index or a page with no coordinates gets no
  // geo tags at all, which is the honest answer -- the template used to give
  // every page Tbilisi's.
  if (geo) {
    setOrAppendMeta($, 'geo.region', geo.region, 'name')
    setOrAppendMeta($, 'geo.placename', geo.placename, 'name')
    setOrAppendMeta($, 'geo.position', `${geo.lat};${geo.lng}`, 'name')
    setOrAppendMeta($, 'ICBM', `${geo.lat}, ${geo.lng}`, 'name')
  }

  // Page-specific JSON-LD (see renderJsonLd). The generic TravelAgency block
  // from the template stays; this adds the entity/breadcrumb/image nodes.
  // A caller may hand over a finished graph instead of one looked up by
  // route — tour pages do, because theirs is built by the same module the
  // React page uses rather than by the route table in seo-jsonld.js.
  const ldHtml = renderJsonLd(jsonLd || jsonLdBuilder.forRoute(lang, canonicalPath), lang)
  if (ldHtml) $('head').append(ldHtml)

  // The page body, rendered from the same React tree the browser mounts, so the
  // article text is in the static HTML without executing JavaScript.
  await prepareLocale(lang)
  const body = await renderPage(`/${lang}${canonicalPath}`)

  // The real page carries most of the crawlable link graph now (header, footer,
  // in-content links), but not all of it: the language switcher is a JS dropdown
  // that renders buttons rather than anchors, and the parent/sibling links the
  // graph adds are not all expressed in the UI — without this, 91 pages (the
  // border crossings and the Tbilisi transport guides) end up with no inbound
  // link at all. So the block is kept, moved out of #root and into <noscript>.
  //
  // Out of #root because React now hydrates that container and would treat any
  // markup it did not render as a mismatch; <noscript> because a JS visitor must
  // see exactly what they saw before, i.e. nothing. This is the element's proper
  // use — a genuine no-script fallback, not links hidden behind CSS.
  const crawlLinks = renderCrawlLinks(linkGraph.linksFor(lang, canonicalPath))
  const noscript = crawlLinks ? `<noscript>${crawlLinks}</noscript>` : ''

  // Injected into the serialised string rather than through cheerio. Re-parsing
  // React's markup would re-serialise it (attribute quoting, void elements,
  // entity escaping) and hydration compares the two character by character.
  $('#root').empty()
  let html = $.html()
  const ROOT_EMPTY = '<div id="root"></div>'
  if (!html.includes(ROOT_EMPTY)) {
    throw new Error(`No empty #root to fill in ${filePath} — template changed?`)
  }
  // data-ssr tells src/main.jsx to hydrate rather than render from scratch. It
  // lives on the container element, which React does not manage or diff.
  html = html.replace(ROOT_EMPTY, `<div id="root" data-ssr="">${body}</div>${noscript}`)

  const dir = dirname(filePath)
  mkdirSync(dir, { recursive: true })
  writeFileSync(filePath, html, 'utf-8')
  fileCount++
}

function escAttr(str) {
  return str.replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function escHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// Static redirect stub for an old URL -> its new canonical location. Crawlers
// without JS follow the meta-refresh + canonical; the SPA router redirects
// in-browser. Used for the legacy flat city URLs after the move under /cities.
function writeRedirectStub(filePath, target) {
  target = withTrailingSlash(target)
  const $ = load(template)
  $('head').prepend(`<meta http-equiv="refresh" content="0; url=${target}">`)
  $('link[rel="canonical"]').attr('href', target)
  // ⚠️ NO `noindex` HERE — deliberately. A stub previously carried
  // `noindex, follow` AND a rel=canonical to its destination, which are
  // contradictory instructions: noindex says "drop this URL", canonical says
  // "merge this URL into that one". Google's guidance is to pick one, and if the
  // page is dropped before the canonical is processed the consolidation signal
  // is simply lost — the legacy URL's accumulated equity goes nowhere instead of
  // flowing to the live page.
  //
  // Canonical + an instant meta-refresh is the coherent pairing for a moved URL,
  // so the robots meta inherited from the template is removed and none is added
  // back (absence = the default index,follow, and the canonical does the work).
  //
  // The tradeoff, stated plainly: without noindex a stub *could* be indexed if
  // Google disregards the canonical. The instant refresh makes that unlikely,
  // and a real 301 at the edge would remove the question entirely — see
  // docs/redirects/, which is generated and still unapplied.
  $('meta[name="robots"]').remove()
  // Give the stub a real anchor to its destination, not only the meta-refresh
  // and the canonical, so a crawler without JS has a link to follow.
  $('#root').html(renderCrawlLinks([{ href: target, text: target }]))
  mkdirSync(dirname(filePath), { recursive: true })
  writeFileSync(filePath, $.html(), 'utf-8')
  fileCount++
}

// ---------------------------------------------------------------------------
// 4. Generate all pages
// ---------------------------------------------------------------------------

console.log('Pre-rendering SEO HTML files...')

for (const lang of LANGS) {
  const tourTrans = loadTourTranslations(lang)
  const ogLocale = localeMap[lang]

  // --- Static pages ---
  for (const [path, seoKey] of Object.entries(seoPageMap)) {
    const data = getSEO(seoKey, lang)
    const canonical = path
      ? `${SITE_URL}/${lang}/${path}`
      : `${SITE_URL}/${lang}`
    const filePath = path
      ? join(DIST, lang, path, 'index.html')
      : join(DIST, lang, 'index.html')

    writeHtml(filePath, lang, {
      title: data.title,
      description: data.description,
      keywords: data.keywords,
      canonical,
      // A key set to `null` is an explicit "no social image" (see the map);
      // only an absent key takes the site-wide default.
      image: path in staticPageImages ? staticPageImages[path] : '/images/files/georgia-home.jpg',
      ...(staticPageSocial[path] ? {
        ogImage: staticPageSocial[path].src,
        ogImageAlt: staticPageSocial[path].alt?.[lang] || staticPageSocial[path].alt?.en,
        ogImageWidth: staticPageSocial[path].width,
        ogImageHeight: staticPageSocial[path].height,
      } : {}),
      ogLocale,
      // The two pages that really are about the company's own address keep the
      // geo tags the shared template used to give every page.
      geo: (path === '' || path === 'contact') ? COMPANY_GEO : undefined,
      homeHero: path === '',
      robots: staticPageRobots[path] || undefined,
    })
  }

  // --- Destination detail pages (regions / cities / sites) from the registry ---
  for (const dest of publishedDestinationPages()) {
    const data = getSEO(dest.seoKey, lang)
    const canonical = `${SITE_URL}/${lang}/${dest.path}`
    const filePath = join(DIST, lang, dest.path, 'index.html')
    writeHtml(filePath, lang, {
      title: data.title,
      description: data.description,
      keywords: data.keywords,
      canonical,
      // Country-aware social fallback. A destination with its own photograph is
      // unchanged; one without gets ITS COUNTRY'S image instead of the site-wide
      // Georgian default, which was putting a Georgian photo on every Armenian
      // page's social card. countrySocialImage('georgia') is that same default,
      // so every Georgian page is byte-identical.
      image: dest.image || countrySocialImage(dest.country),
      // Optional image-SEO extras (only sites that define them, e.g. Batonis
      // Tsikhe): dedicated social image + dimensions + per-locale alt text.
      ogImage: dest.ogImage,
      ogImageAlt: dest.imageAlt?.[lang],
      ogImageWidth: dest.ogImageWidth,
      ogImageHeight: dest.ogImageHeight,
      heroPreload: dest.heroPreload,
      ogLocale,
      // The record's own coordinates, when it has them. Records without
      // `geoMeta` emit no geo tags rather than inheriting a false Tbilisi.
      geo: dest.geo,
    })
  }

  // --- Border-crossing pages (overview guide + individual crossings) ---
  for (const bp of publishedBorderPages()) {
    const data = getSEO(bp.seoKey, lang)
    const canonical = `${SITE_URL}/${lang}/${bp.path}`
    const filePath = join(DIST, lang, bp.path, 'index.html')
    writeHtml(filePath, lang, {
      title: data.title,
      description: data.description,
      keywords: data.keywords,
      canonical,
      image: bp.image || '/images/files/georgia-home.jpg',
      ogLocale,
    })
  }

  // --- Old URLs (the /destinations tree + flat things-to-do) -> redirect
  //     stubs pointing at their new /georgia home. ---
  for (const { from, to } of legacyRedirects()) {
    const filePath = join(DIST, lang, from, 'index.html')
    writeRedirectStub(filePath, `${SITE_URL}/${lang}/${to}`)
  }

  // --- Tour detail pages ---
  for (const tour of tours) {
    const tt = tourTrans[tour.slug]
    const prefix = tour.type === 'group' ? 'group-tours' : 'private-tours'
    const title = `${tt?.seoTitle || tour.seoTitle || tt?.title || tour.title} | Hikasus Travel`
    const description = tt?.metaDescription || tour.metaDescription || (tt?.description || tour.description || '').slice(0, 160)

    // Generate keywords matching the runtime logic
    const typeLabel = tour.type === 'group' ? 'group tour' : 'private tour'
    const daysLabel = tour.days ? `${tour.days}-day Georgia tour` : 'Georgia tour'
    const itinKeywords = tour.itineraryTitles.map(loc => `${loc} tour`)
    const keywords = [
      `book ${typeLabel} Georgia`,
      daysLabel,
      ...itinKeywords,
      `Georgia ${typeLabel} itinerary`,
      'book Georgia adventure',
    ].join(', ')

    const canonical = `${SITE_URL}/${lang}/${prefix}/${tour.slug}`
    const filePath = join(DIST, lang, prefix, tour.slug, 'index.html')

    writeHtml(filePath, lang, {
      title,
      description,
      keywords,
      canonical,
      image: tour.heroImage,
      // When the tour ships a dedicated social image (1.91:1 og.jpg), use it for
      // og:image with a per-locale alt; otherwise og:image falls back to the hero
      // (no alt), matching the previous behaviour for every other tour.
      ogImage: tour.ogImage || undefined,
      ogImageAlt: tour.ogImage ? (tour.imageAlt?.[lang] || tour.imageAlt?.en || undefined) : undefined,
      ogImageWidth: tour.ogImage ? tour.ogImageWidth : undefined,
      ogImageHeight: tour.ogImage ? tour.ogImageHeight : undefined,
      ogLocale,
      // The page graph, from the tour record proper (not the regex-parsed
      // summary this loop iterates) and from this locale's translations.
      jsonLd: buildTourSeo({
        tour: tourRecords.find((r) => r.slug === tour.slug),
        tt,
        lang,
      }).jsonLd,
    })

    // Renamed tour slug(s): every old URL 301-redirects to the new canonical
    // (mirrors the client-side TourSlugRedirect routes in App.jsx).
    for (const former of tour.formerSlugs) {
      const oldFilePath = join(DIST, lang, prefix, former, 'index.html')
      writeRedirectStub(oldFilePath, canonical)
    }
  }

  // --- Destination/attraction "<Entity> Tours" listing pages ---
  const ui = loadUi(lang)
  for (const ep of entityTourPages) {
    const title = interp(ui['tours.listMetaTitle'], ep.name)
    const description = interp(ui[ep.country !== 'georgia' ? 'tours.listMetaDescriptionCaucasus' : 'tours.listMetaDescription'], ep.name)
    const canonical = `${SITE_URL}/${lang}/${ep.path}`
    const filePath = join(DIST, lang, ep.path, 'index.html')
    writeHtml(filePath, lang, {
      title,
      description,
      canonical,
      image: '/images/files/georgia-tour-01.jpg',
      ogLocale,
    })
  }

  // --- Private Tours collection pages (/:lang/private-tours/<collection>) ---
  for (const c of privateTourCollectionPages) {
    writeHtml(join(DIST, lang, c.path, 'index.html'), lang, {
      title: ui[c.titleKey],
      description: ui[c.descriptionKey],
      canonical: `${SITE_URL}/${lang}/${c.path}`,
      image: '/images/files/georgia-tour-01.jpg',
      ogLocale,
    })
  }

  // --- Blog article pages ---
  for (const article of blogArticles) {
    const translatedTitle = loadBlogTitle(lang, article.titleKey) || article.title
    // Optional per-article SEO overrides (separate from titleKey/descKey, which
    // drive the visible H1 and the card excerpt).
    const seoTitleOverride = article.seoTitleKey ? loadBlogTitle(lang, article.seoTitleKey) : null
    const metaDescOverride = article.metaDescKey ? loadBlogTitle(lang, article.metaDescKey) : null
    const title = (lang === 'en' && article.seoTitle)
      ? article.seoTitle
      : (seoTitleOverride || `${translatedTitle} | Hikasus Travel Blog`)
    // JSON-LD keeps the legacy description; only the meta tags use the SEO override.
    const schemaDescription = (article.descKey && loadBlogTitle(lang, article.descKey)) || article.metaDescription || article.excerpt
    const description = metaDescOverride || schemaDescription
    const tagKeywords = article.tags.flatMap(tag => [
      `Georgia ${tag.replace(/-/g, ' ')}`,
    ])
    const keywords = article.keywords || [...tagKeywords, 'travel tips Georgia'].join(', ')

    const canonical = `${SITE_URL}/${lang}/blog/${article.slug}`
    const filePath = join(DIST, lang, 'blog', article.slug, 'index.html')

    writeHtml(filePath, lang, {
      title,
      description,
      keywords,
      canonical,
      image: article.heroImage,
      ogImage: article.ogImage,
      ogImageAlt: article.ogImageAlt?.[lang],
      ogImageWidth: article.ogImageWidth,
      ogImageHeight: article.ogImageHeight,
      ogLocale,
      jsonLd: (() => {
        const record = blogRecords.find((r) => r.slug === article.slug)
        const tr = record && lang !== 'en' ? record.translations?.[lang] || null : null
        return buildBlogJsonLd({ article: record, lang, description: schemaDescription, faq: tr?.faq || record?.faq })
      })(),
    })
  }
}

// ---------------------------------------------------------------------------
// 4b. Render and write the queued pages (see writeHtml/drainPages)
// ---------------------------------------------------------------------------
console.log(`Rendering ${pageQueue.length} page bodies...`)
await drainPages()

// ---------------------------------------------------------------------------
// 5. Generate 404.html (SPA fallback)
// ---------------------------------------------------------------------------
copyFileSync(join(DIST, 'index.html'), join(DIST, '404.html'))
console.log('Created dist/404.html (SPA fallback)')

// ---------------------------------------------------------------------------
// 6. Root document — canonicalises to /en/ and is deliberately absent from the
//    sitemap, but it is the URL the domain resolves to, so it must offer a
//    crawl path into the seven locale home pages rather than an empty body.
//    Written after the 404 copy so the fallback keeps its previous content.
// ---------------------------------------------------------------------------
{
  const $ = load(readFileSync(join(DIST, 'index.html'), 'utf-8'))
  $('#root').html(renderCrawlLinks(
    LANGS.map((l) => ({ href: `/${l}/`, text: langNames[l] || l })),
  ))
  writeFileSync(join(DIST, 'index.html'), $.html(), 'utf-8')
  console.log('Added locale links to dist/index.html')
}

console.log(`Pre-render complete: ${fileCount} HTML files generated.`)
