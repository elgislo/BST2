import { KAFLAR, SLOD_LIFFAERIS, SLOD_SVAEDIS, STODKAFLAR, type Kaflaheiti } from '../heim/kaflar'

/** Fliparnir fimm efst á forsíðunni. Nöfn og lýsingar kafla koma úr heim/kaflar.ts, hér er aðeins sagt hvar þeir eiga heima.
 *
 * AÐ BÆTA VIÐ
 * - Nýr kafli: skrá hann í kaflar.ts og setja slóðina í réttan hóp hér. Ef það gleymist lendir hann hjá systkinum sínum úr sama hópi í kaflar.ts.
 * - Nýr lokaður flokkur í Líffærum: ein lína með Kerfi, þ.e. líffærunum sem eiga að sjást og rammanum sem myndavélin fer í.
 * - Kafli í Líffærum sem þarf ekki eigin mynd, eins og Húðin: hópur með einum kafla og engu Kerfi. Hann opnast beint úr listanum.
 * - Stoðkerfið raðast sjálft eftir STODKAFLAR.
 * - Nýtt líffæri í Kroppur.tsx: ein lína í SLOD_LIFFAERIS í kaflar.ts.
 * - Líffæri úr öðru líkani, eins og lungun: ein lína í AUKA hér fyrir neðan.
 * - Efni sem er líka leitað að í öðrum flokki, eins og lyktin í Nefinu: ein lína í DYR og slóðin í hópinn. */
export type FlokkurId = 'grunnurinn' | 'frumur' | 'taugakerfi' | 'liffaeri' | 'stodkerfi'
/** Lokaður flokkur í listanum. Þegar hann er opinn sýnir líkaminn aðeins líffæri hans og myndavélin fer þangað. */
export interface Kerfi { id: string; /** Líffærin: nöfn úr Kroppur eða LIFFAERI, sjá Kerfamynd.tsx. */ lif: string[]; /** Karl eða kona, þegar líffærin eru ekki þau sömu. */ karl?: string[]; aedar?: boolean; /** Miðja, hæð og breidd þess sem á að sjást, í hnitum líkansins. Tómt sýnir allan líkamann. */ rammi?: [number, number, number] }
interface Lysing { id: FlokkurId; nafn: string; heiti: string; x: string; hopar: [string, string[], Kerfi?, string?][] }
const LYSING: Lysing[] = [
  // Grunnurinn er síða númer eitt, á undan frumunni.
  { id: 'grunnurinn', nafn: 'Grunnurinn', heiti: 'Grunnurinn og jafnvægið', x: 'Byrjaðu hér: áttir, líkamshol, jafnvægi og nöfnin á líffærunum', hopar: [['Byrjaðu hér', ['grunnur', 'jafnvaegi', 'liffaerin']]] },
  { id: 'frumur', nafn: 'Fruman', heiti: 'Fruman og vefirnir', x: 'Smæsti hluti líkamans: frumur, himnur, skipting og vefir', hopar: [
    ['Inni í frumunni', ['fruman', 'himna']],
    ['Skipting og vefir', ['frumuskipting', 'vefir']],
  ] },
  { id: 'taugakerfi', nafn: 'Heilinn', heiti: 'Heilinn, taugar og hormón', x: 'Stjórnstöðin: heili, taugar, hormón og skynfæri', hopar: [
    ['Heilinn', ['heilinn']],
    ['Taugarnar', ['heili', 'taugar', 'maena'], undefined, 'taugarnar'],
    ['Hormónin', ['kirtlar', 'innkirtlar/liffaerin/hals', 'innkirtlar/nyrnahettan'], { id: 'hormonin', lif: [] }],
    ['Skynfæri', ['auga', 'eyra', 'snertiskyn', 'nef/lyktin', 'munnur/bragd'], undefined, 'skynfaeri'],
  ] },
  { id: 'liffaeri', nafn: 'Líffæri', heiti: 'Líffærin', x: 'Húð, fita, hjarta, lungu, melting, nýru, kirtlar og varnir', hopar: [
    ['Húðin', ['hudin']],
    ['Fitan', ['fitan']],
    ['Hjarta og blóð', ['hjarta', 'blodras', 'blodid'], { id: 'hjarta-og-blod', lif: ['hjarta', 'beinmergur'], aedar: true }],
    ['Öndun', ['nef', 'rodd', 'ondun'], { id: 'ondunarfaeri', lif: ['nef', 'barkakyli', 'lungu', 'berkjur', 'thind'], rammi: [4.1, 5.8, 2.6] }],
    ['Melting', ['munnur', 'melting', 'naering', 'magi', 'tharmar', 'botnlangi', 'bris'], { id: 'meltingarfaeri', lif: ['munnvatn', 'tunga', 'tennur', 'velinda', 'magi', 'lifur', 'gallbladra', 'bris', 'smatharmar', 'ristill', 'botnlangi'], rammi: [2.7, 7.6, 2.6] }],
    ['Lifrin', ['lifur'], { id: 'lifrin', lif: ['lifur', 'gallbladra'], rammi: [2.55, 2.5, 2.3] }],
    ['Nýrun', ['nyrun'], { id: 'nyru-og-thvag', lif: ['nyru', 'thvagleidarar', 'thvagbladra'], rammi: [0.9, 3.6, 2] }],
    ['Kirtlar', ['innkirtlar', 'utkirtlar'], { id: 'kirtlarnir', lif: ['undirstuka', 'heiladingull', 'heilakongull', 'munnvatn', 'skjaldkirtill', 'hostarkirtill', 'nyrnahettur', 'bris'], rammi: [4.3, 6.2, 2] }],
    ['Æxlun', ['aexlun', 'brjostid'], { id: 'aexlunarfaeri', lif: ['eggjastokkar', 'eggjaleidarar', 'leg', 'leggong'], karl: ['sadras', 'sadblodrur', 'blodruhals', 'thvagras', 'eistu', 'lyppur'], rammi: [-0.65, 2.3, 1.7] }],
    ['Ofnæmi og varnir', ['sogaedar', 'varnir', 'ofnaemi'], { id: 'varnirnar', lif: ['eitlar', 'sogaedar', 'hostarkirtill', 'milta', 'beinmergur'], rammi: [2.7, 8, 3.2] }],
  ] },
  { id: 'stodkerfi', nafn: 'Stoðkerfi', heiti: 'Stoðkerfið', x: 'Bein, liðir, vöðvar og sinar', hopar: [] },
]
/** Bánkinn neðst: það sem á við um allan líkamann. Stutt nöfn svo hann komist fyrir í síma. */
const BANKI: [string, string][][] = [
  [['sjukdomar', 'Sjúkdómar'], ['ofnaemi', 'Ofnæmi'], ['raskanir', 'Raskanir'], ['heilkenni', 'Heilkenni']],
  [['lyf', 'Lyf'], ['vimuefni', 'Vímuefni'], ['kirtlar', 'Hormón'], ['ensim', 'Ensím']],
]
/** Dyr: síða inni í kafla sem á heima í öðrum flokki. Kaflinn sjálfur er á sínum stað og til baka skilar í flokkinn sem dyrnar voru í. */
const DYR: Kaflaheiti[] = [
  { slod: 'nef/lyktin', nafn: 'Lyktin', x: 'Láttu sameind úr loftinu verða að boði sem heilinn skilur', hluti: [] },
  { slod: 'munnur/bragd', nafn: 'Bragðið', x: 'Skoðaðu bragðlaukana og sjáðu hvernig tungan greinir brögðin fimm', hluti: [] },
  { slod: 'innkirtlar/liffaerin/hals', nafn: 'Skjaldkirtillinn', x: 'Sjáðu kirtilinn á hálsinum og hvernig hormónin hans verða til', hluti: [] },
  { slod: 'innkirtlar/nyrnahettan', nafn: 'Nýrnahetturnar', x: 'Skerðu þær í lög og finndu kortisól, aldósterón og adrenalín', hluti: [] },
]
const erDyr = (k: Kaflaheiti) => DYR.includes(k)
/** Er í efstu röðinni hjá leitinni. */
export const PROF = 'upprifjun'

/** Líffæri sem eru ekki í Kroppur.tsx. Líkanið þarf að vera í hnitum líkamans. */
export interface Auka { n: string; heiti: string; skra: string; net: string[]; slod: string; litur: string; andar?: boolean }
export const AUKA: Auka[] = [
  { n: 'lungu', heiti: 'Lungun', skra: 'ondun', net: ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'], slod: 'ondun', litur: '#e88f93', andar: true },
]

export interface Hopur { /** Aftasti hluti slóðarinnar, t.d. #/liffaeri/meltingarfaeri. Tómt ef hópurinn lokast ekki. */ id?: string; /** Sér síða fyrir hópinn, t.d. #/taugarnar eða #/skynfaeri, sem opnast beint í stað fellilista. */ sida?: string; nafn: string; k: Kaflaheiti[]; kerfi?: Kerfi }
export interface Flokkur { id: FlokkurId; nafn: string; heiti: string; x: string; hopar: Hopur[]; fjoldi: number }
const ALLT = new Map([...KAFLAR.flatMap((h) => h.k), ...DYR].map((k) => [k.slod, k])), BANKASLODIR = new Set(BANKI.flat().map(([s]) => s)), SER = new Set([PROF, ...BANKASLODIR])

/** Raðar köflum í flokka. Enginn kafli getur týnst. */
function rada(): Flokkur[] {
  const hopar = LYSING.map((l) => l.hopar.map(([nafn, s, kerfi, sida]) => ({ nafn, kerfi, sida, s: s.filter((x) => ALLT.has(x)) }))), hvar = new Map<string, { nafn: string; s: string[] }>()
  hopar.flat().forEach((h) => h.s.forEach((s) => hvar.set(s, h)))
  for (const h of KAFLAR) for (const { slod } of h.k) {
    if (hvar.has(slod) || SER.has(slod)) continue
    // Óraðaður kafli fer þangað sem flest systkini hans eru, annars aftast í Líffærin.
    const atkv = new Map<{ s: string[] }, number>()
    h.k.forEach((x) => { const t = hvar.get(x.slod); if (t) atkv.set(t, (atkv.get(t) ?? 0) + 1) })
    const til = [...atkv].sort((a, b) => b[1] - a[1])[0]?.[0] ?? hopar[LYSING.findIndex((l) => l.id === 'liffaeri')].at(-1)!
    til.s.push(slod)
  }
  return LYSING.map((l, i) => {
    const u = l.id === 'stodkerfi' ? STODKAFLAR.map((h) => ({ id: einfalt(h.hopur), nafn: h.hopur, k: h.k })) : hopar[i].map((h) => ({ id: h.kerfi?.id, sida: h.sida, kerfi: h.kerfi, nafn: h.nafn, k: h.s.map((s) => ALLT.get(s)!) }))
    return { id: l.id, nafn: l.nafn, heiti: l.heiti, x: l.x, hopar: u, fjoldi: u.reduce((n, h) => n + h.k.length, 0) }
  })
}
export const einfalt = (x: string) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')
export const FLOKKAR = rada()
export const BANKINN = BANKI.map((h) => h.filter(([s]) => ALLT.has(s)).map(([slod, nafn]) => ({ slod, nafn })))
const FLOKKUR_KAFLA = new Map(FLOKKAR.flatMap((f) => f.hopar.flatMap((h) => h.k.map((k) => [k.slod, f.id] as const))))
/** Flokkurinn sem kafli á heima í. Kaflar í bánkanum eiga engan, nema þeir sem eru líka í flokki (Hormónin og Ofnæmið). */
export const flokkurKafla = (slod: string) => FLOKKUR_KAFLA.get(slod)
/** Kafli í bánkanum neðst. Smellur á líffæri hans (undirstúku, heiladingul) opnar flokkinn sem líffærið sést í en ekki flokk kaflans. */
export const erIBanka = (slod: string) => BANKASLODIR.has(slod)

/** Sér síða hóps (t.d. taugarnar, skynfaeri) eftir slóð. */
export const hopurSidu = (s: string) => { for (const f of FLOKKAR) for (const h of f.hopar) if (h.sida === s) return { f, h }; return undefined }
/** Lokaði flokkurinn sem slóðin á við: heiti hans sjálfs, kafli í honum eða líffæri sem sést í honum. */
export const hopurFyrir = (f: Flokkur | undefined, u?: string) => (u ? f?.hopar.find((h) => h.id && h.id === u) ?? f?.hopar.find((h) => h.id && h.k.some((k) => k.slod === u)) ?? f?.hopar.find((h) => h.kerfi?.lif.includes(u)) : undefined)
/** Staðurinn á forsíðunni sem kafli opnast úr þegar notandinn kom ekki þaðan sjálfur. */
export const heimaKafla = (s: string) => {
  const hs = hopurSidu(s); if (hs) return hs.f.id
  const f = FLOKKAR.find((x) => x.id === flokkurKafla(s))
  if (!f) return ''
  const sida = f.hopar.find((h) => h.sida && h.k.some((k) => k.slod === s))?.sida
  if (sida) return sida
  return hopurFyrir(f, s) ? `${f.id}/${s}` : f.id
}
/** Heiti staðar á forsíðunni eftir slóð, fyrir til-baka-takkann. Beri kaflinn sama nafn stendur heiti flokksins, annars virðist takkinn fara á sama stað. */
export const heitiStadar = (slod: string, kafli?: string) => {
  const [a, b] = slod.split('/'), hs = hopurSidu(a)
  if (hs) return hs.h.nafn === kafli ? hs.f.heiti : hs.h.nafn
  const f = FLOKKAR.find((x) => x.id === a), n = hopurFyrir(f, b)?.nafn ?? f?.nafn ?? 'Líkaminn'
  return n === kafli ? f?.heiti ?? 'Líkaminn' : n
}

const LIFFAERI: Record<string, string> = { ...SLOD_LIFFAERIS, ...Object.fromEntries(AUKA.map((a) => [a.n, a.slod])) }
/** Kaflinn sem líffæri eða svæði á heima í. */
export const kafliFyrir = (n: string): string | undefined => LIFFAERI[n] ?? SLOD_SVAEDIS[n]
/** Það sem lýsist upp á líkamanum þegar bent er á kafla. */
export const hlutar = (k: Kaflaheiti) => { const u = Object.keys(LIFFAERI).filter((n) => LIFFAERI[n] === k.slod); return u.length ? u : k.hluti }

/** Allir kaflar í sömu röð og á forsíðunni, fyrir skúffuna og leitina. Dyrnar eru ekki með, síðurnar sem þær opna eru í SIDUR. */
export const YFIRLIT: { nafn: string; k: Kaflaheiti[]; flokkur?: FlokkurId }[] = [
  ...FLOKKAR.map((f) => ({ nafn: f.heiti, k: f.hopar.flatMap((h) => h.k).filter((k) => !erDyr(k)), flokkur: f.id })),
  { nafn: 'Sjúkdómar, ofnæmi, raskanir og heilkenni', k: BANKINN[0].map((b) => ALLT.get(b.slod)!) }, { nafn: 'Lyf, vímuefni, hormón og ensím', k: BANKINN[1].map((b) => ALLT.get(b.slod)!) },
  { nafn: 'Próf og upprifjun', k: [ALLT.get(PROF)!] },
]
