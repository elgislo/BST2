/** Hermunin í Flóttanum, án React svo flottaprof.mjs geti keyrt hana í node. Tölurnar eru valdar fyrir leikinn og eru ekki mælingar. */
export type Lif = 'hjarta' | 'berkjur' | 'aedar' | 'melting' | 'lifur' | 'mergur'
export const ROD: Lif[] = ['hjarta', 'aedar', 'lifur', 'berkjur', 'melting', 'mergur']
/** sla: hver smellur sendir eina hrinu. halda: boðin streyma á meðan haldið er. hlada: halda, og sleppa til að losa. */
export const HAND: Record<Lif, 'sla' | 'halda' | 'hlada'> = { hjarta: 'sla', lifur: 'sla', berkjur: 'sla', aedar: 'halda', melting: 'halda', mergur: 'hlada' }
/** Hve sterk ein hrina er (sla) eða hve hratt áhrifin aukast á sekúndu (halda), og hve lengi þau endast. */
const STYRK: Record<Lif, number> = { hjarta: 0.24, berkjur: 0.34, lifur: 0.38, aedar: 0.85, melting: 1, mergur: 0 }
const ENDIST: Record<Lif, number> = { hjarta: 9, berkjur: 6, lifur: 7, aedar: 11, melting: 16, mergur: 1 }
/** Áhrif adrenalíns á hvert líffæri. Berkjurnar fá fáar taugar og opnast því aðallega fyrir því. */
const ADR = { hjarta: 0.6, berkjur: 1, lifur: 0.5, aedar: 0.22, melting: 0.22 }, TAUG = { hjarta: 1, berkjur: 0.4, lifur: 1, aedar: 1, melting: 1 }
export const BOD_T = 0.42, FERD_T = 1.7

export const LEID = 330, BREKKA: [number, number] = [118, 172], GIRDING = 212, SPRETTUR: [number, number] = [240, 312]
export type Orsok = 'loft' | 'hjarta' | 'aedar' | 'melting' | 'orka'
export interface Bod { l: Lif; t: number; m: number }
export interface Sekunda { t: number; h: number; a: number; l: number; b: number; m: number; A: number; bil: number }
export interface Leikur {
  t: number; x: number; hundur: number; v: number; vh: number; lok: '' | 'vann' | 'tapadi'; orsok: Orsok | null
  /** Taugaáhrifin ein og sér, 0–1. */ n: Record<Exclude<Lif, 'mergur'>, number>
  /** Heildaráhrif, taug og adrenalín saman, 0–1. */ e: Record<Exclude<Lif, 'mergur'>, number>
  adr: number; /** Adrenalín á leið með blóðinu. */ ferd: { t: number; m: number }[]; birgdir: number; hledsla: number
  halda: Partial<Record<Lif, boolean>>; tifa: Partial<Record<Lif, number>>; bod: Bod[]
  /** Kreatínfosfat og súrefni sem er fyrir í vöðvunum. Það dugar fyrstu sekúndurnar. */ fordi: number
  sur: number; ork: number; blod: number; stadbundid: number; kraftur: number; hras: number; stokk: number; stokkinn: boolean
  /** Hve vel hver þörf er uppfyllt, 0–1. */ f: { loft: number; blod: number; orka: number }
  vantar: Record<Orsok, number>; saga: Sekunda[]; fyrst: Partial<Record<Lif, number>>; fjoldi: Partial<Record<Lif, number>>; naest: number; minnst: number
}
export const nyr = (): Leikur => ({
  t: 0, x: 0, hundur: -14, v: 4, vh: 5, lok: '', orsok: null, n: { hjarta: 0, berkjur: 0, lifur: 0, aedar: 0, melting: 0 }, e: { hjarta: 0, berkjur: 0, lifur: 0, aedar: 0, melting: 0 },
  adr: 0, ferd: [], birgdir: 1, hledsla: 0, halda: {}, tifa: {}, bod: [], fordi: 1, sur: 0.9, ork: 0.6, blod: 0.2, stadbundid: 0.2, kraftur: 0.8, hras: 0, stokk: 0, stokkinn: false,
  f: { loft: 1, blod: 1, orka: 1 }, vantar: { loft: 0, hjarta: 0, aedar: 0, melting: 0, orka: 0 }, saga: [], fyrst: {}, fjoldi: {}, naest: 0, minnst: 99,
})
const kl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mj = (a: number, b: number, x: number) => { const k = kl((x - a) / (b - a)); return k * k * (3 - 2 * k) }
/** Hve mikið reynir á í brekkunni. */
export const halli = (x: number) => mj(BREKKA[0] - 6, BREKKA[0] + 8, x) * (1 - mj(BREKKA[1] - 8, BREKKA[1] + 6, x))
export const sprettur = (x: number) => mj(SPRETTUR[0], SPRETTUR[0] + 12, x) * (1 - mj(SPRETTUR[1] - 8, SPRETTUR[1], x))
const skra = (s: Leikur, l: Lif) => { s.fyrst[l] ??= s.t; s.fjoldi[l] = (s.fjoldi[l] ?? 0) + 1 }

/** Fingur fer niður á taug. */
export function nidur(s: Leikur, l: Lif) {
  if (s.lok || s.halda[l]) return
  if (HAND[l] === 'sla') { skra(s, l); s.bod.push({ l, t: 0, m: STYRK[l] }) } else { s.halda[l] = true; s.tifa[l] = 9; if (HAND[l] === 'halda') skra(s, l); else s.hledsla = 0 }
}
/** Fingrinum er sleppt. Þá fer adrenalínið af stað, sama hve mikið var komið. */
export function upp(s: Leikur, l: Lif) {
  if (!s.halda[l]) return
  s.halda[l] = false
  if (l === 'mergur') { if (s.hledsla > 0.06 && !s.lok) { skra(s, l); s.bod.push({ l, t: 0, m: s.hledsla }); s.birgdir -= s.hledsla } s.hledsla = 0 }
}
export function skref(s: Leikur, dt: number) {
  if (s.lok) return
  s.t += dt
  // Boðin fara eftir tauginni og virka fyrst þegar þau koma á leiðarenda.
  for (const l of ['aedar', 'melting'] as const) if (s.halda[l]) { s.tifa[l] = (s.tifa[l] ?? 0) + dt; if (s.tifa[l]! > 0.17) { s.bod.push({ l, t: 0, m: STYRK[l] * 0.17 }); s.tifa[l] = 0 } }
  if (s.halda.mergur) s.hledsla = Math.min(s.birgdir, s.hledsla + dt / 1.05); else s.birgdir = Math.min(1, s.birgdir + dt / 15)
  for (const b of s.bod) { b.t += dt; if (b.t >= BOD_T) { if (b.l === 'mergur') s.ferd.push({ t: 0, m: b.m }); else s.n[b.l] = Math.min(1, s.n[b.l] + b.m) } }
  s.bod = s.bod.filter((b) => b.t < BOD_T)
  for (const f of s.ferd) { f.t += dt; if (f.t >= FERD_T) s.adr = Math.min(1, s.adr + f.m) }
  s.ferd = s.ferd.filter((f) => f.t < FERD_T)
  s.adr *= Math.exp(-dt / 35)
  for (const l of Object.keys(s.n) as Exclude<Lif, 'mergur'>[]) { s.n[l] *= Math.exp(-dt / ENDIST[l]); const m = kl(s.n[l] * TAUG[l] + s.adr * ADR[l]); s.e[l] += (m - s.e[l]) * Math.min(1, dt / 0.25) }
  const e = s.e, thorf = 1 + 0.24 * halli(s.x)
  // Vinnandi vöðvar víkka eigin slagæðlinga með efnum sem þeir losa sjálfir. Það þarf enga taug.
  s.stadbundid += (1 - s.stadbundid) * Math.min(1, dt / 3)
  const ut = 0.38 + 0.62 * e.hjarta, hlutur = 0.34 + 0.46 * e.aedar + 0.2 * e.melting
  s.blod += (ut * hlutur * (0.55 + 0.45 * s.stadbundid) - s.blod) * Math.min(1, dt / 0.6)
  s.sur = kl(s.sur + (0.32 + 0.66 * e.berkjur - 0.84 * s.kraftur * thorf) * 0.14 * dt)
  s.ork = kl(s.ork + (0.115 * e.lifur - 0.046 * s.kraftur * thorf) * dt)
  s.fordi = Math.max(0, s.fordi - dt / 10)
  s.f = { loft: mj(0, 0.32, s.sur), blod: kl(s.blod / (0.78 * thorf)), orka: mj(0, 0.22, s.ork) }
  const lagst = Math.min(s.f.loft, s.f.blod, s.f.orka), mark = Math.max(0.36 + 0.64 * lagst, mj(0, 0.35, s.fordi))
  s.kraftur += (mark - s.kraftur) * Math.min(1, dt / (mark > s.kraftur ? 0.9 : 1.2))
  s.hras = Math.max(0, s.hras - dt); s.stokk = Math.max(0, s.stokk - dt)
  if (!s.stokkinn && s.x > GIRDING - 3) { s.stokkinn = true; if (s.f.blod < 0.78 || s.kraftur < 0.72) s.hras = 1.5; else s.stokk = 0.85 }
  const v = 6.95 * s.kraftur * (1 - 0.13 * halli(s.x)) * (s.hras ? 0.42 : 1)
  s.v += (v - s.v) * Math.min(1, dt / 0.3); s.x += s.v * dt
  const bil = s.x - s.hundur, vh = (6.12 + 0.6 * sprettur(s.x)) * (1 - 0.1 * halli(s.hundur)) + 0.24 * Math.max(0, bil - 8) - 1.1 * (1 - mj(0, 7, bil))
  s.vh += (vh - s.vh) * Math.min(1, dt / 0.8); s.hundur += s.vh * dt; s.minnst = Math.min(s.minnst, bil)
  // Hvað vantaði mest síðustu sekúndurnar? Það skýrir tapið.
  const V = { loft: 1 - s.f.loft, orka: 1 - s.f.orka, hjarta: 0, aedar: 0, melting: 0 }, bd = 1 - s.f.blod, h = 0.62 * (1 - e.hjarta) / ut, a = 0.46 * (1 - e.aedar) / hlutur, m = 0.2 * (1 - e.melting) / hlutur, sum = h + a + m + 1e-6
  V.hjarta = bd * Math.min(1, h / Math.max(h, a, m, 1e-6)) * (h / sum > 0.2 ? 1 : 0.5); V.aedar = bd * Math.min(1, a / Math.max(h, a, m, 1e-6)); V.melting = bd * Math.min(1, m / Math.max(h, a, m, 1e-6))
  for (const k of Object.keys(V) as Orsok[]) s.vantar[k] += (V[k] - s.vantar[k]) * Math.min(1, dt / 2.5)
  if (s.t >= s.naest) { s.naest += 0.25; s.saga.push({ t: s.t, h: e.hjarta, a: e.aedar, l: e.lifur, b: e.berkjur, m: e.melting, A: s.adr, bil }) }
  if (s.x >= LEID) s.lok = 'vann'
  else if (bil <= 0) { s.lok = 'tapadi'; s.orsok = (Object.keys(s.vantar) as Orsok[]).reduce((p, k) => (s.vantar[k] > s.vantar[p] ? k : p)) }
}
/** Það sem hrjáir hlauparann mest núna, eða null ef allt gengur. */
export function vandi(s: Leikur): Orsok | null {
  // Loft og orka vara við áður en birgðirnar klárast svo tími sé til að bregðast við.
  const blod = s.f.blod, loft = mj(0.08, 0.62, s.sur), orka = mj(0.05, 0.46, s.ork), m = Math.min(loft, blod, orka)
  if (m > 0.8) return null
  if (m === loft) return 'loft'
  if (m === orka) return 'orka'
  const v = s.vantar; return v.aedar >= v.hjarta && v.aedar >= v.melting ? 'aedar' : v.hjarta >= v.melting ? 'hjarta' : 'melting'
}
