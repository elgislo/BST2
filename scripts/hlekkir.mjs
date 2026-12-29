// Prófar tilvísanir sem TypeScript sér ekki: node scripts/hlekkir.mjs. Keyrt í hverri smíði.
//  1. Sjúkdómar og raskanir vísa í skref lyfja eftir heiti. Lyfið, skrefið og hlekkurinn í keðjunni þurfa að vera til.
//  2. <H b="Gu 12" r={['id']}/> í köflunum: heimildin og skammstöfun bókarinnar þurfa að vera til. Annars fellur síðan þegar hún er opnuð.
import { createServer } from 'vite'
import { parseAst } from 'rolldown/parseAst'
import fs from 'node:fs'

/** Lyfjahlekkir sem vísa í ekkert. */
export const lyfjahlekkir = (efni, LYF) => efni.flatMap((s) => (s.lyf ?? []).flatMap(({ id, skref, hlekkur }) => {
  const l = LYF.find((x) => x.id === id)
  if (!l) return [`${s.id}: lyfið „${id}“ er ekki til`]
  const til = [...l.skref, ...(l.afbrigdi ?? []).flatMap((a) => a.skref)].map((x) => x.t)
  return [...(til.includes(skref) ? [] : [`${s.id}: skrefið „${skref}“ er ekki í ${id}. Til eru: ${til.join(', ')}`]), ...(hlekkur >= 0 && hlekkur < s.kedja.length ? [] : [`${s.id}: hlekkur ${hlekkur} er ekki í keðjunni (0 til ${s.kedja.length - 1})`])]
}))
/** Fastar tilvísanir í <H/>. Gildi sem eru reiknuð í keyrslu eru ekki skoðuð. */
export const tilvisanir = (texti, skra, ids, klyfa) => {
  const u = [], lina = (p) => texti.slice(0, p).split('\n').length
  const strengir = (n) => n?.type === 'Literal' ? [n] : n?.type === 'JSXExpressionContainer' ? strengir(n.expression) : n?.type === 'ArrayExpression' ? n.elements.flatMap(strengir) : n?.type === 'ConditionalExpression' ? [...strengir(n.consequent), ...strengir(n.alternate)] : []
  const g = (n) => {
    if (!n || typeof n !== 'object') return
    if (Array.isArray(n)) return n.forEach(g)
    if (n.type === 'JSXOpeningElement' && n.name?.name === 'H') for (const a of n.attributes) for (const s of strengir(a.value)) {
      if (typeof s.value !== 'string') continue
      if (a.name?.name === 'r' && !ids.has(s.value)) u.push(`${skra}:${lina(s.start)}: heimildin „${s.value}“ er ekki til`)
      if (a.name?.name === 'b' && s.value) try { klyfa(s.value) } catch { u.push(`${skra}:${lina(s.start)}: óþekkt bók í „${s.value}“`) }
    }
    for (const k in n) if (k !== 'type') g(n[k])
  }
  g(parseAst(texti, { lang: 'tsx' }))
  return u
}
if (process.argv[1]?.replaceAll('\\', '/').endsWith('scripts/hlekkir.mjs')) {
  const v = await createServer({ server: { middlewareMode: true, ws: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
  const [{ REFS, klyfa }, { LYFIN }, { SJUKDOMAR }, { RASKANIR }] = await Promise.all(['/src/data/refs.ts', '/src/lyfin/skra.ts', '/src/sjukdomar/skra.ts', '/src/raskanir/skra.ts'].map((x) => v.ssrLoadModule(x)))
  await v.close()
  const ids = new Set(REFS.map((r) => r.id)), skrar = fs.readdirSync('src', { recursive: true }).map((f) => 'src/' + f.replaceAll('\\', '/')).filter((f) => f.endsWith('.tsx'))
  const villur = [...lyfjahlekkir([...SJUKDOMAR, ...RASKANIR], LYFIN), ...skrar.flatMap((f) => tilvisanir(fs.readFileSync(f, 'utf8'), f, ids, klyfa))]
  villur.forEach((x) => console.error('VILLA', x)); console.log(`Tilvísanir: ${SJUKDOMAR.length + RASKANIR.length} færslur og ${skrar.length} skrár, ${villur.length} villur`)
  process.exit(villur.length ? 1 : 0)
}
