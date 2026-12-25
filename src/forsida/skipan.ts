import { KAFLAR, SLOD_LIFFAERIS, SLOD_SVAEDIS, STODKAFLAR, type Kaflaheiti } from '../heim/kaflar'

/** Kort við líkamann. Nöfn og lýsingar kafla koma úr heim/kaflar.ts, hér er aðeins sagt hvar þeir eiga heima.
 *
 * AÐ BÆTA VIÐ
 * - Nýr kafli: skrá hann í kaflar.ts og setja slóðina í kort hér. Ef það gleymist lendir hann hjá systkinum sínum úr sama hópi, eða í eigin korti.
 * - Nýtt líffæri í Kroppur.tsx: ein lína í SLOD_LIFFAERIS í kaflar.ts. Kortið, línan og lýsingin fylgja kaflanum.
 * - Líffæri úr öðru líkani, eins og lungun: ein lína í AUKA hér fyrir neðan.
 * - Nýtt kort: ein lína. Röðin er ofan frá og niður eftir líkamanum, kortin skiptast sjálf á vinstri og hægri hlið. */
interface Kortalysing { nafn: string; slodir: string[]; festa?: string; naerri?: [number, number, number]; lysir?: (n: string) => boolean }
const KORT: Kortalysing[] = [
  { nafn: 'Heili, taugar og skynfæri', slodir: ['taugar', 'heili', 'maena', 'auga', 'eyra'], festa: 'heili' },
  { nafn: 'Hormón og kirtlar', slodir: ['kirtlar', 'innkirtlar', 'jafnvaegi', 'utkirtlar'], festa: 'heiladingull' },
  { nafn: 'Varnir líkamans', slodir: ['sogaedar', 'varnir', 'ofnaemi'], festa: 'hostarkirtill' },
  { nafn: 'Hjarta, blóð og öndun', slodir: ['hjarta', 'blodras', 'blodid', 'ondun'], festa: 'hjarta' },
  { nafn: 'Melting', slodir: ['melting', 'magi', 'tharmar', 'ensim', 'bris', 'lifur'], festa: 'lifur' },
  { nafn: 'Nýru og æxlun', slodir: ['nyrun', 'aexlun'], festa: 'nyru' },
  { nafn: 'Frumur og vefir', slodir: ['grunnur', 'liffaerin', 'fruman', 'himna', 'frumuskipting', 'vefir', 'hudin'], festa: 'hud', naerri: [-1.3, -3, 0.6] },
]
/** Kort stoðkerfisins eru hóparnir í STODKAFLAR. Hér er aðeins röðin og hvert línan bendir, og hvað lýsist upp ef það er meira en kaflarnir nefna. Nýir hópar koma sjálfir aftast. */
const STODKORT: Kortalysing[] = [
  { nafn: 'Liðir', slodir: [], festa: 'axlargrind' },
  { nafn: 'Vöðvar', slodir: [], festa: 'v_brjost', lysir: (n) => n.startsWith('v_') },
  { nafn: 'Bein', slodir: [], festa: 'laerleggir', lysir: (n) => !n.startsWith('v_') },
  { nafn: 'Sjúkdómar', slodir: [], festa: 'hendur' },
]
/** Bryggjan neðst: það sem er ekki eitt líffærakerfi. Slóð sem er ekki til enn er sleppt þar til kaflinn kemur. */
const BRYGGJA = ['sjukdomar', 'raskanir', 'heilkenni', 'lyf', 'vimuefni', 'upprifjun']

/** Líffæri sem eru ekki í Kroppur.tsx. Líkanið þarf að vera í hnitum líkamans. */
export interface Auka { n: string; heiti: string; skra: string; net: string[]; slod: string; litur: string; andar?: boolean }
export const AUKA: Auka[] = [
  { n: 'lungu', heiti: 'Lungun', skra: 'ondun', net: ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'], slod: 'ondun', litur: '#e88f93', andar: true },
]

export type Hlid = 'v' | 'h'
export interface Kort { id: string; nafn: string; k: Kaflaheiti[]; liffaeri: string[]; aedar: boolean; festa?: string; naerri?: [number, number, number]; hlid: Hlid }
type Hopar = { hopur: string; k: Kaflaheiti[] }[]

const LIFFAERI: Record<string, string> = { ...SLOD_LIFFAERIS, ...Object.fromEntries(AUKA.map((a) => [a.n, a.slod])) }
/** Kaflinn sem líffæri eða svæði á heima í. */
export const kafliFyrir = (n: string) => LIFFAERI[n] ?? SLOD_SVAEDIS[n]
const liffaeriKafla = (slod: string, tafla: Record<string, string>) => Object.keys(tafla).filter((n) => tafla[n] === slod)

/** Raðar köflum í kort og bryggju. Enginn kafli getur týnst. */
export function rada(hopar: Hopar, lysing: Kortalysing[], bryggja: string[]) {
  const allir = new Map(hopar.flatMap((h) => h.k).map((k) => [k.slod, k])), iKorti = new Map<string, string>()
  lysing.forEach((l) => l.slodir.forEach((s) => iKorti.set(s, l.nafn)))
  const ut: Kortalysing[] = lysing.map((l) => ({ ...l, slodir: l.slodir.filter((s) => allir.has(s)) })), nidri = bryggja.filter((s) => allir.has(s))
  for (const h of hopar) for (const { slod } of h.k) {
    if (iKorti.has(slod) || bryggja.includes(slod)) continue
    // Óraðaður kafli fer þangað sem flest systkini hans eru.
    const atkv = new Map<string, number>()
    h.k.forEach((x) => { const hvar = bryggja.includes(x.slod) ? '' : iKorti.get(x.slod); if (hvar !== undefined) atkv.set(hvar, (atkv.get(hvar) ?? 0) + 1) })
    const hvar = [...atkv].sort((a, b) => b[1] - a[1])[0]?.[0] ?? h.hopur
    if (hvar === '') { nidri.push(slod); continue }
    const kort = ut.find((x) => x.nafn === hvar)
    if (kort) kort.slodir.push(slod); else ut.push({ nafn: hvar, slodir: [slod] })
  }
  return { kort: ut.filter((l) => l.slodir.length).map((l) => ({ ...l, k: l.slodir.map((s) => allir.get(s)!) })), nidri: nidri.map((s) => allir.get(s)!) }
}
const klara = (l: ReturnType<typeof rada>['kort'], stod: boolean): Kort[] => l.map((x, i) => {
  const liffaeri = x.lysir ? Object.keys(SLOD_SVAEDIS).filter(x.lysir) : [...new Set(x.k.flatMap((k) => (stod ? k.hluti : liffaeriKafla(k.slod, LIFFAERI))))]
  return { id: `${stod ? 's' : 'l'}${i}`, nafn: x.nafn, k: x.k, liffaeri, aedar: x.k.some((k) => k.hluti.includes('aedar')), festa: x.festa ?? liffaeri[0], naerri: x.naerri, hlid: i % 2 ? 'h' : 'v' }
})
const l = rada(KAFLAR, KORT, BRYGGJA)
const rod = (h: string) => { const i = STODKORT.findIndex((x) => x.nafn === h); return i < 0 ? 99 : i }
const s = rada(STODKAFLAR, [...STODKAFLAR].sort((a, b) => rod(a.hopur) - rod(b.hopur)).map((h) => ({ ...STODKORT.find((x) => x.nafn === h.hopur), nafn: h.hopur, slodir: h.k.map((k) => k.slod) })), [])
export const LIFFAERAKORT = klara(l.kort, false), STODKERFISKORT = klara(s.kort, true), NIDRI = l.nidri

/** Það sem lýsist upp þegar bent er á einn kafla. */
export const hlutar = (k: Kaflaheiti, stod: boolean) => { const u = stod ? [] : liffaeriKafla(k.slod, LIFFAERI); return u.length ? u : k.hluti }

export const einfalt = (x: string) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')
/** Allir kaflar í sömu röð og á forsíðunni, fyrir skúffuna og leitina. */
export const YFIRLIT = [...LIFFAERAKORT.map((x) => ({ nafn: x.nafn, k: x.k, stod: false })), ...STODKERFISKORT.map((x) => ({ nafn: `Stoðkerfi: ${x.nafn}`, k: x.k, stod: true })), { nafn: 'Sjúkdómar, lyf og upprifjun', k: NIDRI, stod: false }]
