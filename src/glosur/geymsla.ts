/** Geymsla fyrir glósur. Hver stafur fer strax í localStorage og svo líka í IndexedDB. Engin aðgerð hér eyðir texta án þess að eldri útgáfa geymist. */
export interface Glosa { x: string; t: number }
export interface Eldri extends Glosa { s: string }
export interface Gogn { sidur: Record<string, Glosa>; eldri: Eldri[] }
export type Stada = { hvenaer: number; villa: boolean; skra: string; skrastada: 'engin' | 'virk' | 'leyfi' | 'villa' }

const LYKILL = 'bst2.glosur', HAMARK = 40
const tomt = (): Gogn => ({ sidur: {}, eldri: [] })
export const lesaGogn = (s: unknown): Gogn => {
  const g = tomt(), o = s as Partial<Gogn> | null
  if (!o || typeof o !== 'object') return g
  for (const [k, v] of Object.entries(o.sidur ?? {})) if (v && typeof v.x === 'string') g.sidur[k] = { x: v.x, t: Number(v.t) || 0 }
  for (const e of Array.isArray(o.eldri) ? o.eldri : []) if (e && typeof e.x === 'string' && typeof e.s === 'string') g.eldri.push({ s: e.s, x: e.x, t: Number(e.t) || 0 })
  return g
}
const lesaLS = (): Gogn => { try { return lesaGogn(JSON.parse(localStorage.getItem(LYKILL) ?? 'null')) } catch { return tomt() } }

/** Bætir við eldri útgáfu nema sami texti sé þar nú þegar. */
function geymaEldri(e: Eldri[], ny: Eldri): Eldri[] {
  if (!ny.x.trim() || e.some((a) => a.s === ny.s && a.x === ny.x)) return e
  const ut = [...e, ny].sort((a, b) => a.t - b.t), min = ut.filter((a) => a.s === ny.s)
  return min.length > HAMARK ? ut.filter((a) => a !== min[0]) : ut
}
/** Sameinar tvö söfn. Nýrri texti vinnur og hinn fer í eldri útgáfur. */
export function sameina(a: Gogn, b: Gogn): Gogn {
  const g: Gogn = { sidur: { ...a.sidur }, eldri: a.eldri }
  for (const e of b.eldri) g.eldri = geymaEldri(g.eldri, e)
  for (const [s, n] of Object.entries(b.sidur)) {
    const m = g.sidur[s]
    if (!m) { g.sidur[s] = n; continue }
    if (m.x === n.x) { if (n.t > m.t) g.sidur[s] = n; continue }
    const [nyrri, eldri] = n.t > m.t ? [n, m] : [m, n]
    g.sidur[s] = nyrri; g.eldri = geymaEldri(g.eldri, { s, ...eldri })
  }
  return g
}

let gogn = lesaLS(), stada: Stada = { hvenaer: 0, villa: false, skra: '', skrastada: 'engin' }
const hlustar = new Set<() => void>(), lata = () => hlustar.forEach((f) => f())
export const hlusta = (f: () => void) => { hlustar.add(f); return () => { hlustar.delete(f) } }
export const naGogn = () => gogn
export const naStodu = () => stada
const breyta = (s: Partial<Stada>) => { stada = { ...stada, ...s }; lata() }

/* ---------- IndexedDB ---------- */
let opin: Promise<IDBDatabase> | null = null
const grunnur = () => opin ??= new Promise<IDBDatabase>((ja, nei) => {
  const r = indexedDB.open('bst2-glosur', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('g')
  r.onsuccess = () => ja(r.result); r.onerror = () => nei(r.error); r.onblocked = () => nei(new Error('læst'))
})
const idbLesa = async (k: string): Promise<unknown> => { const d = await grunnur(); return new Promise((ja, nei) => { const r = d.transaction('g').objectStore('g').get(k); r.onsuccess = () => ja(r.result); r.onerror = () => nei(r.error) }) }
const idbSkrifa = async (k: string, v: unknown) => { const d = await grunnur(); return new Promise<void>((ja, nei) => { const t = d.transaction('g', 'readwrite'); t.objectStore('g').put(v, k); t.oncomplete = () => ja(); t.onerror = () => nei(t.error); t.onabort = () => nei(t.error) }) }

let bidur = 0, idbTilbuid = false
function skrifaIDB() { clearTimeout(bidur); bidur = 0; return idbSkrifa('gogn', gogn).then(() => true, () => false) }
function vista() {
  let ls = false
  try { localStorage.setItem(LYKILL, JSON.stringify(gogn)); ls = true } catch {
    // Ef plássið er búið fer nýjasti textinn samt inn. Eldri útgáfur eru þá aðeins í IndexedDB.
    try { localStorage.setItem(LYKILL, JSON.stringify({ sidur: gogn.sidur, eldri: [] })); ls = true } catch { /* geymsla lokuð */ }
  }
  breyta(ls ? { hvenaer: Date.now(), villa: false } : {})
  clearTimeout(bidur)
  if (idbTilbuid) bidur = window.setTimeout(() => { void skrifaIDB().then((ok) => { if (ok && !ls) breyta({ hvenaer: Date.now(), villa: false }); if (!ok && !ls) breyta({ villa: true }) }) }, 250)
  else if (!ls) breyta({ villa: true })
  skraBidur()
}

/* ---------- Skrif ---------- */
const skrif = new Set<() => void>()
/** Kallað þegar notandinn skrifar, ekki þegar texti kemur annars staðar frá. */
export const hlustaSkrif = (f: () => void) => { skrif.add(f) }
/** Tekur við glósum úr annarri vél. Hafi báðar vélar skrifað síðan síðast (samt) haldast báðir textarnir í glósunni. */
export function taka(n: Gogn, samt: Record<string, number>) {
  const fyrir = sameina(lesaLS(), gogn), m = sameina(fyrir, n)
  for (const [s, b] of Object.entries(n.sidur)) {
    const a = fyrir.sidur[s]
    if (!a || a.t === samt[s] || b.t === samt[s] || !b.x.trim() || a.x.includes(b.x.trim()) || b.x.includes(a.x.trim())) continue
    const [e, y] = a.t < b.t ? [a, b] : [b, a]; m.sidur[s] = { x: `${e.x.trimEnd()}\n\n${y.x}`, t: Date.now() }
  }
  if (JSON.stringify(m) === JSON.stringify(gogn)) return; gogn = m; vista() }
/** Lengsti texti síðan síðasta eldri útgáfa var tekin. Þannig geymist textinn þótt honum sé eytt staf fyrir staf. */
const lengst: Record<string, Glosa> = {}
let bedid = false
export function skrifa(s: string, x: string) {
  if (!bedid) { bedid = true; void navigator.storage?.persist?.().catch(() => false) }
  // Annar gluggi gæti hafa skrifað á meðan.
  gogn = sameina(lesaLS(), gogn)
  const nu = gogn.sidur[s] ?? { x: '', t: 0 }, t = Date.now()
  let topp = lengst[s] ?? nu
  if (nu.x.length > topp.x.length) topp = nu
  const horfid = topp.x.length - x.length
  if (horfid >= 40 || (topp.x.trim().length >= 5 && !x.trim())) { gogn = { ...gogn, eldri: geymaEldri(gogn.eldri, { s, ...topp }) }; topp = { x, t } }
  else if (nu.t && t - nu.t > 10 * 60_000) gogn = { ...gogn, eldri: geymaEldri(gogn.eldri, { s, ...nu }) }
  lengst[s] = topp.x.length >= x.length ? topp : { x, t }
  gogn = { ...gogn, sidur: { ...gogn.sidur, [s]: { x, t } } }
  vista(); skrif.forEach((f) => f())
}
/** Setur eldri útgáfu aftur inn. Textinn sem var fyrir geymist líka. */
export function endurheimta(e: Eldri) {
  const nu = gogn.sidur[e.s]
  if (nu) gogn = { ...gogn, eldri: geymaEldri(gogn.eldri, { s: e.s, ...nu }) }
  delete lengst[e.s]
  gogn = { ...gogn, sidur: { ...gogn.sidur, [e.s]: { x: e.x, t: Date.now() } } }
  vista(); skrif.forEach((f) => f())
}

/* ---------- Skrá á tölvunni, Chrome og Edge ---------- */
interface Skra { name: string; createWritable(): Promise<{ write(b: Blob): Promise<void>; close(): Promise<void> }>; queryPermission(o: { mode: string }): Promise<string>; requestPermission(o: { mode: string }): Promise<string> }
type Velja = (o: object) => Promise<Skra>
const velja = () => (window as unknown as { showSaveFilePicker?: Velja }).showSaveFilePicker
export const getaTengt = () => typeof velja() === 'function'
let skra: Skra | null = null, skraTimi = 0, buaTil: (() => Blob) | null = null
export const setjaSkjalagerd = (f: () => Blob) => { buaTil = f }
async function skrifaSkra() {
  clearTimeout(skraTimi); skraTimi = 0
  if (!skra || !buaTil) return
  try {
    if (await skra.queryPermission({ mode: 'readwrite' }) !== 'granted') { breyta({ skrastada: 'leyfi' }); return }
    const w = await skra.createWritable(); await w.write(buaTil()); await w.close(); breyta({ skrastada: 'virk' })
  } catch { breyta({ skrastada: 'villa' }) }
}
function skraBidur() { if (!skra || stada.skrastada === 'leyfi') return; clearTimeout(skraTimi); skraTimi = window.setTimeout(() => { void skrifaSkra() }, 1500) }
export async function tengjaSkra() {
  const f = velja(); if (!f) return
  try {
    skra = await f({ suggestedName: 'Glósur.docx', types: [{ description: 'Word-skjal', accept: { 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] } }] })
    breyta({ skra: skra.name, skrastada: 'virk' }); await idbSkrifa('skra', skra).catch(() => {}); await skrifaSkra()
  } catch { /* hætt við */ }
}
export async function leyfaSkra() {
  if (!skra) return
  try { if (await skra.requestPermission({ mode: 'readwrite' }) === 'granted') await skrifaSkra() } catch { breyta({ skrastada: 'villa' }) }
}
export async function aftengjaSkra() { skra = null; clearTimeout(skraTimi); breyta({ skra: '', skrastada: 'engin' }); await idbSkrifa('skra', null).catch(() => {}) }

/* ---------- Ræsing ---------- */
void (async () => {
  try {
    const g = lesaGogn(await idbLesa('gogn')); idbTilbuid = true
    const fyrir = JSON.stringify(gogn); gogn = sameina(sameina(lesaLS(), gogn), g)
    if (JSON.stringify(gogn) !== fyrir) { try { localStorage.setItem(LYKILL, JSON.stringify(gogn)) } catch { /* geymsla lokuð */ } }
    lata(); if (Object.keys(gogn.sidur).length) void skrifaIDB()
    const h = await idbLesa('skra') as Skra | null
    if (h) { skra = h; breyta({ skra: h.name, skrastada: await h.queryPermission({ mode: 'readwrite' }) === 'granted' ? 'virk' : 'leyfi' }) }
  } catch { idbTilbuid = false }
})()
addEventListener('storage', (e) => { if (e.key === LYKILL) { gogn = sameina(gogn, lesaLS()); lata() } })
const strax = () => { if (bidur) void skrifaIDB(); if (skraTimi) void skrifaSkra() }
addEventListener('pagehide', strax)
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') strax() })
