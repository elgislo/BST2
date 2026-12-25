/** Einfalt líkan af orkubúskap vöðva í hlaupi. Afl er mælt í mesta loftfirrta afli (1).
 * Hlutföll kerfanna, 4 : 2,5 : 1, og endingin, 8–10 s og 1,3–1,6 mín, eru úr Guyton 1033. Hraðinn fylgir afli í veldinu 0,4,
 * því fjórfalt afl gefur 1,75-faldan hraða (Guyton 1032). */
export const VA = 4.3
export const hradiAf = (P: number) => VA * Math.pow(Math.max(0, P), 0.4), aflAf = (v: number) => Math.pow(v / VA, 2.5)
export const VEGIR = [{ m: 100, n: '100 m', x: 1, v: 7.6 }, { m: 400, n: '400 m', x: 3, v: 6.2 }, { m: 1500, n: '1500 m', x: 12, v: 4.8 }, { m: 42195, n: 'Maraþon', x: 700, v: 3.6 }] as const
export interface Hlaup { t: number; s: number; v: number; vm: number; a: number; g: number; p: number; pcr: number; lac: number; gk: number; bud: [number, number, number]; o2: boolean; gangur: boolean; x: number; m: number; buinn: boolean; saga: number[][]; ts: number }
export const nyttHlaup = (): Hlaup => ({ t: 0, s: 0, v: 0, vm: 0, a: 0.05, g: 0, p: 0, pcr: 1, lac: 0, gk: 1, bud: [0, 0, 0], o2: true, gangur: false, x: 1, m: 100, buinn: false, saga: [[], [], []], ts: 0 })
export const HL = nyttHlaup()
const PCR = 34, LAC = 135, GLYK = 4500
/** Eitt tímaskref í sekúndum í hlaupinu sjálfu. */
export function skref(H: Hlaup, dt: number) {
  const D = H.gangur ? Math.min(4.05, aflAf(H.vm)) : 0.05, hamark = (H.o2 ? 1 : 0) * (H.gk > 0.01 ? 1 : 0.5)
  H.a += (Math.min(D, hamark) - H.a) * Math.min(1, dt / (D > H.a ? 24 : 9))
  const g = Math.max(0, Math.min(D - H.a, 1.75 * (1 - H.lac ** 6), H.gk > 0.01 ? 9 : 0)); H.g += (g - H.g) * Math.min(1, dt / 3.5)
  H.p = Math.max(0, Math.min(D - H.a - H.g, 4 * Math.min(1, H.pcr / 0.12)))
  const P = H.a + H.g + H.p; H.v += (hradiAf(P) - H.v) * Math.min(1, dt / 0.9); if (!H.gangur) H.v = 0
  H.pcr = Math.min(1, Math.max(0, H.pcr - (H.p * dt) / PCR + ((1 - H.pcr) * dt / 82) * Math.max(0, H.a > 0 ? Math.min(1, 1.15 - D) : 0) * (H.o2 ? 1 : 0)))
  H.lac = Math.min(1, Math.max(0, H.lac + (H.g * dt) / LAC - (Math.max(0, 1 - D) * H.lac * dt) / 700))
  const kol = H.gk > 0.01 ? Math.min(1, 0.2 + 0.66 * Math.min(1, D)) : 0; H.gk = Math.max(0, H.gk - ((H.a * kol + H.g * 5) * dt) / GLYK)
  if (H.gangur) { H.t += dt; H.s += H.v * dt; H.bud[0] += H.p * dt; H.bud[1] += H.g * dt; H.bud[2] += H.a * dt; if (H.s >= H.m) { H.t -= (H.s - H.m) / H.v; H.s = H.m; H.gangur = false; H.buinn = true } }
}
export const hlutar = (H: Hlaup) => { const s = H.bud[0] + H.bud[1] + H.bud[2] || 1; return H.bud.map((x) => x / s) as [number, number, number] }
export const klukka = (t: number) => (t >= 3600 ? `${Math.floor(t / 3600)}:${String(Math.floor((t % 3600) / 60)).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}` : t >= 60 ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}` : `${t.toFixed(1).replace('.', ',')} s`)
