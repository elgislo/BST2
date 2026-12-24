// Sér um að síðan virki sem app og án nets. scripts/sw.mjs setur listann SKRAR inn við smíði: slóð og stutt gildi úr innihaldi.
// Hver skrá er geymd undir slóð og gildi. Þegar ný útgáfa kemur sækjast aðeins þær skrár sem breyttust.
const SKRAR = {}
const STAERD = 0
const GEYMSLA = 'likaminn', ROT = new URL('./', self.location).href
const lykill = (s) => ROT + encodeURI(s) + '?g=' + SKRAR[s]
const slod = (u) => { const x = new URL(u); return x.origin + x.pathname === ROT ? 'index.html' : x.href.startsWith(ROT) ? decodeURI((x.origin + x.pathname).slice(ROT.length)) : null }
async function saekja(s) {
  const g = await caches.open(GEYMSLA), k = lykill(s), til = await g.match(k)
  if (til) return til
  const r = await fetch(ROT + encodeURI(s), { cache: 'no-cache' })
  if (r.ok) await g.put(k, r.clone())
  return r
}
self.addEventListener('install', (e) => e.waitUntil(saekja('index.html')))
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const g = await caches.open(GEYMSLA), i = new Set(Object.keys(SKRAR).map(lykill))
  for (const r of await g.keys()) if (!i.has(r.url)) await g.delete(r)
  await self.clients.claim()
})()))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return
  const s = slod(e.request.url)
  // Síðan sjálf er alltaf sótt fyrst af netinu svo ný útgáfa sjáist strax.
  if (e.request.mode === 'navigate') { if (s === 'index.html') e.respondWith(fetch(e.request).catch(() => saekja('index.html'))); return }
  if (s && SKRAR[s] && s !== 'index.html') e.respondWith(saekja(s))
})
// „Sækja allt“: sækir það sem vantar og lætur vita hvernig gengur.
self.addEventListener('message', (e) => {
  if (e.data !== 'allt' && e.data !== 'stada') return
  e.waitUntil((async () => {
    const g = await caches.open(GEYMSLA), allar = Object.keys(SKRAR), til = new Set((await g.keys()).map((r) => r.url)), vantar = allar.filter((s) => !til.has(lykill(s)))
    let n = allar.length - vantar.length; const segja = (villa) => e.source.postMessage({ n, af: allar.length, mb: STAERD, villa })
    segja(); if (e.data === 'stada') return
    const ein = async () => { for (let s; (s = vantar.pop()); ) { if (!(await saekja(s)).ok) throw new Error(s); n++; segja() } }
    try { await Promise.all([ein(), ein(), ein(), ein()]) } catch { segja(true) }
  })())
})
