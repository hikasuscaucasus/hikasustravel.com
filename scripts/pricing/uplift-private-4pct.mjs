// One-off: raise every PRIVATE tour sales price by 4% (December 2026).
//
//   new = ownerRound( roundHalfUp( old x 1.04 ) )
//
// ownerRound is the owner's standing rule from eur-to-usd.js (x95 band for a
// remainder of 96..99 or 00..11, otherwise round UP to the next multiple of 5),
// e.g. 1196..1211 -> 1195, 1212 -> 1215, 1286 -> 1290.
//
// Everything is on integers (old x 104, half-up /100). Group tours are not
// touched. Updates, per private tour, in src/data/tours.js and in each
// src/i18n/locales/<l>/tours.json (text splice, no re-serialisation):
//   - pricing[] cells (Premium/Mid-Range/Classic, 1-4 travelers, single supplement)
//   - prose "N USD" figures and hand-authored lowPrice/highPrice, mapped through
//     the same old->new table of that tour (anything unmapped is reported).
// Also rewrites scripts/pricing/owner-usd-prices.json for tours listed there.
//
// Usage: node scripts/pricing/uplift-private-4pct.mjs [--apply]

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { uplift4 } from './eur-to-usd.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..', '..')
const APPLY = process.argv.includes('--apply')
const LOCALES = ['de', 'fr', 'es', 'nl', 'cs', 'pl']


const { tours } = await import(pathToFileURL(path.join(ROOT, 'src/data/tours.js')).href)
const priv = tours.filter(t => t.type === 'private')
const KEYS = ['luxury', 'midRange', 'economy']

// per-tour old->new maps
const maps = {}
const cellChanges = []
for (const t of priv) {
  const m = new Map()
  for (const row of t.pricing) for (const k of KEYS) {
    const old = Number(row[k])
    if (!Number.isInteger(old) || old <= 0) throw new Error(`${t.slug}: bad cell ${row[k]}`)
    const nu = uplift4(old)
    if (m.has(old) && m.get(old) !== nu) throw new Error('non-function map')
    m.set(old, nu)
    cellChanges.push({ slug: t.slug, row: row.travelers, tier: k, old, nu })
  }
  maps[t.slug] = m
  // order preserving check: Premium >= Mid >= Classic per row; per tier non-increasing with travelers
  for (const row of t.pricing) {
    // order of tiers must be preserved exactly as it was (the source data itself
    // has one pre-existing oddity: 20-day tour, 3 travelers, Classic > Mid-Range)
    const o = KEYS.map(k => Number(row[k])), n = KEYS.map(k => uplift4(Number(row[k])))
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (o[i] >= o[j] && n[i] < n[j]) throw new Error(`${t.slug} order broke in ${row.travelers}`)
  }
}

const report = { cells: cellChanges.length, prose: 0, unmapped: [] }

function replaceInRegion(text, slug, regionStart, regionEnd, isJson) {
  const m = maps[slug]
  let region = text.slice(regionStart, regionEnd)
  // 1) pricing table cells (EN tours.js only)
  if (!isJson) {
    const pi = region.indexOf('"pricing": [')
    if (pi < 0) throw new Error('no pricing in ' + slug)
    let depth = 0, pe = -1
    for (let i = region.indexOf('[', pi); i < region.length; i++) {
      if (region[i] === '[') depth++
      else if (region[i] === ']') { depth--; if (depth === 0) { pe = i + 1; break } }
    }
    const block = region.slice(pi, pe)
    const nb = block.replace(/("(?:luxury|midRange|economy)": ")(\d+)(")/g, (all, a, n, c) => {
      const nu = m.get(Number(n))
      if (nu === undefined) throw new Error(`${slug}: cell ${n} not in map`)
      return a + nu + c
    })
    region = region.slice(0, pi) + nb + region.slice(pe)
  }
  // 2) prose "N USD" and lowPrice/highPrice (outside the pricing block: pricing cells have no USD suffix)
  region = region.replace(/(\d{1,3}(?:[,. \u00a0\u202f]\d{3})+|\d+)(\s?)USD/g, (all, num, sp) => {
    const n = Number(num.replace(/[,. \u00a0\u202f]/g, ''))
    const nu = m.get(n)
    if (nu === undefined) { report.unmapped.push(`${CUR}${slug}: "${all}"`); return all }
    report.prose++
    const out = num.includes(',') ? nu.toLocaleString('en-US') : num.match(/[. \u00a0\u202f]/) ? nu.toLocaleString('en-US').replace(/,/g, num.match(/[. \u00a0\u202f]/)[0]) : String(nu)
    return out + sp + 'USD'
  })
  region = region.replace(/("(?:lowPrice|highPrice)": ")(\d+)(")/g, (all, a, n, c) => {
    const nu = m.get(Number(n))
    if (nu === undefined) { report.unmapped.push(`${slug}: ${a}${n}`); return all }
    report.prose++
    return a + nu + c
  })
  return region
}

function regions(text, slugs, isJson) {
  // returns [{slug,start,end}]
  const out = []
  for (const slug of slugs) {
    const needle = isJson ? `"${slug}": {` : `"slug": "${slug}"`
    const idx = text.indexOf(needle)
    if (idx < 0) { if (!isJson) throw new Error('slug not found ' + slug); continue }
    if (text.indexOf(needle, idx + 1) >= 0) throw new Error('duplicate ' + slug)
    out.push({ slug, start: idx })
  }
  out.sort((a, b) => a.start - b.start)
  return out
}

let CUR = ''
function processFile(file, isJson) {
  CUR = path.basename(path.dirname(file)) + '/' + path.basename(file) + ' ' 
  const raw = fs.readFileSync(file, 'utf8')
  const regs = regions(raw, priv.map(t => t.slug), isJson)
  // region end = start of the next region OR next record boundary; use next
  // ANY-slug boundary so group tours / other entries are never touched.
  const bounds = []
  if (isJson) {
    for (const t of tours) { let i = -1; while ((i = raw.indexOf('"' + t.slug + '": {', i + 1)) >= 0) bounds.push(i) }
    bounds.sort((a, b) => a - b)
  } else {
    const boundaryRe = /\n  \{\r?\n    "slug": /g
    let bm
    while ((bm = boundaryRe.exec(raw))) bounds.push(bm.index)
  }
  let out = '', cursor = 0
  for (const r of regs) {
    const end = bounds.find(b => b > r.start) ?? raw.length
    out += raw.slice(cursor, r.start) + replaceInRegion(raw, r.slug, r.start, end, isJson)
    cursor = end
  }
  out += raw.slice(cursor)
  return { raw, out, n: regs.length }
}

const touched = []
const enRes = processFile(path.join(ROOT, 'src/data/tours.js'), false)
if (enRes.n !== priv.length) throw new Error('EN region count ' + enRes.n)
touched.push(['src/data/tours.js', enRes])
for (const l of LOCALES) touched.push([`src/i18n/locales/${l}/tours.json`, processFile(path.join(ROOT, `src/i18n/locales/${l}/tours.json`), true)])

// owner-usd-prices.json (final owner tables) — private tours only
const opPath = path.join(ROOT, 'scripts/pricing/owner-usd-prices.json')
const opRaw = fs.readFileSync(opPath, 'utf8')
const op = JSON.parse(opRaw)
let opOut = opRaw
for (const slug of Object.keys(op.tours)) {
  const t = priv.find(x => x.slug === slug)
  if (!t) continue
  const si = opOut.indexOf(`"${slug}": {`)
  const ei = (() => { const n = opOut.indexOf('\n    "', si + 5); return n < 0 ? opOut.length : n })()
  let reg = opOut.slice(si, ei)
  reg = reg.replace(/("(?:luxury|midRange|economy)": ")(\d+)(")/g, (a, p, n, c) => {
    const nu = maps[slug].get(Number(n)); if (nu === undefined) throw new Error('owner cell ' + slug + n); return p + nu + c
  })
  opOut = opOut.slice(0, si) + reg + opOut.slice(ei)
}
touched.push(['scripts/pricing/owner-usd-prices.json', { raw: opRaw, out: opOut, n: Object.keys(op.tours).length }])

console.log(`private tours: ${priv.length}, table cells: ${report.cells}, prose/schema figures updated: ${report.prose}`)
console.log('unmapped prose figures:', report.unmapped.length ? report.unmapped : 'none')
const edge = cellChanges.filter(c => c.nu - c.old > Math.round(c.old * 0.045) || c.nu - c.old < Math.round(c.old * 0.03))
console.log('cells outside 3%..4.5% growth (band rule):', edge.length)
for (const e of edge.slice(0, 12)) console.log('  ', e.slug, e.row, e.tier, e.old, '->', e.nu)
console.log('sample:', cellChanges.slice(0, 6).map(c => `${c.old}->${c.nu}`).join(', '))
for (const [f, r] of touched) console.log(f, r.raw === r.out ? 'UNCHANGED' : 'changed')
if (APPLY) {
  for (const [f, r] of touched) if (r.raw !== r.out) fs.writeFileSync(path.join(ROOT, f), r.out, 'utf8')
  console.log('applied')
}
