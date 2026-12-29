// Prófar smellanlegu orðin: node scripts/ordaprof.mjs [mappa í src ...] [--allt]
// Finnur villur í orðaskránum og sýnir hvaða orð merkjast í textum möppunnar. Lesa listann: orð sem er líka sögn eða annað nafnorð á ekki að vera þar.
import { createServer } from 'vite'
import { parseAst } from 'rolldown/parseAst'
import fs from 'node:fs'
import path from 'node:path'
const v = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
const { TEXTAORD, TVITEKID, finnaOrd } = await v.ssrLoadModule('/src/data/ordmyndir.ts')
const { klyfa, REFS } = await v.ssrLoadModule('/src/data/refs.ts')
const { OSTADFEST } = await v.ssrLoadModule('/src/data/ostadfest.ts')
let villur = 0
const villa = (x) => { villur++; console.log('VILLA', x) }
for (const x of TVITEKID) villa(`orðmynd í tveimur færslum: ${x}`)
const nofn = new Set()
for (const o of TEXTAORD) {
  if (nofn.has(o.n)) villa(`tvær færslur heita ${o.n}`)
  nofn.add(o.n)
  if (!o.b && !o.r) villa(`${o.n}: heimild vantar`)
  try { if (o.b) klyfa(o.b) } catch (e) { villa(`${o.n}: ${e.message}`) }
  for (const r of o.r ?? []) if (!REFS.some((x) => x.id === r)) villa(`${o.n}: heimildin ${r} er ekki til`)
  if (o.x.length > 190) villa(`${o.n}: skýringin er ${o.x.length} stafir, hámark 190`)
}
for (const n of OSTADFEST) if (!nofn.has(n)) villa(`${n}: er í ostadfest.ts en á enga skýringu`)
console.log(`${TEXTAORD.length} orð, ${villur} villur`)
const allt = process.argv.includes('--allt')
for (const m of process.argv.slice(2).filter((x) => !x.startsWith('--'))) {
  const fjoldi = new Map(), textar = new Set()
  for (const f of fs.readdirSync(`src/${m}`, { recursive: true })) {
    if (!/\.tsx?$/.test(f) || /spurn/i.test(f)) continue
    const g = (n) => {
      if (!n || typeof n !== 'object') return
      if (Array.isArray(n)) return n.forEach(g)
      const t = n.type === 'Literal' && typeof n.value === 'string' ? n.value : n.type === 'TemplateElement' ? n.value.cooked : n.type === 'JSXText' ? n.value.trim() : ''
      if (t?.length > 35 && /\p{Ll}{3} \p{Ll}/u.test(t) && !/gl_|vec[234]|rgba|uniform|#include/.test(t)) textar.add(t)
      for (const k in n) if (k !== 'type') g(n[k])
    }
    g(parseAst(fs.readFileSync(path.join('src', m, f), 'utf8'), { lang: f.endsWith('x') ? 'tsx' : 'ts' }))
  }
  for (const t of textar) { const b = finnaOrd(t); if (allt) console.log('-', b.map((x) => typeof x === 'string' ? x : `[${x.ord}]`).join('')); for (const x of b) if (typeof x !== 'string') { const s = fjoldi.get(x.o.n) ?? new Map(); s.set(x.ord.toLowerCase(), (s.get(x.ord.toLowerCase()) ?? 0) + 1); fjoldi.set(x.o.n, s) } }
  console.log(`\n${m}: ${textar.size} textar, ${fjoldi.size} orð`)
  if (!allt) console.log([...fjoldi].map(([n, s]) => `${n} (${[...s].map(([o, k]) => o + (k > 1 ? ` ×${k}` : '')).join(', ')})`).join('\n'))
}
await v.close()
process.exit(villur ? 1 : 0)
