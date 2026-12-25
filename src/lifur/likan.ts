/** Einfalt líkan af vinnu lifrarinnar. Tölurnar eru valdar til leiks og kennslu, ekki mælingar. */
export type Adgerd = 'geyma' | 'losa' | 'thvag' | 'gall' | 'kupffer' | 'afeitra'
export type Endir = 'sykurfall' | 'ammoniak' | 'syking' | null
export const SYKUR: [number, number] = [0.8, 1.3], HAMARK = 0.5

/* ---------- Leikurinn ---------- */
export const L = {
  glu: 1, gly: 0.6, nh: 0.15, bili: 0.2, bakt: 0.05, lyf: 0, orka: 1,
  inn: { glu: 0, nh: 0, bakt: 0, lyf: 0, bili: 0 }, eydsla: 0, endir: null as Endir,
  /** Hvenær hverri aðgerð var beitt síðast, fyrir agnirnar í senunni. */
  skot: { geyma: [], losa: [], thvag: [], gall: [], kupffer: [], afeitra: [] } as Record<Adgerd, number[]>, t: 0,
}
export function nullaL() { Object.assign(L, { glu: 1, gly: 0.6, nh: 0.15, bili: 0.2, bakt: 0.05, lyf: 0, orka: 1, inn: { glu: 0, nh: 0, bakt: 0, lyf: 0, bili: 0 }, eydsla: 0, endir: null, t: 0 }); for (const k in L.skot) L.skot[k as Adgerd] = [] }
/** Óhreinindi í blóði: bakteríur og lyf saman. */
export const ohreint = () => Math.min(1, L.bakt + L.lyf)
export const ILagi = () => [L.glu > SYKUR[0] && L.glu < SYKUR[1], L.nh < HAMARK, L.bili < HAMARK, ohreint() < HAMARK]
/** Hver aðgerð kostar orku. Skilar false ef hún er ekki til eða ekkert er að gera. */
export function beita(a: Adgerd): boolean {
  const kostar = a === 'thvag' || a === 'afeitra' ? 0.17 : 0.13
  if (L.orka < kostar) return false
  if (a === 'geyma') { if (L.gly >= 1) return false; const m = Math.min(0.13, L.glu, 1 - L.gly); L.glu -= m; L.gly += m }
  if (a === 'losa') { if (L.gly > 0.02) { const m = Math.min(0.13, L.gly); L.gly -= m; L.glu += m } else { L.glu += 0.07; L.nh = Math.min(1, L.nh + 0.045) } }   // nýmyndun úr amínósýrum skilur eftir ammóníak
  if (a === 'thvag') L.nh = Math.max(0, L.nh - 0.2)
  if (a === 'gall') L.bili = Math.max(0, L.bili - 0.2)
  if (a === 'kupffer') L.bakt = Math.max(0, L.bakt - 0.24)
  if (a === 'afeitra') L.lyf = Math.max(0, L.lyf - 0.2)
  L.orka -= kostar; L.skot[a].push(L.t); if (L.skot[a].length > 6) L.skot[a].shift()
  return true
}
export function tifL(dt: number, thungi: number) {
  const I = L.inn; L.t += dt
  L.orka = Math.min(1, L.orka + dt * 0.34)
  L.glu = Math.max(0, Math.min(2.2, L.glu + dt * (0.13 * I.glu - 0.02 - 0.1 * L.eydsla)))
  L.nh = Math.min(1, L.nh + dt * (0.014 + 0.1 * I.nh) * thungi); L.bili = Math.min(1, L.bili + dt * (0.016 + 0.07 * I.bili) * thungi)
  L.bakt = Math.min(1, L.bakt + dt * (0.006 + 0.1 * I.bakt) * thungi); L.lyf = Math.min(1, L.lyf + dt * 0.1 * I.lyf * thungi)
  for (const k of ['glu', 'nh', 'bakt', 'lyf', 'bili'] as const) I[k] = Math.max(0, I[k] - dt / 5)
  L.eydsla = Math.max(0, L.eydsla - dt / 6)
  L.endir = L.glu < 0.35 ? 'sykurfall' : L.nh >= 1 ? 'ammoniak' : L.bakt >= 0.98 ? 'syking' : null
}
export interface Vidburdur { n: string; x: string; f: () => void }
export const VIDBURDIR: Vidburdur[] = [
  { n: 'Kolvetnarík máltíð', x: 'Glúkósi streymir inn um portæðina', f: () => { L.inn.glu = 1.1 } },
  { n: 'Kjötmáltíð', x: 'Amínósýrur skilja eftir ammóníak', f: () => { L.inn.nh = 1.1; L.inn.glu = 0.2 } },
  { n: 'Sprettur', x: 'Vöðvarnir gleypa glúkósann', f: () => { L.eydsla = 1 } },
  { n: 'Næturfasta', x: 'Enginn matur kemur inn', f: () => { L.eydsla = 0.75 } },
  { n: 'Veisla', x: 'Áfengi og lyf í blóðinu', f: () => { L.inn.lyf = 1.2; L.inn.glu = 0.35 } },
  { n: 'Bakteríur úr ristli', x: 'Þær berast með portæðarblóðinu', f: () => { L.inn.bakt = 1.2 } },
  { n: 'Mörg gömul blóðkorn', x: 'Meira bilirúbín en venjulega', f: () => { L.inn.bili = 1.2 } },
]

/* ---------- Vöruhúsið: sólarhringar á sekúndum ---------- */
export const W = { klst: 0, glu: 1, gly: 0.55, ket: 0.03, thvag: 0.2, matur: 0, protein: 0, hlaup: 0, nysmid: 0.1, geymt: 0, losad: 0, fra: 0, saga: [] as [number, number, number, number][] }
export function nullaW() { Object.assign(W, { klst: 0, glu: 1, gly: 0.55, ket: 0.03, thvag: 0.2, matur: 0, protein: 0, hlaup: 0, nysmid: 0.1, geymt: 0, losad: 0, fra: 4, saga: [] }) }
/** dt í klukkustundum. */
export function tifW(dt: number) {
  W.klst += dt; W.fra += dt
  const inn = Math.min(W.matur, dt * 0.55); W.matur -= inn; const pr = Math.min(W.protein, dt * 0.3); W.protein -= pr; W.hlaup = Math.max(0, W.hlaup - dt)
  if (inn > 0) W.fra = 0
  const notkun = dt * (0.09 + (W.hlaup > 0 ? 0.28 : 0)) * (1 - 0.45 * Math.min(1, W.ket * 1.2))
  W.glu += inn - notkun - Math.max(0, W.glu - 1.3) * Math.min(1, dt * 0.5)   // það sem er langt umfram verður að fitu
  // Lifrin jafnar muninn: geymir umfram, losar þegar vantar. Þegar glýkógenið klárast tekur nýmyndun við.
  const umfram = Math.max(0, W.glu - 1.05), vantar = Math.max(0, 0.97 - W.glu), g = Math.min(umfram * 0.75, (1 - W.gly) * 0.7, dt * 0.5), l = Math.min(vantar, W.gly * dt * 0.42)
  W.gly = Math.max(0, Math.min(1, W.gly + g * 0.95 - l * 0.95)); W.glu += l - g * 0.9
  const ny = Math.min(Math.max(0, 0.95 - W.glu), dt * 0.075 * (0.35 + 0.65 * (1 - W.gly))); W.glu += ny
  const k = Math.min(1, dt * 1.5); W.geymt += (g / dt - W.geymt) * k; W.losad += (l / dt - W.losad) * k; W.nysmid += (ny / dt - W.nysmid) * k
  W.thvag += (0.18 + (pr / dt) * 2.2 + (ny / dt) * 3.2 - W.thvag) * Math.min(1, dt * 0.6)
  const kmark = W.gly < 0.15 && W.fra > 12 ? Math.min(1, (W.fra - 12) / 60) : 0.03; W.ket += (kmark - W.ket) * Math.min(1, dt * (kmark > W.ket ? 0.08 : 0.35))
  W.saga.push([W.glu, W.gly, W.ket, W.thvag]); if (W.saga.length > 300) W.saga.shift()
}
