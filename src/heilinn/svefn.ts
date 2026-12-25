/** Einföld líkön af svefni, án React. Tölurnar sýna mynstrið; aðeins hlutföll stiganna og tveggja ferla líkanið fylgja mældum gildum. */

/* ---------- Nóttin ---------- */
export type Stig = 'vaka' | 'n1' | 'n2' | 'n3' | 'rem'
/** Heiti, litur og dýpt hvers stigs. Dýptin er notuð sem hæð í grafinu. */
export const STIG: Record<Stig, { n: string; s: string; l: string; d: number }> = {
  vaka: { n: 'Vaka', s: 'Vaka', l: '#ffb45a', d: 4 },
  n1: { n: 'Mók (N1)', s: 'N1', l: '#c9a0ff', d: 3 },
  n2: { n: 'Léttur svefn (N2)', s: 'N2', l: '#6fb7ff', d: 2 },
  n3: { n: 'Djúpsvefn (N3)', s: 'N3', l: '#5a5cf0', d: 1 },
  rem: { n: 'Draumsvefn (REM)', s: 'REM', l: '#ff7ad0', d: 3.5 },
}
export const STIGIN = Object.keys(STIG) as Stig[]
/** Nóttin í 8 klukkustundum: upphaf hvers kafla og stigið sem þá tekur við.
 * Fimm hringir á um 90 mínútum. Djúpsvefninn er mestur fyrri hluta nætur og draumarnir lengjast undir morgun. */
export const NOTT: [klst: number, s: Stig][] = [
  [0, 'vaka'], [0.22, 'n1'], [0.32, 'n2'], [0.62, 'n3'], [1.3, 'n2'], [1.42, 'rem'], [1.55, 'n2'],
  [1.95, 'n3'], [2.4, 'n2'], [2.72, 'rem'], [3, 'n2'], [3.35, 'n3'], [3.6, 'n2'], [4.05, 'rem'],
  [4.42, 'n2'], [4.62, 'n1'], [4.72, 'n2'], [5.15, 'rem'], [5.55, 'n2'], [5.95, 'n1'], [6.08, 'n2'],
  [6.45, 'rem'], [6.95, 'n2'], [7.4, 'rem'], [7.72, 'n2'], [7.85, 'vaka'],
]
export const NOTTIN = 8
export const stigA = (t: number): Stig => { let s: Stig = 'vaka'; for (const [a, k] of NOTT) { if (a > t) break; s = k } return s }
/** Hve stór hluti næturinnar fer í hvert stig. */
export function hlutfoll() {
  const u = {} as Record<Stig, number>
  for (const s of STIGIN) u[s] = 0
  for (let i = 0; i < NOTT.length; i++) u[NOTT[i][1]] += (i + 1 < NOTT.length ? NOTT[i + 1][0] : NOTTIN) - NOTT[i][0]
  return u
}

/* ---------- Heilabylgjur ---------- */
/** Tíðnisvið hvers stigs eins og það birtist í heilariti: nafn bylgjunnar og tíðni á sekúndu. */
export const BYLGJA: Record<Stig, { n: string; hz: string }> = {
  vaka: { n: 'Beta og alfa', hz: '8 til 30' },
  n1: { n: 'Theta', hz: '4 til 7' },
  n2: { n: 'Theta með svefnsnældum', hz: '4 til 7, snældur 12 til 14' },
  n3: { n: 'Delta', hz: 'undir 4' },
  rem: { n: 'Eins og í vöku', hz: '14 og hraðar' },
}
const sudd = (t: number, k: number) => { const x = Math.sin(t * (97.3 + k * 13.1)) * 43758.5453; return (x - Math.floor(x)) * 2 - 1 }
/** Hermt heilarit: skilar útslagi á bilinu −1 til 1 á tíma t (sekúndur). Lögunin er eftir lýsingunni í Guyton, ekki mæling. */
export function rit(s: Stig, t: number): number {
  const r = sudd(t, 1) * 0.08 + sudd(t * 0.37, 2) * 0.05
  if (s === 'vaka') return 0.2 * Math.sin(t * 2 * Math.PI * 10) + 0.16 * Math.sin(t * 2 * Math.PI * 22 + 1) + 0.1 * Math.sin(t * 2 * Math.PI * 31) + r
  if (s === 'rem') return 0.17 * Math.sin(t * 2 * Math.PI * 19) + 0.13 * Math.sin(t * 2 * Math.PI * 27 + 2) + 0.09 * Math.sin(t * 2 * Math.PI * 9) + r
  if (s === 'n1') return 0.28 * Math.sin(t * 2 * Math.PI * 5.5) + 0.1 * Math.sin(t * 2 * Math.PI * 7.5 + 1) + r
  if (s === 'n3') return 0.82 * Math.sin(t * 2 * Math.PI * 1.3) + 0.22 * Math.sin(t * 2 * Math.PI * 2.6 + 0.5) + r * 0.6
  // N2: theta með snældu á um fjögurra sekúndna fresti og K-sveiflu á milli.
  const f = t % 8, snaelda = f < 1.4 ? Math.sin(f * Math.PI / 1.4) : 0, k = f > 4 && f < 4.9 ? Math.sin((f - 4) * Math.PI / 0.9) : 0
  return 0.2 * Math.sin(t * 2 * Math.PI * 5) + snaelda * 0.42 * Math.sin(t * 2 * Math.PI * 13) - k * 0.72 + r * 0.7
}

/* ---------- Tveir ferlar ---------- */
/** Svefnþörfin S hækkar í vöku og lækkar í svefni, með tímaföstum úr líkani Daan, Beersma og Borbély. */
const UPP = 18.2, NIDUR = 4.2
export const risa = (s: number, klst: number) => 1 - (1 - s) * Math.exp(-klst / UPP)
export const falla = (s: number, klst: number) => s * Math.exp(-klst / NIDUR)
/** Líkamsklukkan: lægst að morgni, hæst undir kvöld. t er klukkustund sólarhringsins. */
export const klukka = (t: number) => 0.5 - 0.5 * Math.cos(((t - 9) / 24) * 2 * Math.PI)
/** Mörkin sem svefnþörfin þarf að ná til að við sofnum. Klukkan lyftir þeim fram á kvöldið og lækkar þau yfir nóttina. */
export const efri = (t: number) => 0.38 + 0.28 * klukka(t)
/** Hve mikið koffín dregur úr þeirri þörf sem heilinn skynjar þegar það situr á viðtökunum. */
const KAF = 0.45, VAKNA = 7

export interface Dagur { lur?: [number, number]; koffin?: number; stutt?: boolean }
export interface Punktur { t: number; s: number; sofandi: boolean; kof: number }
/** Hermir nokkra sólarhringa. Farið er í rúmið á sama tíma á hverju kvöldi og vaknað klukkan sjö, en svefninn kemur
 * ekki fyrr en þörfin nær mörkunum. Lúr tæmir hluta þörfarinnar og koffín felur hana. Hvert skref er 6 mínútur. */
export function hermaDaga(dagar: number, v: Dagur): Punktur[] {
  const dt = 0.1, u: Punktur[] = [], hatta = v.stutt ? 1 : 23
  let s = 0.3, sofandi = false, kof = 0
  for (let t = VAKNA; t < VAKNA + dagar * 24; t += dt) {
    const k = t % 24
    kof = v.koffin !== undefined && Math.abs(k - v.koffin) < dt / 2 ? 1 : kof * Math.exp(-dt * Math.LN2 / 4)
    const rumid = hatta > VAKNA ? k >= hatta || k < VAKNA : k >= hatta && k < VAKNA, lur = !!v.lur && k >= v.lur[0] && k < v.lur[1]
    if (sofandi) { if (Math.abs(k - VAKNA) < dt / 2 || !(rumid || lur)) sofandi = false }
    else if (lur) sofandi = true
    else if (rumid && s * (1 - KAF * kof) >= efri(k)) sofandi = true
    s = sofandi ? falla(s, dt) : risa(s, dt)
    u.push({ t: t - VAKNA, s, sofandi, kof })
  }
  return u
}
/** Svefnstundir hvers sólarhrings í hermuninni. */
export function svefntimi(p: Punktur[]) {
  const dt = 0.1, n = Math.round(p.length / 240), u = Array.from({ length: n }, () => 0)
  for (const q of p) if (q.sofandi) { const i = Math.min(n - 1, Math.floor(q.t / 24)); u[i] += dt }
  return u
}
/** Þörfin sem eftir situr við fótaferð hvern morgun. Hún sýnir hvort svefnskuld safnast upp. */
export function morgunthorf(p: Punktur[]) {
  const n = Math.round(p.length / 240), u: number[] = []
  for (let i = 0; i < n; i++) u.push(p[Math.min(p.length - 1, i * 240 + 239)].s)
  return u
}

/* ---------- Svefn og minni ---------- */
/** Endurspilun: hve mörg boð hafa farið úr drekanum yfir í börkinn. Fer aðeins fram í djúpsvefni. */
export const ENDUR = { fluttar: 0, af: 12 }
/** Hlutfall sem situr eftir eftir nótt eða dag, einfaldað eftir yfirliti Rasch og Born. */
export const MUNA = { svefn: 0.82, vaka: 0.58 }
