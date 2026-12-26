/** Hermunin í Dul, án React svo dulprof.mjs geti keyrt hana í node: reipið á líffæri og leikurinn „Upp úr rúminu“.
 * Tölurnar eru valdar fyrir leikinn og eru ekki mælingar. */
const kl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))

// ---- Líffærin tíu. Gildið er frá -1 (sef vinnur) upp í 1 (drif vinnur). 0 er venjulegt tog beggja.
export type Org = 'auga' | 'munnvatn' | 'hjarta' | 'berkjur' | 'lifur' | 'magi' | 'bris' | 'merg' | 'bladra' | 'sviti'
export const ORG: Org[] = ['auga', 'munnvatn', 'hjarta', 'berkjur', 'lifur', 'magi', 'bris', 'bladra', 'merg', 'sviti']
/** Líffæri sem fá aðeins driftaugar. */
export const EINHLIDA: Org[] = ['merg', 'sviti']
/** Sá hluti af ástandi líkamans sem togið breytir. */
export interface Likamshluti { puls: number; kraftur: number; berkjur: number; dypt: number; ondun: number; kvidblod: number; melting: number; lifur: number; adr: number; ljosop: number; vodvablod: number }
const bl = (x: number, sef: number, mid: number, drif: number) => (x < 0 ? mid + (sef - mid) * -x : mid + (drif - mid) * x)
/** Hvernig líkaminn lítur út þegar hvert líffæri er togað svona langt. */
export function beita(A: Partial<Record<Org, number>>, L: Likamshluti) {
  const x = (o: Org) => kl(A[o] ?? 0, -1, 1)
  L.ljosop = bl(x('auga'), -0.36, 0.28, 1.05)
  L.puls = bl(x('hjarta'), 40, 72, 165); L.kraftur = bl(x('hjarta'), 0, 0.18, 1)
  L.berkjur = bl(x('berkjur'), -0.32, 0.3, 1); L.dypt = bl(x('berkjur'), 0.12, 0.35, 0.95); L.ondun = 14
  L.melting = bl(x('magi'), 1.5, 0.45, 0); L.kvidblod = bl(x('magi'), 1, 0.7, 0.08); L.vodvablod = 0.3
  L.lifur = Math.max(0, x('lifur')); L.adr = 0.8 * Math.max(0, x('merg'))
}

// ---- Reipið
export interface Tog { x: number; v: number; haldid: boolean; mark: number; klippt: { drif: boolean; sef: boolean }; einhlida: boolean }
export const nyttTog = (einhlida = false): Tog => ({ x: 0, v: 0, haldid: false, mark: 0, klippt: { drif: false, sef: false }, einhlida })
/** Hvar hnúturinn sest þegar enginn heldur í hann. Sé klippt á annað kerfið vinnur hitt. */
export const jafnvaegi = (s: Tog) => { const d = !s.klippt.drif, f = !s.klippt.sef && !s.einhlida; return s.einhlida ? (d ? 0 : -0.6) : d && f ? 0 : d ? 0.74 : f ? -0.74 : 0 }
/** Hve langt er hægt að toga til hvorrar hliðar. Þar sem ekkert reipi er kemst hnúturinn varla neitt. */
export const mork = (s: Tog): [number, number] => { const j = jafnvaegi(s); return [s.klippt.sef || s.einhlida ? Math.min(j, 0) - 0.08 : -1, s.klippt.drif ? Math.max(j, 0) + 0.08 : 1] }
export function skrefTog(s: Tog, dt: number) {
  const [a, b] = mork(s), T = s.haldid ? kl(s.mark, a, b) : jafnvaegi(s), k = s.haldid ? 380 : 46, d = s.haldid ? 34 : 6.4
  for (let r = dt; r > 1e-6; r -= 1 / 120) { const h = Math.min(r, 1 / 120); s.v += ((T - s.x) * k - s.v * d) * h; s.x = kl(s.x + s.v * h, -1.12, 1.12) }
}
/** Hve mikið munar um hitt kerfið þegar klippt er á annað þeirra, 0–1. Það sem vantar er 1. */
export const MUNAR: Partial<Record<Org, { drif?: number; sef?: number }>> = { munnvatn: { drif: 0.12 }, berkjur: { drif: 0.12 }, magi: { drif: 0.2 }, bladra: { drif: 0.1 }, lifur: { drif: 0.1, sef: 0.1 }, bris: { drif: 0.12, sef: 0.12 } }
/** Hvernig líffærið svarar reipinu. Hnúturinn getur sigið langt þótt líffærið breytist lítið, og fullt tog hefur full áhrif. */
export function svar(o: Org, s: Tog) {
  const j = jafnvaegi(s), m = s.klippt.drif && !s.klippt.sef ? MUNAR[o]?.drif : s.klippt.sef && !s.klippt.drif ? MUNAR[o]?.sef : undefined
  if (m === undefined || !j) return s.x
  const u = s.x / j, hamark = 1 / Math.abs(j)
  return j * (u <= 1 ? u * m : m + (hamark - m) * kl((u - 1) / (hamark - 1)))
}
/** Hve sterkt hvort kerfi sendir, 0–1. Hvorugt er nokkurn tíma alveg hljótt nema klippt sé á það. */
export const styrkur = (s: Tog) => ({ drif: s.klippt.drif ? 0 : kl(0.34 + 0.66 * s.x, 0.1), sef: s.klippt.sef || s.einhlida ? 0 : kl(0.34 - 0.66 * s.x, 0.1) })

// ---- Leikurinn: haltu blóðinu í höfðinu
export type Stelling = 'liggja' | 'sitja' | 'standa' | 'beygja'
export type Hvad = Stelling | 'bregda' | 'blod'
export interface Vidburdur { t: number; hvad: Hvad; texti: string }
export type Orsok = 'hemlad' | 'upp' | 'blod' | 'seint' | 'slakt' | 'lengi' | 'bregda' | 'nidur'
export interface Daemi { t: number; p: number; u: number }
export interface Leikur {
  t: number; dagur: number; rod: Vidburdur[]; naest: number; stelling: Stelling; fyrri: Stelling; /** Tími síðan stellingin breyttist. */ st: number
  /** Þrýstingurinn í höfðinu: 0 er mátulegt, -1 er við yfirlið, 1 er of hátt. */ p: number
  /** Staða hnútsins, -1 (sef) til 1 (drif). */ u: number; haldid: boolean; mark: number; /** Hjarta og æðar, sem svara misfljótt. */ h: number; a: number
  /** Skammvinnt högg af snöggri hreyfingu, bregðu eða blóði. */ hogg: number; /** Togið sem heilinn setur sjálfur í reipið. */ kippur: number
  svimi: number; hiti: number; lok: '' | 'vann' | 'tapadi'; hlid: 'lagt' | 'hatt' | ''; orsok: Orsok | null; graent: number; saga: Daemi[]; sagt: number; sidast: Hvad
}
/** Þrýstingur í höfðinu ef togið er óbreytt, og höggið þegar farið er í stellinguna. */
const HAED: Record<Stelling, number> = { liggja: 0.45, sitja: -0.1, standa: -1, beygja: 0.72 }
const HOGG: Record<string, number> = { 'liggja>sitja': -0.35, 'sitja>standa': -0.7, 'beygja>standa': -0.62, 'standa>beygja': 0.4, 'standa>sitja': 0.35, 'sitja>liggja': 0.3 }
export const G = 1.75
const E = (t: number, hvad: Hvad, texti: string): Vidburdur => ({ t, hvad, texti })
/** Morguninn. Tíminn er bilið frá atburðinum á undan og styttist eftir því sem líður. */
export function morgunn(dagur: number, r: () => number): Vidburdur[] {
  const M: Vidburdur[] = [
    E(3, 'sitja', 'Klukkan hringir'), E(4.4, 'standa', 'Á fætur'), E(4.8, 'beygja', 'Sokkur á gólfinu'), E(3.4, 'standa', 'Fann sokkinn'), E(3.6, 'sitja', 'Sest aftur'), E(3, 'standa', 'Kaffið!'),
    ...(r() < 0.5 ? [E(3.4, 'bregda', 'BÖÖ!'), E(3.6, 'beygja', 'Hinn sokkurinn'), E(2.4, 'standa', 'Upp aftur')] : [E(3.2, 'beygja', 'Hinn sokkurinn'), E(2.4, 'standa', 'Upp aftur'), E(3.2, 'bregda', 'BÖÖ!')]),
    E(3.4, 'blod', 'Skar sig í fingur'), E(4, 'beygja', 'Plástur á gólfinu'), E(2, 'standa', 'Upp aftur'), E(2.2, 'sitja', 'Sest'), E(1.8, 'standa', 'Og stendur'),
    r() < 0.5 ? E(2.4, 'bregda', 'BÖÖ!') : E(2.4, 'beygja', 'Lyklarnir'), E(2.6, 'standa', 'Af stað'), E(2.2, 'sitja', 'Bíddu'), E(1.8, 'liggja', 'Það er sunnudagur')]
  const k = Math.max(0.6, 0.95 - 0.09 * (dagur - 1)); let t = 0
  // Standi manneskjan þegar er ekkert að gera og þá fellur liðurinn út.
  let n: Hvad = 'liggja'; const u: Vidburdur[] = []
  for (const m of M) { t += m.t * k * (0.92 + 0.16 * r()); if (m.hvad === n) continue; u.push({ ...m, t }); if (m.hvad !== 'bregda' && m.hvad !== 'blod') n = m.hvad }
  return u
}
export const slembir = (f: number) => () => { f = (f * 1664525 + 1013904223) % 4294967296; return f / 4294967296 }
export const nyr = (dagur = 1, fra = 7): Leikur => ({ t: 0, dagur, rod: morgunn(dagur, slembir(fra)), naest: 0, stelling: 'liggja', fyrri: 'liggja', st: 9, p: 0.3, u: 0, haldid: false, mark: 0, h: 0, a: 0, hogg: 0, kippur: 0, svimi: 0, hiti: 0, lok: '', hlid: '', orsok: null, graent: 0, saga: [], sagt: 0, sidast: 'liggja' })
/** Togið sem þyrfti að halda til að þrýstingurinn verði mátulegur. */
export const rettTog = (s: Leikur) => kl(-(HAED[s.stelling] + s.hogg) / G, -1, 1)
export function skref(s: Leikur, dt: number) {
  if (s.lok) return
  s.t += dt; s.st += dt
  const n = s.rod[s.naest]
  if (n && s.t >= n.t) {
    s.naest++; s.sidast = n.hvad; const k = 1 + 0.08 * (s.dagur - 1)
    if (n.hvad === 'bregda') { s.hogg += 0.95 * k; s.kippur = 1 }
    else if (n.hvad === 'blod') { s.hogg -= 1 * k; s.kippur = -1 }
    else { s.hogg += (HOGG[`${s.stelling}>${n.hvad}`] ?? 0) * k; s.fyrri = s.stelling; s.stelling = n.hvad; s.st = 0 }
  }
  s.hogg *= Math.exp(-dt / 1.9); s.kippur *= Math.exp(-dt / 0.7)
  // Hnúturinn fylgir fingrinum, en þegar heilinn bregst sjálfur við kippir hann á móti.
  const m = kl((s.haldid ? s.mark : 0) + 0.55 * s.kippur, -1, 1); s.u += (m - s.u) * Math.min(1, dt / (s.haldid ? 0.07 : 0.32))
  s.h += (s.u - s.h) * Math.min(1, dt / 0.2); s.a += (s.u - s.a) * Math.min(1, dt / 0.5)
  const T = HAED[s.stelling] * kl(s.st / 0.8) + HAED[s.fyrri] * (1 - kl(s.st / 0.8)) + s.hogg + G * (0.45 * s.h + 0.55 * s.a)
  s.p += (T - s.p) * Math.min(1, dt / 0.24)
  const V = (x: number, y: number) => kl(x + (y > 1 ? 0.28 + 0.6 * (y - 1) : y < 0.9 ? -0.7 : -0.15) * dt)
  s.svimi = V(s.svimi, -s.p); s.hiti = V(s.hiti, s.p)
  if (Math.abs(s.p) < 0.5) s.graent += dt
  if (s.t >= s.sagt) { s.sagt += 0.2; s.saga.push({ t: s.t, p: s.p, u: s.u }) }
  if (s.svimi >= 1 || s.hiti >= 1) { s.lok = 'tapadi'; s.hlid = s.svimi >= 1 ? 'lagt' : 'hatt'; s.orsok = afHverju(s) }
  else if (s.naest >= s.rod.length && s.t > s.rod.at(-1)!.t + 2.4) s.lok = 'vann'
}
/** Hvað fór úrskeiðis? Lesið úr toginu síðustu sekúndurnar. */
function afHverju(s: Leikur): Orsok {
  const S = s.saga.filter((q) => q.t > s.t - 2.2), m = S.reduce((a, q) => a + q.u, 0) / Math.max(1, S.length), nu = s.saga.at(-1)?.u ?? 0
  if (s.hlid === 'lagt') return s.sidast === 'blod' ? 'blod' : m < -0.3 ? 'hemlad' : m < 0.12 && nu < 0.4 ? 'upp' : nu > 0.4 && m < 0.45 ? 'seint' : 'slakt'
  return s.sidast === 'bregda' ? 'bregda' : m > 0.15 ? 'lengi' : 'nidur'
}
