// Destination/attraction -> tours mapping. Source of truth for the
// "<Entity> Tours" tags shown on region/city/place pages and for the generated
// /tours/<entity-slug>-tours listing pages.
//
// GENERATED, then checked in (auditable + deterministic). For every ACTIVE tour
// in tours.js we collect the places it visits from `tour.map.markers[].title`
// (structured); for the three tours that ship no markers we read the itinerary
// text. Name variants are reconciled via an alias table (e.g. Ananuri /
// Ananuri Fortress / Ananuri Complex; Tsinandali / Tsinandali Estate;
// Stepantsminda / Kazbegi; Batonistsikhe / …Castle; Sameba / Holy Trinity;
// Stalin Museum -> Gori; Gremi; Juta; Dadiani Palace; Svaneti Museum; Ali & Nino).
// Regions are INFERRED from the cities/sites a tour visits (a tour "includes" a
// region only when it includes a published city/site in that region — never
// region-only). Only entities with >=1 active tour appear below, so a tag or a
// listing page is never produced for an empty result.
//
// To regenerate after tour data changes: re-run the markers+itinerary match
// against tours.js / places.js and replace ENTITY_TOURS. Keys are
// `${entityType}:${entitySlug}`; values are active tour slugs (private + group).
// NOTE: explicit .js extensions — this module is dynamically imported by the
// Node build scripts (prerender.js / generate-sitemap.js), where extensionless
// ESM specifiers do not resolve. Vite resolves the extension too.
import { tours } from './tours.js'
import { regions, cities, sites, countryOf } from './places.js'

export const ENTITY_TOURS = {
  'city|akhaltsikhe': ['6-day-georgia-private-tour-highlights-from-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'city|batumi': ['5-day-private-tour-from-tbilisi-to-batumi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'city|borjomi': ['6-day-georgia-private-tour-highlights-from-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'city|gori': ['5-day-private-tour-from-tbilisi-to-batumi', '6-day-georgia-private-tour-highlights-from-tbilisi', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '10-day-georgia-armenia-tour'],
  'city|gudauri': ['7-day-gudauri-ski-tour-from-tbilisi', '8-day-winter-ski-tour-from-kutaisi', '9-day-georgia-wine-and-adventure-tour', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', '11-day-winter-ski-tour-from-kutaisi'],
  'city|kazbegi': ['15-day-caucasus-group-tour', '11-day-caucasus-group-tour-azerbaijan-georgia', '11-day-caucasus-group-tour-georgia-armenia', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', '9-day-georgia-wine-and-adventure-tour', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '10-day-georgia-armenia-tour', '14-day-caucasus-tour', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'city|kutaisi': ['5-day-private-tour-from-tbilisi-to-batumi', '6-day-georgia-private-tour-highlights-from-tbilisi', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '8-day-winter-ski-tour-from-kutaisi', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '11-day-winter-ski-tour-from-kutaisi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '7-day-svaneti-tour-from-kutaisi', '8-day-georgia-food-wine-tour'],
  'city|martvili': ['6-day-georgia-private-tour-highlights-from-tbilisi', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '7-day-svaneti-tour-from-kutaisi'],
  'city|mestia': ['12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '7-day-svaneti-tour-from-kutaisi'],
  'city|mtskheta': ['15-day-caucasus-group-tour', '11-day-caucasus-group-tour-azerbaijan-georgia', '11-day-caucasus-group-tour-georgia-armenia', '5-day-private-tour-from-tbilisi-to-batumi', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '8-day-georgia-food-wine-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', '9-day-georgia-wine-and-adventure-tour', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '10-day-georgia-armenia-tour', '14-day-caucasus-tour', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'city|sighnaghi': ['15-day-caucasus-group-tour', '11-day-caucasus-group-tour-azerbaijan-georgia', '11-day-caucasus-group-tour-georgia-armenia', '3-day-kakheti-wine-and-food-tour-from-tbilisi', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '8-day-georgia-food-wine-tour', '9-day-georgia-wine-and-adventure-tour', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '10-day-georgia-armenia-tour', '14-day-caucasus-tour', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'city|tbilisi': ['15-day-caucasus-group-tour', '11-day-caucasus-group-tour-azerbaijan-georgia', '11-day-caucasus-group-tour-georgia-armenia', '3-day-kakheti-wine-and-food-tour-from-tbilisi', '5-day-private-tour-from-tbilisi-to-batumi', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '6-day-georgia-private-tour-highlights-from-tbilisi', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '7-day-gudauri-ski-tour-from-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '8-day-georgia-food-wine-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', '9-day-georgia-wine-and-adventure-tour', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '10-day-georgia-armenia-tour', '14-day-caucasus-tour', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'city|telavi': ['15-day-caucasus-group-tour', '11-day-caucasus-group-tour-azerbaijan-georgia', '11-day-caucasus-group-tour-georgia-armenia', '3-day-kakheti-wine-and-food-tour-from-tbilisi', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '8-day-georgia-food-wine-tour', '9-day-georgia-wine-and-adventure-tour', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '10-day-georgia-armenia-tour', '14-day-caucasus-tour', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'city|ushguli': ['12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '7-day-svaneti-tour-from-kutaisi'],
  'city|zugdidi': ['20-day-georgia-grand-tour-wine-hiking-and-culture', '7-day-svaneti-tour-from-kutaisi'],
  'region|adjara': ['5-day-private-tour-from-tbilisi-to-batumi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'region|guria': ['5-day-private-tour-from-tbilisi-to-batumi'],
  'region|imereti': ['5-day-private-tour-from-tbilisi-to-batumi', '6-day-georgia-private-tour-highlights-from-tbilisi', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '8-day-winter-ski-tour-from-kutaisi', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '11-day-winter-ski-tour-from-kutaisi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '7-day-svaneti-tour-from-kutaisi', '8-day-georgia-food-wine-tour'],
  'region|kakheti': ['15-day-caucasus-group-tour', '11-day-caucasus-group-tour-azerbaijan-georgia', '11-day-caucasus-group-tour-georgia-armenia', '3-day-kakheti-wine-and-food-tour-from-tbilisi', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '8-day-georgia-food-wine-tour', '9-day-georgia-wine-and-adventure-tour', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '10-day-georgia-armenia-tour', '14-day-caucasus-tour', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'region|mtskheta-mtianeti': ['15-day-caucasus-group-tour', '11-day-caucasus-group-tour-azerbaijan-georgia', '11-day-caucasus-group-tour-georgia-armenia', '5-day-private-tour-from-tbilisi-to-batumi', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '7-day-gudauri-ski-tour-from-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '8-day-georgia-food-wine-tour', '8-day-winter-ski-tour-from-kutaisi', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', '9-day-georgia-wine-and-adventure-tour', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '11-day-winter-ski-tour-from-kutaisi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '10-day-georgia-armenia-tour', '14-day-caucasus-tour', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'region|samegrelo': ['6-day-georgia-private-tour-highlights-from-tbilisi', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '7-day-svaneti-tour-from-kutaisi'],
  'region|samtskhe-javakheti': ['6-day-georgia-private-tour-highlights-from-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', '11-day-winter-ski-tour-from-kutaisi', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'region|shida-kartli': ['5-day-private-tour-from-tbilisi-to-batumi', '6-day-georgia-private-tour-highlights-from-tbilisi', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '10-day-georgia-armenia-tour'],
  'region|svaneti': ['12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '7-day-svaneti-tour-from-kutaisi'],
  'site|abanotubani-sulfur-baths': ['15-day-caucasus-group-tour', '11-day-caucasus-group-tour-azerbaijan-georgia', '11-day-caucasus-group-tour-georgia-armenia', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', '20-day-georgia-grand-tour-wine-hiking-and-culture', '10-day-georgia-armenia-tour', '14-day-caucasus-tour', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour', '8-day-georgia-food-wine-tour'],
  'site|alaverdi-monastery': ['9-day-georgia-wine-and-adventure-tour'],
  'site|ali-and-nino-statue': ['5-day-private-tour-from-tbilisi-to-batumi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|ananuri-fortress': ['15-day-caucasus-group-tour', '11-day-caucasus-group-tour-azerbaijan-georgia', '11-day-caucasus-group-tour-georgia-armenia', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', '9-day-georgia-wine-and-adventure-tour', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '10-day-georgia-armenia-tour', '14-day-caucasus-tour', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'site|argo-cable-car': ['5-day-private-tour-from-tbilisi-to-batumi'],
  'site|bagrati-cathedral': ['6-day-georgia-private-tour-highlights-from-tbilisi', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|batonistsikhe-fortress': ['3-day-kakheti-wine-and-food-tour-from-tbilisi', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|batumi-botanical-garden': ['5-day-private-tour-from-tbilisi-to-batumi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|batumi-boulevard': ['georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|bodbe-monastery': ['3-day-kakheti-wine-and-food-tour-from-tbilisi', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '8-day-georgia-food-wine-tour', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|borjomi-central-park': ['6-day-georgia-private-tour-highlights-from-tbilisi', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'site|dadiani-palace-museum': ['20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|david-gareja-monastery': ['20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|europe-square-batumi': ['5-day-private-tour-from-tbilisi-to-batumi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty'],
  'site|freedom-square': ['georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration'],
  'site|gelati-monastery': ['5-day-private-tour-from-tbilisi-to-batumi', '6-day-georgia-private-tour-highlights-from-tbilisi', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '8-day-georgia-food-wine-tour'],
  'site|gergeti-trinity-church': ['5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', '9-day-georgia-wine-and-adventure-tour', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|gombori-pass': ['3-day-kakheti-wine-and-food-tour-from-tbilisi'],
  'site|gremi-archangels-complex': ['3-day-kakheti-wine-and-food-tour-from-tbilisi'],
  'site|gveleti-waterfalls': ['8-day-georgia-private-tour-culture-nature-and-wine', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature'],
  'site|holy-trinity-cathedral-sameba': ['6-day-georgia-private-tour-highlights-from-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', '20-day-georgia-grand-tour-wine-hiking-and-culture', '8-day-georgia-food-wine-tour'],
  'site|juta': ['20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|jvari-monastery': ['5-day-private-tour-from-tbilisi-to-batumi', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '8-day-georgia-food-wine-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', '9-day-georgia-wine-and-adventure-tour', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'site|lagodekhi-national-park': ['8-day-georgia-culture-and-adventure-tour'],
  'site|martvili-canyon': ['6-day-georgia-private-tour-highlights-from-tbilisi', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|metekhi-church': ['9-day-georgia-wine-and-adventure-tour', '8-day-georgia-food-wine-tour'],
  'site|motsameta-monastery': ['5-day-private-tour-from-tbilisi-to-batumi', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '8-day-georgia-food-wine-tour'],
  'site|musicians-park-shekvetili': ['5-day-private-tour-from-tbilisi-to-batumi'],
  'site|narikala-fortress': ['5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '6-day-georgia-private-tour-highlights-from-tbilisi', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '8-day-georgia-food-wine-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', '9-day-georgia-wine-and-adventure-tour', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|okatse-kinchkha-waterfall': ['20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|prometheus-cave': ['5-day-private-tour-from-tbilisi-to-batumi', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|rabati-fortress': ['georgia-grand-tour-9-days-from-tbilisi-to-batumi', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'site|rustaveli-avenue': ['7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty'],
  'site|stalin-museum-gori': ['5-day-private-tour-from-tbilisi-to-batumi', '6-day-georgia-private-tour-highlights-from-tbilisi', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty'],
  'site|svan-towers': ['12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|svaneti-museum-history-ethnography': ['12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture'],
  'site|svetitskhoveli-cathedral': ['5-day-private-tour-from-tbilisi-to-batumi', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '8-day-georgia-food-wine-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', '9-day-georgia-wine-and-adventure-tour', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'site|truso-valley': ['9-day-georgia-wine-and-adventure-tour'],
  'site|tsinandali-estate': ['3-day-kakheti-wine-and-food-tour-from-tbilisi', '5-day-georgia-private-tour-tbilisi-wine-and-sulfur-baths', '8-day-georgia-private-tour-culture-nature-and-wine', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '20-day-georgia-grand-tour-wine-hiking-and-culture', '8-day-georgia-food-wine-tour'],
  'site|uplistsikhe': ['5-day-private-tour-from-tbilisi-to-batumi', '6-day-georgia-private-tour-highlights-from-tbilisi', '7-day-georgia-cultural-tour-kutaisi-to-tbilisi', '8-day-georgia-private-tour-culture-nature-and-wine', '8-day-georgia-culture-and-adventure-tour', '9-day-georgia-private-tour-kutaisi-to-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', 'georgia-in-10-days-where-every-corner-has-a-story-and-every-meal-is-a-celebration', 'georgias-wonders-11-day-grand-tour-from-kutaisi-to-kazbegi-and-batumi', '12-day-ultimate-georgia-adventure-tour-tbilisi-kazbegi-mestia-kutaisi-batumi', '13-day-georgia-grand-tour-from-kutaisi-culture-and-nature', 'ultimate-15-day-georgia-tour-from-tbilisi-to-svaneti--wine-culture-and-natural-beauty', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
  'site|vardzia': ['6-day-georgia-private-tour-highlights-from-tbilisi', 'georgia-grand-tour-9-days-from-tbilisi-to-batumi', '16-day-caucasus-tour', '13-day-azerbaijan-georgia-tour', '13-day-georgia-armenia-tour'],
}

// ---- Structured place relationships (automatic) -------------------------------------
// The map above is the curated base. Every tour also carries `places` — an ordered
// list of place ids that the tour cards and tour pages already use — and each id
// that has a published destination page adds that tour to the page's entity, plus
// the region it sits in. So a new tour, or a new place on an existing tour, shows
// up in its destination's "<Entity> Tours" tag and listing page with no list to
// maintain here. A place id resolves by exact slug (a published city or site);
// PLACE_ENTITY covers the ids whose destination page is named differently. Ids with
// no destination page (and ids that are not a tour stop at a page) simply add nothing.
const PLACE_ENTITY = {
  'gobustan': 'site|gobustan-petroglyphs', 'mud-volcanoes': 'site|gobustan-mud-volcanoes', 'ateshgah': 'site|ateshgah-fire-temple',
  'batonistsikhe-castle': 'site|batonistsikhe-fortress', 'haghpat': 'site|haghpat-monastery', 'sevanavank': 'site|sevanavank-monastery',
  'khor-virap': 'site|khor-virap-monastery', 'geghard': 'site|geghard-monastery', 'zvartnots': 'site|zvartnots-temple',
  'khareba-winery': 'site|kvareli-wine-cave-khareba', 'gremi-fortress': 'site|gremi-archangels-complex', 'musicians-park': 'site|musicians-park-shekvetili',
  'gveleti-waterfall': 'site|gveleti-waterfalls', 'holy-trinity-cathedral': 'site|holy-trinity-cathedral-sameba', 'europe-square': 'site|europe-square-batumi',
  'svaneti-museum': 'site|svaneti-museum-history-ethnography', 'juta-village': 'site|juta', 'okatse-canyon': 'site|okatse-kinchkha-waterfall',
  'dadiani-palace': 'site|dadiani-palace-museum', 'noravank': 'site|noravank-monastery', 'tatev': 'site|tatev-monastery',
}
{
  // Tags and listing pages are keyed by slug, so a slug shared by two published pages
  // (e.g. the Ateshgah in Tbilisi and in Baku) is ambiguous: skip it rather than tag the
  // wrong page.
  const live = (list) => {
    const n = {}
    for (const x of list) if (x.published !== false) n[x.slug] = (n[x.slug] || 0) + 1
    return new Set(Object.keys(n).filter((slug) => n[slug] === 1))
  }
  const liveCities = live(cities), liveSites = live(sites), liveRegions = live(regions)
  const cityBySlug = Object.fromEntries(cities.map((c) => [c.slug, c]))
  const siteBySlug = Object.fromEntries(sites.map((x) => [x.slug, x]))
  // The region a city/site sits in (a place nested under a site climbs to that site's region).
  const regionOf = (type, slug, hops = 0) => {
    if (type === 'city') return cityBySlug[slug]?.region || null
    const site = siteBySlug[slug]
    if (!site || hops > 4) return null
    if (site.parentType === 'region') return site.parent
    if (site.parentType === 'city') return cityBySlug[site.parent]?.region || null
    return regionOf('site', site.parent, hops + 1)
  }
  const resolveEntity = (id) => {
    const key = PLACE_ENTITY[id] || (liveCities.has(id) ? `city|${id}` : liveSites.has(id) ? `site|${id}` : null)
    if (!key) return null
    const [type, slug] = key.split('|')
    return (type === 'city' ? liveCities : liveSites).has(slug) ? { type, slug } : null
  }
  const add = (key, tourSlug) => {
    const list = (ENTITY_TOURS[key] ||= [])
    if (!list.includes(tourSlug)) list.push(tourSlug)
  }
  for (const tour of tours) {
    for (const id of tour.places || []) {
      const entity = resolveEntity(id)
      if (!entity) continue
      add(`${entity.type}|${entity.slug}`, tour.slug)
      const region = regionOf(entity.type, entity.slug)
      if (region && liveRegions.has(region)) add(`region|${region}`, tour.slug)
    }
  }
  // Keep every list in tours.js order (the curated order the base map already follows).
  const order = new Map(tours.map((t, i) => [t.slug, i]))
  for (const key of Object.keys(ENTITY_TOURS)) ENTITY_TOURS[key].sort((a, b) => order.get(a) - order.get(b))
}

// English proper name per entity (keyed by `${type}:${slug}`). The localized tag
// and H1 wrap this in a per-locale template, mirroring the existing
// `city.thingsToDoCta` convention (proper names are shown as-is on every locale).
const ENTITY_NAME = {}
for (const r of regions) ENTITY_NAME[`region:${r.slug}`] = r.name
for (const c of cities) ENTITY_NAME[`city:${c.slug}`] = c.name
for (const s of sites) ENTITY_NAME[`site:${s.slug}`] = s.name

// Language-neutral listing path for an entity slug (matches the site's slug
// strategy — destination/tour slugs are not localized). LocaleLink adds /:lang.
export function entityToursPath(slug) {
  return `/tours/${slug}-tours`
}

// Active tour objects for an entity, in curated order. Empty array when none —
// callers then render no tag and no page is generated.
export function toursForEntity(type, slug) {
  const list = ENTITY_TOURS[`${type}|${slug}`]
  if (!list) return []
  return list.map((s) => tours.find((t) => t.slug === s)).filter(Boolean)
}

// The country an entity sits in (a region/city by its own record; a site by its parent,
// climbing through site-in-site nesting). Drives the intro/meta wording: a Georgian
// entity says Georgia, anything else says the Caucasus. Sites nested under a
// parent that has no record fall back to their own country, then Georgia.
const countryOfEntity = (type, slug, hops = 0) => {
  if (type === 'region') return countryOf(regions.find((r) => r.slug === slug))
  if (type === 'city') return countryOf(cities.find((c) => c.slug === slug))
  const site = sites.find((x) => x.slug === slug)
  if (!site || hops > 4) return countryOf(null)
  if (site.parentType === 'city') return countryOf(cities.find((c) => c.slug === site.parent))
  if (site.parentType === 'region') return countryOf(regions.find((r) => r.slug === site.parent))
  if (site.parentType === 'site') return countryOfEntity('site', site.parent, hops + 1)
  return countryOf(site)
}

// Registry of the generated listing pages — consumed by the route lookup,
// prerender.js and generate-sitemap.js.
export const entityTourPages = Object.entries(ENTITY_TOURS).map(([key, tourSlugs]) => {
  const [type, slug] = key.split('|')
  return {
    type,
    slug,
    name: ENTITY_NAME[`${type}:${slug}`] || slug,
    country: countryOfEntity(type, slug),
    listingSlug: `${slug}-tours`,
    path: `tours/${slug}-tours`,
    tourSlugs,
  }
})

const PAGE_BY_LISTING = {}
for (const p of entityTourPages) PAGE_BY_LISTING[p.listingSlug] = p

// Reverse lookup for the route: `ananuri-fortress-tours` -> page entry (or null).
export function getEntityTourPage(listingSlug) {
  return PAGE_BY_LISTING[listingSlug] || null
}
