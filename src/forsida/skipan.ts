import { KAFLAR, SLOD_LIFFAERIS, SLOD_SVAEDIS, STODKAFLAR, type Kaflaheiti } from '../heim/kaflar'

/** Flokkarnir fjórir efst á forsíðunni. Nöfn og lýsingar kafla koma úr heim/kaflar.ts, hér er aðeins sagt hvar þeir eiga heima.
 *
 * AÐ BÆTA VIÐ
 * - Nýr kafli: skrá hann í kaflar.ts og setja slóðina í réttan hóp hér. Ef það gleymist lendir hann hjá systkinum sínum úr sama hópi í kaflar.ts.
 * - Stoðkerfið raðast sjálft eftir STODKAFLAR.
 * - Nýtt líffæri í Kroppur.tsx: ein lína í SLOD_LIFFAERIS í kaflar.ts.
 * - Líffæri úr öðru líkani, eins og lungun: ein lína í AUKA hér fyrir neðan. */
export type FlokkurId = 'frumur' | 'taugakerfi' | 'liffaeri' | 'stodkerfi'
interface Lysing { id: FlokkurId; nafn: string; heiti: string; x: string; hopar: [string, string[]][] }
const LYSING: Lysing[] = [
  { id: 'frumur', nafn: 'Fruman', heiti: 'Fruman og vefirnir', x: 'Smæsti hluti líkamans: frumur, himnur, skipting og vefir', hopar: [
    ['Inni í frumunni', ['fruman', 'himna']],
    ['Skipting og vefir', ['frumuskipting', 'vefir']],
  ] },
  { id: 'taugakerfi', nafn: 'Heilinn', heiti: 'Heilinn og taugakerfið', x: 'Stjórnstöðin: heili, mæna, taugar og skynfæri', hopar: [
    ['Heili og taugar', ['heilinn', 'heili', 'taugar', 'maena']],
    ['Skynfæri', ['auga', 'eyra']],
  ] },
  { id: 'liffaeri', nafn: 'Líffæri', heiti: 'Líffærin', x: 'Hjarta, lungu, melting, nýru, kirtlar og varnir', hopar: [
    ['Grunnur og húð', ['grunnur', 'liffaerin', 'hudin']],
    ['Hjarta, blóð og öndun', ['hjarta', 'blodras', 'blodid', 'ondun', 'munnur']],
    ['Kirtlar og jafnvægi', ['innkirtlar', 'utkirtlar', 'jafnvaegi']],
    ['Melting, nýru og æxlun', ['melting', 'magi', 'tharmar', 'bris', 'lifur', 'nyrun', 'aexlun']],
    ['Varnir', ['sogaedar', 'varnir', 'ofnaemi']],
  ] },
  { id: 'stodkerfi', nafn: 'Stoðkerfi', heiti: 'Stoðkerfið', x: 'Bein, liðir, vöðvar og sinar', hopar: [] },
]
/** Bánkinn neðst: það sem á við um allan líkamann. Stutt nöfn svo hann komist fyrir í síma. */
const BANKI: [string, string][][] = [
  [['sjukdomar', 'Sjúkdómar'], ['raskanir', 'Raskanir'], ['heilkenni', 'Heilkenni']],
  [['lyf', 'Lyf'], ['vimuefni', 'Vímuefni'], ['kirtlar', 'Hormón'], ['ensim', 'Ensím']],
]
/** Er í efstu röðinni hjá leitinni. */
export const PROF = 'upprifjun'

/** Líffæri sem eru ekki í Kroppur.tsx. Líkanið þarf að vera í hnitum líkamans. */
export interface Auka { n: string; heiti: string; skra: string; net: string[]; slod: string; litur: string; andar?: boolean }
export const AUKA: Auka[] = [
  { n: 'lungu', heiti: 'Lungun', skra: 'ondun', net: ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'], slod: 'ondun', litur: '#e88f93', andar: true },
]

export interface Hopur { nafn: string; k: Kaflaheiti[] }
export interface Flokkur { id: FlokkurId; nafn: string; heiti: string; x: string; hopar: Hopur[]; fjoldi: number }
const ALLT = new Map(KAFLAR.flatMap((h) => h.k).map((k) => [k.slod, k])), SER = new Set([PROF, ...BANKI.flat().map(([s]) => s)])

/** Raðar köflum í flokka. Enginn kafli getur týnst. */
function rada(): Flokkur[] {
  const hopar = LYSING.map((l) => l.hopar.map(([nafn, s]) => ({ nafn, s: s.filter((x) => ALLT.has(x)) }))), hvar = new Map<string, { nafn: string; s: string[] }>()
  hopar.flat().forEach((h) => h.s.forEach((s) => hvar.set(s, h)))
  for (const h of KAFLAR) for (const { slod } of h.k) {
    if (hvar.has(slod) || SER.has(slod)) continue
    // Óraðaður kafli fer þangað sem flest systkini hans eru, annars aftast í Líffærin.
    const atkv = new Map<{ s: string[] }, number>()
    h.k.forEach((x) => { const t = hvar.get(x.slod); if (t) atkv.set(t, (atkv.get(t) ?? 0) + 1) })
    const til = [...atkv].sort((a, b) => b[1] - a[1])[0]?.[0] ?? hopar[2].at(-1)!
    til.s.push(slod)
  }
  return LYSING.map((l, i) => {
    const u = l.id === 'stodkerfi' ? STODKAFLAR.map((h) => ({ nafn: h.hopur, k: h.k })) : hopar[i].map((h) => ({ nafn: h.nafn, k: h.s.map((s) => ALLT.get(s)!) }))
    return { id: l.id, nafn: l.nafn, heiti: l.heiti, x: l.x, hopar: u, fjoldi: u.reduce((n, h) => n + h.k.length, 0) }
  })
}
export const FLOKKAR = rada()
export const BANKINN = BANKI.map((h) => h.filter(([s]) => ALLT.has(s)).map(([slod, nafn]) => ({ slod, nafn })))
const FLOKKUR_KAFLA = new Map(FLOKKAR.flatMap((f) => f.hopar.flatMap((h) => h.k.map((k) => [k.slod, f.id] as const))))
/** Flokkurinn sem kafli á heima í. Kaflar í bánkanum eiga engan. */
export const flokkurKafla = (slod: string) => FLOKKUR_KAFLA.get(slod)

const LIFFAERI: Record<string, string> = { ...SLOD_LIFFAERIS, ...Object.fromEntries(AUKA.map((a) => [a.n, a.slod])) }
/** Kaflinn sem líffæri eða svæði á heima í. */
export const kafliFyrir = (n: string): string | undefined => LIFFAERI[n] ?? SLOD_SVAEDIS[n]
/** Það sem lýsist upp á líkamanum þegar bent er á kafla. */
export const hlutar = (k: Kaflaheiti) => { const u = Object.keys(LIFFAERI).filter((n) => LIFFAERI[n] === k.slod); return u.length ? u : k.hluti }

export const einfalt = (x: string) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')
/** Allir kaflar í sömu röð og á forsíðunni, fyrir skúffuna og leitina. */
export const YFIRLIT: { nafn: string; k: Kaflaheiti[]; flokkur?: FlokkurId }[] = [
  ...FLOKKAR.map((f) => ({ nafn: f.heiti, k: f.hopar.flatMap((h) => h.k), flokkur: f.id })),
  { nafn: 'Sjúkdómar, raskanir og heilkenni', k: BANKINN[0].map((b) => ALLT.get(b.slod)!) }, { nafn: 'Lyf, vímuefni, hormón og ensím', k: BANKINN[1].map((b) => ALLT.get(b.slod)!) },
  { nafn: 'Próf og upprifjun', k: [ALLT.get(PROF)!] },
]
