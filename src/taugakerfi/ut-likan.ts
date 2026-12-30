/** Strengjabrúðan í Út, án React svo ut-prof.mjs geti keyrt hana í node. Hornin eru gráður í sömu merkingu og LK í stodkerfi/vodvar/likan.ts.
 *  Tölurnar (hvað teygist, hvað fljúgur boltinn) eru valdar fyrir leikinn og eru ekki mælingar. */
export const LIDIR = ['ox', 'oz', 'oy', 'olnb', 'velta', 'ux', 'uz', 'fi', 'kj', 'th', 'hu', 'hf', 'hl', 'mx', 'mz', 'my', 'hne', 'okkli', 'il', 'ta'] as const
export type Lidur = (typeof LIDIR)[number]
export type Limir = Record<Lidur, number>
export type Hluti = Partial<Limir>
const NOLL = Object.fromEntries(LIDIR.map((k) => [k, 0])) as Limir

/** Slök staða. Vinstri fóturinn hangir laus, sá hægri ber brúðuna. */
export const SLOK_V: Limir = { ...NOLL, ox: 2, oz: 7, olnb: 18, velta: 70, ux: -12, fi: 22, kj: 30, th: 12, mx: -9, hne: 52, okkli: 24 }
export const SLOK_H: Limir = { ...NOLL, ox: 2, oz: 7, olnb: 18, velta: 70, ux: -12, fi: 22, kj: 30, th: 12, mx: -4, hne: 12, okkli: -8 }

export type Id = 'holhond' | 'vodvahud' | 'geisla' | 'mid' | 'laer' | 'skoflungs' | 'dalks'
export interface Strengur {
  id: Id; /** Heiti taugarinnar. */ n: string; la: string; /** Taugarnar í gogn.ts sem stýra vöðvunum sem lýsast. */ tauga: string[]
  /** Vöðvarnir sem nefndir eru í textanum. Prófið athugar að gogn.ts segi að taugin stýri þeim. */ vodvar: string[]
  lykill: string; litur: string; /** Hvoru megin strengurinn er teiknaður og hvaða vöðvar lýsast. */ hlidar: (0 | 1)[]
  /** Hornin þegar togað er til fulls, og hvað gerist þegar taugin er klippt. v er vinstri hlið, h sú hægri. */
  virkt: { v?: Hluti; h?: Hluti }; klippt: { v?: Hluti; h?: Hluti }
  hreyfir: string; klippaFyrirsogn: string; klippaTexti: string; b: string
}
export const STRENGIR: Strengur[] = [
  { id: 'holhond', n: 'Holhandartaug', la: 'n. axillaris', tauga: ['holhond'], vodvar: ['axl_mid', 'axl_fram', 'axl_aftur'], lykill: '1', litur: '#ffb347', hlidar: [0],
    virkt: { v: { oz: 98 } }, klippt: { v: { hl: 12 } },
    hreyfir: 'Lyftir handleggnum út til hliðar.', klippaFyrirsogn: 'Handleggurinn lyftist varla', klippaTexti: 'Axlarvöðvinn fær engin boð. Þetta getur gerst þegar upphandleggurinn brotnar efst eða öxlin fer úr lið.', b: 'Gr 699, 705, 712, 714' },
  { id: 'vodvahud', n: 'Vöðva- og húðtaug', la: 'n. musculocutaneus', tauga: ['vodvahud'], vodvar: ['tvi_langi', 'armbeygir', 'krummi'], lykill: '2', litur: '#ff7a8a', hlidar: [0],
    virkt: { v: { ox: -79, oz: 36, oy: -62, olnb: 136, velta: 2 } }, klippt: { v: { velta: 78 } },
    hreyfir: 'Beygir olnbogann og ber höndina upp.', klippaFyrirsogn: 'Olnboginn beygist varla', klippaTexti: 'Vöðvarnir framan á upphandleggnum fá engin boð. Vöðvar sem geislabeinstaugin stýrir hjálpa örlítið.', b: 'Gr 698, 699, 733' },
  { id: 'geisla', n: 'Geislabeinstaug', la: 'n. radialis', tauga: ['geisla'], vodvar: ['thri_langi', 'ulr_langi', 'fingrettir'], lykill: '3', litur: '#6ec6ff', hlidar: [0],
    virkt: { v: { olnb: 0, ux: 40, fi: 0, kj: 4, th: 0 } }, klippt: { v: { ux: -64, fi: 34, kj: 46 } },
    hreyfir: 'Réttir úr olnboga, úlnlið og fingrum.', klippaFyrirsogn: 'Höndin lafir', klippaTexti: 'Vöðvarnir sem rétta úlnliðinn fá engin boð og úlnliðurinn hangir niður. Algengasta orsökin er brot um miðjan upphandlegg.', b: 'Gr 699, 755, 763, 787' },
  { id: 'mid', n: 'Miðtaug', la: 'n. medianus', tauga: ['mid'], vodvar: ['fing_djupur', 'fing_grunnur', 'thumalkulan'], lykill: '4', litur: '#8dffa0', hlidar: [0],
    virkt: { v: { fi: 64, kj: 80, th: 48 } }, klippt: { v: { fi: 4, kj: 18, th: -22 } },
    hreyfir: 'Kreppir fingurna og færir þumalinn á móti þeim.', klippaFyrirsogn: 'Fingurnir kreppast illa', klippaTexti: 'Flestir vöðvarnir sem kreppa fingurna og vöðvar þumalbungunnar fá engin boð, svo gripið verður máttlaust.', b: 'Gr 698, 699, 763' },
  { id: 'laer', n: 'Lærtaug', la: 'n. femoralis', tauga: ['laer'], vodvar: ['laer_beini', 'laer_mid', 'skraddari'], lykill: '5', litur: '#c792ff', hlidar: [0],
    virkt: { v: { mx: -34, hne: 4 } }, klippt: { v: { hne: 74 } },
    hreyfir: 'Réttir úr hnénu og hjálpar til við að lyfta lærinu.', klippaFyrirsogn: 'Hnéð réttist ekki', klippaTexti: 'Fjórhöfðinn fær engin boð og fóturinn hangir með bogið hné. Erfitt verður að standa upp úr stól og ganga upp stiga.', b: 'Gr 264, 589, 592' },
  { id: 'skoflungs', n: 'Sköflungstaug', la: 'n. tibialis', tauga: ['skoflungs'], vodvar: ['kalf_ytri', 'kalf_innri', 'solavodvi'], lykill: '6', litur: '#ffd24a', hlidar: [0, 1],
    virkt: { v: { okkli: 46, ta: 30 }, h: { okkli: 30, ta: 30 } }, klippt: { v: { okkli: 6 }, h: { okkli: -16 } },
    hreyfir: 'Teygir fæturna niður svo þú standir á tám.', klippaFyrirsogn: 'Hællinn lyftist ekki', klippaTexti: 'Kálfinn fær engin boð, svo erfitt er að spyrna sér áfram og standa á tám.', b: 'Gr 606, 621' },
  { id: 'dalks', n: 'Dálkstaug', la: 'n. fibularis communis', tauga: ['dalks'], vodvar: ['skoflung_fr', 'dalk_langi', 'taerettir'], lykill: '7', litur: '#4fe3d2', hlidar: [0],
    virkt: { v: { okkli: -18, ta: 18 } }, klippt: { v: { okkli: 44, il: 14 } },
    hreyfir: 'Lyftir tánum og ristinni upp.', klippaFyrirsogn: 'Fóturinn lafir', klippaTexti: 'Vöðvarnir sem lyfta ristinni fá engin boð og fóturinn hangir niður. Til að tærnar dragist ekki eftir gólfinu er hnénu lyft óvenju hátt í hverju skrefi. Taugin liggur grunnt við hnéð og skaddast auðveldlega.', b: 'Gr 550, 606, 633' },
]
export const ID = STRENGIR.map((s) => s.id)
export const nr = (id: Id) => ID.indexOf(id)

// ---- Verkefnin
export type VerkId = 'bjalla' | 'bolli' | 'bolti' | 'epli' | 'ond' | 'stjarna'
export interface Verk { id: VerkId; /** Heitið á takkanum. */ n: string; texti: string; /** Taugarnar sem leysa verkið. */ rett: Id[]; halda: number; /** Það sem gerist ef önnur taug er toguð. */ rangt: Partial<Record<Id, string>> }
export const VERK: Verk[] = [
  { id: 'bjalla', n: 'Bjallan', texti: 'Hringdu bjöllunni. Strengur 1, holhandartaug, lyftir handleggnum.', rett: ['holhond'], halda: 0.3,
    rangt: { vodvahud: 'Brúðan heilsar sjálfri sér.', mid: 'Brúðan steytir hnefann að bjöllunni en nær ekki til hennar.', geisla: 'Höndin réttist en handleggurinn helst niðri.' } },
  { id: 'bolli', n: 'Kaffið', texti: 'Berðu kaffið að munninum án þess að hella.', rett: ['vodvahud', 'geisla'], halda: 0.7,
    rangt: { vodvahud: 'Kaffið hellist. Úlnliðurinn lafir og bollinn hallast.', geisla: 'Úlnliðurinn réttist en bollinn fer ekki upp.', holhond: 'Brúðan vinkar bollanum.' } },
  { id: 'bolti', n: 'Boltinn', texti: 'Sparkaðu boltanum í markið.', rett: ['laer'], halda: 0,
    rangt: { holhond: 'Brúðan vinkar boltanum og hann haggast ekki.', dalks: 'Táin bendir upp en boltinn stendur kyrr.', skoflungs: 'Brúðan stendur á tám við hliðina á boltanum.', vodvahud: 'Brúðan heilsar boltanum.' } },
  { id: 'epli', n: 'Eplið', texti: 'Teygðu þig í eplið.', rett: ['holhond', 'skoflungs'], halda: 0.4,
    rangt: { holhond: 'Höndin nær ekki upp í eplið.', skoflungs: 'Brúðan stendur á tám en réttir ekki upp höndina.', vodvahud: 'Brúðan klórar sér í hökunni.' } },
  { id: 'ond', n: 'Öndin', texti: 'Kreistu öndina svo hún kvaki.', rett: ['mid'], halda: 0.3,
    rangt: { geisla: 'Höndin opnast og öndin dettur.', holhond: 'Brúðan veifar öndinni.', vodvahud: 'Brúðan býður öndinni góðan daginn.' } },
  { id: 'stjarna', n: 'Stjarnan', texti: 'Snertu stjörnuna með tánni.', rett: ['laer', 'dalks'], halda: 0.4,
    rangt: { laer: 'Táin hangir niður og nær ekki upp í stjörnuna.', dalks: 'Táin bendir upp en fóturinn lyftist ekki.', skoflungs: 'Brúðan teygir tána niður í gólfið.' } },
]

// ---- Boltinn og markið, í sömu einingum og líkaminn (hæð brúðunnar er um 16)
export const GOLF = -10.73, BOLTI_R = 0.95, THYNGD = 26
/** Hvar boltinn liggur og hvar markið er. x og z miðast við líkamann. */
export const BOLTI0: [number, number, number] = [0.8, GOLF + BOLTI_R, 4.3]
export const MARK = { z: 26, x: 0.8, breidd: 12, haed: 8.6 }
/** Hvar tá vinstri fótar er fram og aftur (z) eftir mjaðmabeygju og hnébeygju, línulegt nær af mælingum á líkaninu. */
export const taZ = (mx: number, hne: number) => -1.36 + 0.145 * (-mx - 9) + 0.081 * (52 - hne)
export type Atburdur = 'hringt' | 'hellist' | 'sparkad' | 'mark' | 'framhja' | 'bolti_aftur' | 'eplid_fellur' | 'ond_kvak' | 'ond_dettur' | 'ond_aftur' | 'stjarna' | 'verk' | 'klippt' | 'tengt'
export interface Bolti { x: number; y: number; z: number; vx: number; vy: number; vz: number; st: 'bida' | 'flygur' | 'mark' | 'ut'; t: number; snuningur: number }

export interface Leikur {
  fasi: 'byrjun' | 'spil' | 'lok'; i: number; /** Framvinda núverandi verks 0–1. */ p: number; tVerk: number; tilraunir: number; /** Verkið tókst. Brúðan heldur stöðunni þar til annað verk er valið. */ buid: boolean; /** Hækkar í hvert sinn sem verk byrjar. */ umf: number
  /** Staða strengjanna (fjöður: a er staðan, va hraðinn) og hverjir halda í þá. */
  a: number[]; va: number[]; nidri: number[]; klippt: boolean[]; /** Hvar á fyrstu grein er klippt, 0–1. */ klippStad: number[]
  v: Limir; h: Limir; /** Búkurinn: hve mikið hann sígur fram. */ bak: number; hofud: number; upp: number
  kaffi: number; bolti: Bolti; ond: { heldur: boolean; t: number }
  ath: string | null; athT: number; /** Strengirnir sem ábendingin lýsir. */ kall: Id[]; atb: Atburdur[]; /** Verkin sem hafa tekist. */ lokid: boolean[]; sidastHnei: number; roleg: boolean
  skrefa: number; stad: number[]; /** Tíminn stendur í stað á meðan skærin eru uppi. */ hle: boolean; /** Hve lengi aðeins einn strengur af tveimur hefur verið togaður. */ einn: number
}

export function nyttLeikur(): Leikur {
  return { fasi: 'byrjun', i: 0, p: 0, tVerk: 0, tilraunir: 0, buid: false, umf: 0, a: ID.map(() => 0), va: ID.map(() => 0), nidri: ID.map(() => 0), klippt: ID.map(() => false), klippStad: ID.map(() => 0.5),
    v: { ...SLOK_V }, h: { ...SLOK_H }, bak: 8, hofud: 14, upp: 0, kaffi: 1, bolti: nyrBolti(), ond: { heldur: true, t: 0 }, ath: null, athT: 0, kall: [], atb: [], lokid: VERK.map(() => false), sidastHnei: SLOK_V.hne, roleg: false, skrefa: 0, stad: ID.map(() => 0), hle: false, einn: 0 }
}
export function nyrBolti(): Bolti { return { x: BOLTI0[0], y: BOLTI0[1], z: BOLTI0[2], vx: 0, vy: 0, vz: 0, st: 'bida', t: 0, snuningur: 0 } }
const lata = (L: Leikur, a: Atburdur) => { if (L.atb.length < 40) L.atb.push(a) }

/** Byrjar leikinn upp á nýtt, með allar taugar heilar svo hægt sé að leysa öll verkin. */
export function byrja(L: Leikur) { L.fasi = 'spil'; L.i = 0; L.tilraunir = 0; L.lokid.fill(false); L.klippt.fill(false); verkUpphaf(L) }
/** Fer beint í hvaða verk sem er, líka það sem er búið. */
export function fara(L: Leikur, i: number) { L.fasi = 'spil'; L.i = i; verkUpphaf(L) }
/** Næsta verk sem er eftir, eða yfirlitið þegar öll hafa tekist. */
export function naesta(L: Leikur) { for (let k = 1; k <= VERK.length; k++) { const i = (L.i + k) % VERK.length; if (!L.lokid[i]) return fara(L, i) } L.fasi = 'lok' }
function verkUpphaf(L: Leikur) { L.p = 0; L.tVerk = 0; L.kaffi = 1; L.bolti = nyrBolti(); L.ond = { heldur: true, t: 0 }; L.ath = null; L.buid = false; L.umf++; L.einn = 0; L.stad = ID.map(() => 0) }
export const verk = (L: Leikur) => VERK[Math.min(L.i, VERK.length - 1)]

/** Einn fingur eða ein tala á takka heldur í streng (d = 1) eða sleppir honum (d = −1). */
export function halda(L: Leikur, id: Id, d: 1 | -1) {
  const k = nr(id), fyrr = L.nidri[k]; L.nidri[k] = Math.max(0, fyrr + d)
  if (d === 1 && fyrr === 0 && L.klippt[k] && L.fasi === 'spil') { L.ath = `${STRENGIR[k].n} er klippt, svo vöðvinn fær engin boð.`; L.athT = 4 }
  if (d === 1 && fyrr === 0 && !L.klippt[k]) {
    if (L.fasi === 'spil' && !L.buid && !verk(L).rett.includes(id)) { L.tilraunir++; const t = verk(L).rangt[id]; if (t) { L.ath = t; L.athT = 3.2 } }
  }
}
export function sleppaAllt(L: Leikur) { L.nidri.fill(0) }
export function klippa(L: Leikur, id: Id, u: number) { const k = nr(id); L.klippt[k] = true; L.klippStad[k] = Math.min(0.9, Math.max(0.12, u)); lata(L, 'klippt') }
export function tengja(L: Leikur, id: Id) { L.klippt[nr(id)] = false; lata(L, 'tengt') }
export function tengjaAllt(L: Leikur) { L.klippt.fill(false); lata(L, 'tengt') }

/** Staða limanna út frá stöðu strengjanna: grunnstaðan, það sem klippt er, og það sem strengirnir toga. */
export function stadan(L: Leikur, t = L.skrefa) {
  const gerd = (s: 'v' | 'h', slok: Limir) => {
    const ut = L[s]
    for (const k of LIDIR) ut[k] = slok[k]
    STRENGIR.forEach((x, i) => {
      const kl = x.klippt[s]; if (L.klippt[i] && kl) for (const k of Object.keys(kl) as Lidur[]) ut[k] += kl[k]! - slok[k]
    })
    STRENGIR.forEach((x, i) => {
      const m = x.virkt[s], a = L.klippt[i] ? 0 : L.a[i]; if (m) for (const k of Object.keys(m) as Lidur[]) ut[k] += (m[k]! - slok[k]) * a
    })
    // Fingurnir halda um bollann þótt geislabeinstaugin rétti úr úlnliðnum.
    if (s === 'v' && L.fasi === 'spil' && verk(L).id === 'bolli') { ut.fi = 45; ut.kj = 40; ut.th = 12 }
    ut.hne = Math.max(0, ut.hne); ut.olnb = Math.max(0, ut.olnb)
    if (!L.roleg) { const f = s === 'v' ? 0 : 2.1, ro = s === 'v' ? 1 - 0.85 * Math.min(1, Math.max(0, ...L.a)) : 1; ut.ox += ro * 1.4 * Math.sin(t * 1.25 + f); ut.oz += ro * 1.1 * Math.sin(t * 0.95 + f + 1); ut.ux += ro * 3 * Math.sin(t * 1.6 + f); ut.fi += 1.5 * Math.sin(t * 1.1 + f) }
  }
  gerd('v', SLOK_V); gerd('h', SLOK_H)
  L.bak = 8 + (L.roleg ? 0 : 1.2 * Math.sin(t * 0.8)); L.hofud = 14 + (L.roleg ? 0 : 1.6 * Math.sin(t * 0.7 + 1))
  // Höfuðið lyftist á móti bollanum svo munnurinn mæti honum.
  if (L.fasi === 'spil' && verk(L).id === 'bolli') L.hofud -= 18 * Math.min(1, Math.max(0, L.klippt[1] ? 0 : L.a[1]))
  const tå = L.h.okkli - SLOK_H.okkli; L.upp = Math.max(0, tå) * 0.03
}

/** Hve mikið bollinn hallast. Olnbogabeygjan hallar honum og úlnliðurinn réttir hann af. */
export const halli = (v: Limir) => Math.max(0, (v.olnb - SLOK_V.olnb) * 0.5 - Math.max(0, v.ux - SLOK_V.ux) * 0.9)
const HALLI_MORK = 26

/** Eitt skref. dt er í sekúndum. */
export function skref(L: Leikur, dt: number) {
  dt = Math.min(dt, 0.05); L.skrefa += dt
  // Strengirnir eru fjaðrir: þeir fylgja fingrinum og sveiflast örlítið yfir þegar sleppt er.
  const n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n, w = 22, z = L.roleg ? 1 : 0.6
  for (let s = 0; s < n; s++) ID.forEach((_, i) => { const mark = L.nidri[i] > 0 && !L.klippt[i] ? 1 : 0, acc = w * w * (mark - L.a[i]) - 2 * z * w * L.va[i]; L.va[i] += acc * h; L.a[i] += L.va[i] * h; if (L.a[i] < -0.1) { L.a[i] = -0.1; L.va[i] = 0 } else if (L.a[i] > 1.1) { L.a[i] = 1.1; L.va[i] = 0 } })
  const fyrriTa = taZ(L.v.mx, L.v.hne); stadan(L); const vta = (taZ(L.v.mx, L.v.hne) - fyrriTa) / Math.max(dt, 1e-4)
    L.kall = L.fasi === 'spil' && !L.buid && ((L.i === 0 && L.tVerk > 1.2) || L.tVerk > 12) ? verk(L).rett : []
  if (L.athT > 0) { L.athT -= dt; if (L.athT <= 0) L.ath = null }
  if (L.fasi === 'spil' && !L.hle) L.tVerk += dt
  const V = verk(L), live = L.fasi === 'spil'
  // Tveggja strengja verk: segir hvað vantar þegar aðeins annar er togaður.
  if (live && !L.buid && V.rett.length > 1) {
    const tog = V.rett.filter((id) => L.a[nr(id)] > 0.85)
    L.einn = tog.length === 1 ? L.einn + dt : 0
    if (L.einn > 0.7 && !L.ath) { L.ath = V.rangt[tog[0]] ?? null; L.athT = 2.5 }
    if (V.id === 'bolli' && tog.length === 2 && L.kaffi < 0.3) { L.ath = 'Bollinn er tómur. Slepptu til að fylla hann.'; L.athT = 2.5 }
  }
  // Kaffið
  if (V.id === 'bolli' || L.fasi !== 'spil') {
    const hl = halli(L.v)
    if (hl > HALLI_MORK && L.kaffi > 0) { L.kaffi = Math.max(0, L.kaffi - dt * 0.55 * Math.min(1, (hl - HALLI_MORK) / 18)); if (L.kaffi > 0.02 && !L.stad[0]) { L.stad[0] = 1; lata(L, 'hellist') } } else L.stad[0] = 0
    if (L.v.olnb < SLOK_V.olnb + 14 && L.kaffi < 1) L.kaffi = Math.min(1, L.kaffi + dt * 0.9)
  }
  // Öndin
  if (V.id === 'ond') {
    if (L.ond.heldur && L.v.fi < 7) { L.ond.heldur = false; L.ond.t = 0; lata(L, 'ond_dettur') } else if (!L.ond.heldur) { L.ond.t += dt; if (L.ond.t > 1.5 && L.v.fi > 12) { L.ond.heldur = true; lata(L, 'ond_aftur') } }
  }
  // Boltinn
  if (V.id === 'bolti') skrefBolti(L, dt, vta)
  if (live) {
    if (L.buid) L.p = 1
    else if (verkUppfyllt(L, V)) { L.p = Math.min(1, L.p + dt / Math.max(V.halda, 0.05)); if (L.p >= 1) { L.lokid[L.i] = true; L.buid = true; L.ath = null; L.athT = 0; lata(L, 'verk'); if (V.id === 'epli') lata(L, 'eplid_fellur'); if (V.id === 'ond') lata(L, 'ond_kvak'); if (V.id === 'stjarna') lata(L, 'stjarna') } }
    else L.p = Math.max(0, L.p - dt * 1.6)
    if (V.id === 'bjalla' && L.v.oz >= 78 && !L.stad[1]) { L.stad[1] = 1; lata(L, 'hringt') } else if (V.id === 'bjalla' && L.v.oz < 40) L.stad[1] = 0
  }
}

function verkUppfyllt(L: Leikur, V: Verk): boolean {
  const v = L.v
  switch (V.id) {
    case 'bjalla': return v.oz >= 82
    case 'bolli': return v.olnb >= 108 && v.ox <= -70 && halli(v) < HALLI_MORK && L.kaffi >= 0.3
    case 'bolti': return L.bolti.st === 'mark'
    case 'epli': return v.oz >= 78 && L.h.okkli >= SLOK_H.okkli + 18
    case 'ond': return L.ond.heldur && v.fi >= 48
    case 'stjarna': return v.mx <= -28 && v.okkli <= 6
  }
}

function skrefBolti(L: Leikur, dt: number, vta: number) {
  const b = L.bolti
  if (b.st === 'bida') {
    if (vta > 3 && taZ(L.v.mx, L.v.hne) >= b.z - 1.1 && L.v.mx < SLOK_V.mx - 4) {
      const f = Math.min(34, Math.max(5, vta * 0.62)); b.vz = f; b.vy = f > 13 ? 0.52 * f : 0; b.vx = 0; b.st = 'flygur'; b.t = 0; lata(L, 'sparkad')
    }
    return
  }
  b.t += dt
  if (b.st === 'mark') { b.z += b.vz * dt; b.vz *= Math.exp(-dt * 3); if (b.z > MARK.z + 3.5) { b.z = MARK.z + 3.5; b.vz = 0 } b.y = Math.max(GOLF + BOLTI_R, b.y + b.vy * dt); b.vy -= THYNGD * dt; if (b.y <= GOLF + BOLTI_R) { b.y = GOLF + BOLTI_R; b.vy = 0 } return }
  b.vy -= THYNGD * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.snuningur += b.vz * dt * 0.9
  const gr = GOLF + BOLTI_R
  if (b.y <= gr) { b.y = gr; if (b.vy < -4) b.vy *= -0.42; else b.vy = 0; if (b.vy === 0) b.vz = Math.max(0, b.vz - 7 * dt) }
  if (b.st === 'flygur') {
    if (b.z >= MARK.z - 0.3) {
      const inni = Math.abs(b.x - MARK.x) < MARK.breidd / 2 - BOLTI_R * 0.4 && b.y < GOLF + MARK.haed - BOLTI_R * 0.4
      if (inni) { b.st = 'mark'; lata(L, 'mark') } else { b.st = 'ut'; b.t = 0; lata(L, 'framhja') }
    } else if ((b.vy === 0 && b.vz < 0.6) || b.t > 4) { b.st = 'ut'; b.t = 0 }
  } else if (b.st === 'ut') {
    if (b.t > 2.2) { L.bolti = nyrBolti(); lata(L, 'bolti_aftur') }
  }
}
