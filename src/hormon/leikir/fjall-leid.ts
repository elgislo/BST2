import * as THREE from 'three'
import { BUDIR, type Fjall } from './fjall-likan'

/** Fjallið er keila með hryggjum og stígurinn sikksakkar upp framhliðina. Allt er reiknað hér svo landið, garpurinn og geiturnar standi á sama stað. */
export const TINDUR = 8.5, FOTUR = 0.5
const TX = 0.2, TZ = -0.4, RAD = 8.2, N = 440, BREIDD = BUDIR[BUDIR.length - 1] - BUDIR[0]
const mjuk = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
const rAf = (y: number) => RAD * (1 - (Math.max(0, y) / TINDUR) ** 0.72)
const tala = (x: number, z: number) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s) }
const sudi = (x: number, z: number) => { const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (tala(i, j) * (1 - u) + tala(i + 1, j) * u) * (1 - v) + (tala(i, j + 1) * (1 - u) + tala(i + 1, j + 1) * u) * v }
const hryggir = (x: number, z: number) => { let s = 0, a = 0.55, f = 0.55; for (let i = 0; i < 5; i++) { s += a * (1 - Math.abs(2 * sudi(x * f + i * 7.3, z * f - i * 3.1) - 1)); a *= 0.5; f *= 2.05 } return s }

const BEYGJUR: [hlutfall: number, x: number][] = [[0, -1.5], [0.09, 1.9], [0.19, -1.7], [0.294, 1.75], [0.4, -1.6], [0.5, 1.45], [0.588, -1.25], [0.71, 1.15], [0.824, -0.75], [0.92, 0.62], [1, TX]]
export const STIGUR: THREE.Vector3[] = []
for (let i = 0; i <= N; i++) {
  const u = i / N; let k = 0; while (k < BEYGJUR.length - 2 && BEYGJUR[k + 1][0] < u) k++
  const [a, x0] = BEYGJUR[k], [b, x1] = BEYGJUR[k + 1], t = (u - a) / (b - a), x = x0 + (x1 - x0) * (0.45 * t + 0.55 * (0.5 - 0.5 * Math.cos(Math.PI * t)))
  const y = FOTUR + (TINDUR - FOTUR) * u, r = rAf(y), dx = (x - TX) * 0.8
  STIGUR.push(new THREE.Vector3(x, y, TZ + Math.sqrt(Math.max(0, r * r - dx * dx))))
}
export function stadur(h: number, o = new THREE.Vector3()) { const u = ((h - BUDIR[0]) / BREIDD) * N, i = Math.min(N - 1, Math.max(0, Math.floor(u))); return o.copy(STIGUR[i]).lerp(STIGUR[i + 1], Math.min(1, Math.max(0, u - i))) }
/** Stefnan upp stíginn, 1 til hægri og −1 til vinstri. */
export function stefna(h: number) { const i = Math.min(N - 6, Math.max(0, Math.floor(((h - BUDIR[0]) / BREIDD) * N))); return THREE.MathUtils.clamp((STIGUR[i + 5].x - STIGUR[i].x) * 12, -1, 1) }
export const BUDASTADIR = BUDIR.map((h) => stadur(h))

/** Hæð landsins. Við stíginn er það sléttað svo hægt sé að ganga þar og búðirnar standi á palli. */
export function land(x: number, z: number): { y: number; stigur: number } {
  const r = Math.hypot((x - TX) * 0.8, z - TZ), aftur = z < TZ ? 0.94 : 1
  let y = TINDUR * Math.max(0, 1 - (r * aftur) / RAD) ** 1.389
  y = Math.max(y, 5.6 * Math.max(0, 1 - Math.hypot((x + 8.6) * 0.8, z + 4.6) / 6.6) ** 1.35, 6.5 * Math.max(0, 1 - Math.hypot((x - 9.4) * 0.8, z + 6.2) / 7.4) ** 1.35)
  let d = 9, py = 0
  for (let i = 0; i <= N; i += 2) { const p = STIGUR[i], e = Math.hypot(p.x - x, (p.z - z) * 1.05); if (e < d) { d = e; py = p.y } }
  const s = d
  for (const b of BUDASTADIR.slice(0, 4)) { const e = Math.max(0, Math.hypot(b.x + Math.sign(b.x) * 0.45 - x, b.z - 0.05 - z) - 0.42); if (e < d) { d = e; py = b.y } }
  y += (hryggir(x, z) - 0.62) * (0.5 + y * 0.2) * mjuk(0.25, 1.3, d) + (sudi(x * 5, z * 5) - 0.5) * 0.09 * mjuk(0.15, 0.5, d)
  const w = 1 - mjuk(0.17, 0.5, d)
  return { y: y * (1 - w) + (py - 0.015) * w, stigur: 1 - mjuk(0.09, 0.24, s) }
}

/** Allt sem senurnar deila og breytist í hverjum ramma. React sér þetta ekki. */
export interface Leikstada {
  F: Fjall; /** Sekúndur síðan leiknum lauk. */ lokT: number
  epo: { x: number; y: number; tx: number; ty: number; vx: number; vy: number; virkt: boolean; pulsar: number }
  garpur: THREE.Vector3; hofud: THREE.Vector3; mjodm: THREE.Vector3; /** Höfuð geitarinnar sem fær húfuna. */ hufa: THREE.Vector3; /** Tími síðan húfan fauk, −1 ef hún er á sínum stað. */ hufuT: number
  /** Slagtími hjartans, 0 til 1, og hve mikið blóðið þenst í hverju slagi. */ slag: number; puls: number; hristir: number; stormur: number; atvik: Fjall['atvik']
}
export const nystada = (F: Fjall): Leikstada => ({ F, lokT: 0, epo: { x: 0.42, y: 0.5, tx: 0.42, ty: 0.5, vx: 0, vy: 0, virkt: false, pulsar: 0 }, garpur: new THREE.Vector3(), hofud: new THREE.Vector3(), mjodm: new THREE.Vector3(), hufa: new THREE.Vector3(), hufuT: -1, slag: 0, puls: 0, hristir: 0, stormur: 0, atvik: [] })

/** Hvernig skjánum er skipt á milli fjallsins og linsunnar með mergnum, í punktum. lp og gp eru punktar á hverja einingu. */
export interface Utlit { simi: boolean; w: number; h: number; lx: number; ly: number; lp: number; gx: number; gy: number; gp: number; my: number }
/** Ytri stærð linsunnar með beinrammanum. */
export const LB = 1.46, LH = 1.13
export function utlit(w: number, h: number): Utlit {
  if (w < 760) {
    const nedst = h - 138, lp = Math.min((w - 78) / LB, ((nedst - 64) * 0.42) / LH), topp = nedst - lp * LH - 54
    return { simi: true, w, h, lx: w - 22 - (lp * LB) / 2, ly: nedst - (lp * LH) / 2, lp, gx: w * 0.5, gy: 64 + (topp - 64) * 0.72, gp: Math.min(84, Math.max(54, (topp - 64) / 4.2)), my: 64 + (topp - 64) / 2 }
  }
  const lp = Math.min((w * 0.36) / LB, (h * 0.5) / LH), lx = w - 18 - lp * (0.115 + LB / 2), haegri = lx - (lp * LB) / 2 - 80, vinstri = Math.min(390, w * 0.31)
  return { simi: false, w, h, lx, ly: h - 88 - (lp * LH) / 2, lp, gx: (vinstri + haegri) / 2 + 10, gy: h * 0.62, gp: Math.min(128, h * 0.138), my: h * 0.5 }
}
