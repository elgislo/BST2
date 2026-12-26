import * as THREE from 'three'
import { ATBURDIR, LENGD, nyHond, type Atburdur, type Eydi, type Hond, type Hvad } from './eydi-likan'

/** Leiðin yfir sandinn. Landið, garpurinn, úlfaldinn og það sem er við veginn reikna stöðuna hér svo allt standi á sama stað. */
export const GANGUR = 0.82
const STOPP = new Set<Hvad>(['vin', 'bill', 'supa', 'hnetur'])
export const stoppar = (h: Hvad) => STOPP.has(h)
const mjuk = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
/** Hve langt garpurinn er kominn eftir t sekúndur. Hann stoppar þar sem hann drekkur, gefur blóð eða borðar. */
export function vegur(t: number, rod: Atburdur[]) { let s = t; for (const e of rod) if (STOPP.has(e.hvad)) s -= Math.min(ATBURDIR[e.hvad].l, Math.max(0, t - e.t)); return s * GANGUR }
const tala = (x: number, z: number) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s) }
const sudi = (x: number, z: number) => { const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (tala(i, j) * (1 - u) + tala(i + 1, j) * u) * (1 - v) + (tala(i, j + 1) * (1 - u) + tala(i + 1, j + 1) * u) * v }
/** Sandalda með aflíðandi áveðurshlið og brattri hlémegin. Toppurinn er ávalur, annars verður hann tenntur í netinu. */
const alda = (s: number) => { const u = s - Math.floor(s); return 0.5 - 0.5 * Math.cos(Math.PI * (u < 0.66 ? u / 0.66 : 1 + (u - 0.66) / 0.34)) }

export interface Heimur { rod: Atburdur[]; /** x-staður hvers atviks. */ stadir: { hvad: Hvad; x: number }[]; endir: number; haed: (x: number, z: number) => number }
export function heimur(F: Eydi): Heimur {
  const rod = F.rod, stadir = rod.map((e) => ({ hvad: e.hvad, x: vegur(e.t + (STOPP.has(e.hvad) ? 0 : ATBURDIR[e.hvad].l * 0.5), rod) })), xb = stadir.filter((s) => s.hvad === 'brekka').map((s) => s.x)
  const endir = vegur(LENGD, rod), haed = (x: number, z: number) => {
    let p = 0.26 * Math.sin(x * 0.24 + 0.6) + 0.1 * Math.sin(x * 0.63)
    for (const b of xb) p += 1.55 * Math.exp(-(((x - b - 0.6) / 2.3) ** 2)) * Math.exp(-((z / 7) ** 2))
    const f = mjuk(1.1, 6, Math.abs(z + 0.9)), n = sudi(x * 0.11, z * 0.16) * 1.3, fjar = mjuk(-15, -25, z), aftur = z < 0 ? 0.7 + Math.min(2.6, -z * 0.12) : 0.32
    let d = 9; for (const s of stadir) if (s.hvad !== 'brekka' && s.hvad !== 'stormur') d = Math.min(d, Math.hypot(x - s.x - 1, (z + 1.7) * 0.9))
    d = Math.min(d, Math.hypot((x - endir - 3) * 0.6, (z + 2.5) * 0.6))
    return p + f * aftur * (alda(x * 0.085 - z * 0.07 + n) * (1 - fjar) * 1.35 + fjar * (0.55 + 0.4 * Math.sin(x * 0.16 + 1)) - 0.3) * mjuk(1.6, 4.4, d) + 0.05 * sudi(x * 1.3, z * 1.3) * f - (z > 0 ? 0.1 * z : 0)
  }
  return { rod, stadir, endir, haed }
}

/** Hvernig skjánum er skipt, í punktum. lh er hæð linsunnar og B breidd hennar miðað við hæðina. gp eru punktar á einingu í landinu. */
export interface Utlit { simi: boolean; w: number; h: number; lx: number; ly: number; lh: number; B: number; gx: number; gy: number; gp: number; /** Áttavitinn: vinstra horn og stærð. */ ax: number; ay: number; as: number; /** Leiðin efst. */ rx: number; ry: number; rb: number }
export function utlit(w: number, h: number): Utlit {
  if (w < 760) {
    const nedst = h - 138, lh = Math.min(340, h * 0.4), topp = nedst - lh, as = Math.min(128, (topp - 104) * 0.5)
    return { simi: true, w, h, lx: w / 2, ly: nedst - lh / 2 - 4, lh, B: (w - 36) / lh, gx: w * 0.69, gy: topp - 26, gp: Math.min(118, (topp - 110) / 1.85), ax: 10, ay: topp - as - 12, as, rx: 14, ry: 66, rb: w - 28 }
  }
  const vinstri = Math.min(410, w * 0.31 + 36), lh = Math.min(h * 0.47, (w - vinstri - 24) * 0.44), B = Math.min(1.62, (w - vinstri - 24 - 180) / lh), lb = lh * B, as = Math.min(240, w - vinstri - 40 - lb - 20), topp = h - 84 - lh
  return { simi: false, w, h, lx: w - 42 - lb / 2, ly: h - 84 - lh / 2, lh, B, gx: (vinstri + w) / 2 + 10, gy: topp - 30, gp: Math.min(172, (topp - 96) / 1.75), ax: w - 42 - lb - 30 - as, ay: h - 84 - as, as, rx: vinstri + 20, ry: 84, rb: w - vinstri - 50 }
}

/** Allt sem senurnar deila og breytist í hverjum ramma. React sér þetta ekki. */
export interface Leikstada { F: Eydi; H: Hond; K: Heimur; lokT: number; garpur: THREE.Vector3; hofud: THREE.Vector3; hristir: number; stormur: number; /** Slagið sem hjartað fékk síðast, 1 og niður í 0. */ kreist: number; atvik: Eydi['atvik']; /** Lyklar sem er haldið niðri. */ vindur: boolean }
export const nystada = (F: Eydi): Leikstada => ({ F, H: nyHond(), K: heimur(F), lokT: 0, garpur: new THREE.Vector3(), hofud: new THREE.Vector3(), hristir: 0, stormur: 0, kreist: 0, atvik: [], vindur: false })
export const atburdurNuna = (F: Eydi) => F.rod.find((e) => e.gert > 0 && e.gert < 1)?.hvad ?? null
