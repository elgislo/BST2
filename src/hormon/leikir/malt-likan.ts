/** Hermunin í Máltíðinni, án React. Tími í sekúndum, rúmmál í einingum sem eru valdar fyrir leikinn.
 *  Úr bókum: G-frumur í portvarðarhluta magans losa gastrín við prótein og þan og sýra hemur losunina (Gu 758, 778, 779; Tortora 479, 480).
 *  Gastrín örvar ECL-frumur, histamín örvar parietal frumur og þær einar mynda saltsýru (Gu 779). Pepsín virkar við pH 1,8 til 3,5 og ekki yfir 5 (Gu 778).
 *  Vökvi fer auðveldlega um portvörðinn en fastar agnir bíða þar til þær eru orðnar næstum fljótandi (Gu 767). Skeifugörn undir pH 3,5 til 4 stöðvar frekari tæmingu (Gu 767, 768).
 *  Sekretín losnar þegar pH er undir 4,5 til 5,0 og eykst mikið að pH 3,0 (Gu 782). Bíkarbónat bregst við sýru og pH safans er um 8,0 (Gu 782, 783).
 *  CCK losnar við fitu, dregur gallblöðruna saman, slakar á hringvöðva Oddi, losar brisensím og hægir á magatæmingu (Gu 758, 768, 783, 785).
 *  Gall sundrar fitu í smáar agnir og lípasi vinnur á yfirborði þeirra við pH 7 til 8 (Gu 783, 785). Án galls tapast allt að 40% fitunnar og án brissafa allt að 60% (Gu 785, 801).
 *  Sár myndast þegar sýra nær í vegg skeifugarnar (Gu 783, 800). Hraði, stærðir og tölur eru valin fyrir leikinn. */
export const N = 40, PAPILLA = 0.3, CAP = 2.3, TIMI_MAX = 130, LEKI_MAX = 0.36
export const klemma = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const mjuk = (a: number, b: number, x: number) => { const k = klemma((x - a) / (b - a)); return k * k * (3 - 2 * k) }
/** Sýrustig úr styrk sýru: 0 er hlutlaust, 1 er pH 1. */
export const phAf = (a: number) => klemma(7 - 6 * a, 1, 8.2)

export interface Rettur { id: 'supa' | 'lamb' | 'is'; nafn: string; lysing: string; vol: number; fast: number; prot: number; fita: number; mat: number; litur: string }
export const RETTIR: Rettur[] = [
  { id: 'supa', nafn: 'Súpa', lysing: 'Þunn og fljótandi. Hún rennur hratt úr maganum.', vol: 0.85, fast: 0.08, prot: 0.15, fita: 0.04, mat: 0.12, litur: '#ff8a3c' },
  { id: 'lamb', nafn: 'Lambakjöt', lysing: 'Prótein og fita. Kjötið þarf sýru til að bráðna.', vol: 1.15, fast: 0.72, prot: 1, fita: 0.5, mat: 0.15, litur: '#9c4a34' },
  { id: 'is', nafn: 'Ís', lysing: 'Mestmegnis fita og bráðnar strax. Mikið gall þarf.', vol: 0.75, fast: 0.1, prot: 0.2, fita: 0.55, mat: 0.12, litur: '#ffe9c9' },
]
/** Hvenær hver réttur kemur. */
export const KOMA = [1.2, 22, 43]

export interface Inn { gastrin: number | null; sprey: number | null; kreista: boolean; portur: boolean }
export const ENGIN: Inn = { gastrin: null, sprey: null, kreista: false, portur: false }
export interface Fita { id: number; s: number; x: number; z: number; mass: number; agna: boolean; f: number }
export type Atvik =
  | { t: 'mat'; i: number } | { t: 'g'; k: number; q: number } | { t: 'kirtill'; q: number } | { t: 'sar'; i: number } | { t: 'fitaut'; s: number; mass: number; agna: boolean }
  | { t: 'sundra'; s: number } | { t: 'melt'; s: number } | { t: 'ut'; dv: number } | { t: 'lok' }
export type Orsok = 'sigur' | 'sar' | 'fita' | 'magi' | 'fastur'
export interface Pakki { t: number; q: number; k: number }
export interface Mal {
  t: number; fasi: 'leikur' | 'lok'; orsok: Orsok | null; inn: Inn; atvik: Atvik[]; slembi: () => number
  komid: number
  // maginn
  S: number; C: number; a: number; fita: number; prot: number; g: number[]; pakkar: Pakki[]; gl: number; of: number; hald: number
  // skeifugörnin
  V: number[]; Ma: number[]; B: number[]; E: number[]; vorn: number[]; dmg: number[]; globs: Fita[]; nid: number
  sec: number; cck: number; gb: number; leki: number; fitaAcc: number; stopp: number
  // tölfræði
  saga: { t: number; phM: number; phS: number; fita: number }[]; saga0: number; minPhM: number; maxDmg: number; mesti: number; fitaIn: number; fitaMelt: number
}
export const teningur = (s: number) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
const nul = () => new Array<number>(N).fill(0)

export function nytt(fra = Math.floor(Math.random() * 1e9)): Mal {
  return {
    t: 0, fasi: 'leikur', orsok: null, inn: ENGIN, atvik: [], slembi: teningur(fra), komid: 0,
    S: 0, C: 0.08, a: 0.42, fita: 0, prot: 0, g: [1, 1, 1, 1], pakkar: [], gl: 0, of: 0, hald: 0,
    V: nul(), Ma: nul(), B: nul(), E: nul(), vorn: nul(), dmg: nul(), globs: [], nid: 1, sec: 0, cck: 0, gb: 0.85, leki: 0, fitaAcc: 0, stopp: 0,
    saga: [], saga0: 0, minPhM: 8, maxDmg: 0, mesti: 0, fitaIn: 0, fitaMelt: 0,
  }
}

export const rum = (M: Mal) => M.S + M.C
export const phM = (M: Mal) => phAf(M.a)
export const styrkur = (M: Mal, i: number) => (M.V[i] > 1e-3 ? M.Ma[i] / M.V[i] : 0)
export const phD = (M: Mal, i: number) => phAf(styrkur(M, i))
export const fitaIGorn = (M: Mal) => M.globs.reduce((s, g) => s + g.mass, 0)
/** Hve mikið er eftir í leiknum. */
export const eftir = (M: Mal) => rum(M) + M.V.reduce((s, v) => s + v, 0) * 0.25 + fitaIGorn(M) * 2
/** Hvaða G-fruma á að hlýða: örvun frá próteini og þani, hemlun frá sýru. */
export const orvun = (M: Mal) => klemma(0.2 + 0.85 * klemma(M.prot / (rum(M) + 0.3)) + 0.35 * (rum(M) / CAP))
export const hemlun = (M: Mal) => klemma((phM(M) - 2.0) / 1.2)
const E0 = 0.1, FLAEDI = 2.2, PULS = 2.6
/** Portvarðarpumpan (Gu 767): maginn skilar mauki í skömmtum. Meðaltalið er 1. */
export const puls = (t: number) => 5.2 * Math.max(0, Math.sin((2 * Math.PI * t) / PULS)) ** 1.5

function koma(M: Mal, i: number) {
  const r = RETTIR[i], f = r.vol * r.fast, v = r.vol - f, ru = rum(M)
  M.a = (M.a * ru + r.mat * r.vol) / (ru + r.vol); M.S += f; M.C += v; M.fita += r.fita; M.prot += r.prot * r.vol; M.fitaIn += r.fita; M.komid = i + 1
  M.atvik.push({ t: 'mat', i })
}

/** Eitt skref. Skilar M.fasi === 'lok' þegar leiknum er lokið. */
export function skref(M: Mal, dt: number) {
  if (M.fasi === 'lok') return
  const I = M.inn, ru0 = rum(M)
  M.t += dt
  if (M.komid < RETTIR.length && M.t >= KOMA[M.komid]) koma(M, M.komid)

  // G-frumurnar: hlaðast af próteini og þani og losa gastrín þegar haldið er á þeim, ef sýran leyfir
  const orv = orvun(M), hem = hemlun(M)
  for (let k = 0; k < 4; k++) {
    M.g[k] = Math.min(1, M.g[k] + 0.3 * orv * dt)
    if (I.gastrin === k && M.g[k] > 0.02 && hem > 0.02) { const q = Math.min(M.g[k], 1.1 * dt) * hem; M.g[k] = Math.max(0, M.g[k] - q / hem); M.pakkar.push({ t: 0, q, k }); M.gl += q; M.atvik.push({ t: 'g', k, q }) }
  }
  M.gl *= Math.exp(-dt / 7)
  for (let j = M.pakkar.length - 1; j >= 0; j--) {
    const p = M.pakkar[j]; p.t += dt
    if (p.t >= 1.1) { M.pakkar.splice(j, 1); M.a = Math.min(0.97, M.a + (0.17 * p.q) / Math.max(0.9, ru0)); M.atvik.push({ t: 'kirtill', q: p.q }) }
  }

  // maginn: kjötið bráðnar í sýru, prótein halda pH uppi, vökvinn fer út um portvörðinn
  const ph = phM(M)
  if (M.S > 0) { const d = Math.min(M.S, 0.16 * M.S * klemma((4.3 - ph) / 2.3) * dt + 0.004 * dt * klemma((4.3 - ph) / 2.3)); M.S -= d; M.C += d }
  if (ru0 > 0.02) M.a = Math.max(0, M.a - (M.a - 0.1) * 0.032 * (M.S / ru0) * dt)
  M.prot = Math.max(0, M.prot - 0.02 * M.prot * dt)
  const bulb = Math.max(styrkur(M, 0), styrkur(M, 1), styrkur(M, 2), styrkur(M, 3)), retl = 1 - 0.88 * mjuk(0.5, 0.72, bulb), pl = 1 - 0.9 * klemma(M.V[0] / 0.2 - 0.4, 0, 1)
  // CCK hægir á tæmingunni og mest þegar fita finnst (Gu 758, 768)
  const e = E0 * puls(M.t) * (0.55 + 0.9 * Math.min(M.gl, 1)) * retl * pl * (I.portur ? Math.max(0.04, 1 - 0.96 * (0.3 + 0.7 * M.cck)) : 1)
  if (M.C > 0) {
    const dv = Math.min(M.C, e * dt), ru = rum(M)
    if (dv > 0) {
      const fo = M.fita * (dv / Math.max(ru, dv)); M.fita -= fo; M.C -= dv; M.prot -= M.prot * (dv / Math.max(ru, dv))
      M.Ma[0] += dv * M.a; M.V[0] += dv; M.fitaAcc += fo; M.atvik.push({ t: 'ut', dv })
      while (M.fitaAcc >= 0.1) { M.fitaAcc -= 0.1; M.globs.push({ id: M.nid++, s: 0.01, x: M.slembi() * 2 - 1, z: M.slembi(), mass: 0.1, agna: false, f: M.slembi() }) }
    }
  }
  if (rum(M) < 0.01 && M.komid >= RETTIR.length && M.fita > 0) { M.fitaAcc += M.fita; M.fita = 0 }
  M.of = rum(M) > CAP ? M.of + dt : Math.max(0, M.of - dt)

  // skeifugörnin: allt rennur áfram með sama hraða
  const fr = FLAEDI * dt
  for (const A of [M.V, M.Ma, M.B, M.E, M.vorn]) {
    let bera = 0
    for (let i = 0; i < N; i++) { const f = A === M.vorn ? 0 : A[i] * Math.min(1, fr); A[i] += bera - f; bera = f }
  }
  for (let i = 0; i < N; i++) { M.vorn[i] = Math.max(0, M.vorn[i] - 0.1 * dt) }
  // blöndun við nágranna
  const dif = (A: number[], k: number) => { const c = A.slice(); for (let i = 0; i < N; i++) { const l = c[Math.max(0, i - 1)], r = c[Math.min(N - 1, i + 1)]; A[i] += k * dt * (l + r - 2 * c[i]) } }
  dif(M.B, 1.2); dif(M.E, 1.2)
  for (let i = 0; i < N; i++) { M.B[i] *= 1 - 0.07 * dt; M.E[i] *= 1 - 0.07 * dt; if (M.Ma[i] < -0.2 * M.V[i]) M.Ma[i] = -0.2 * M.V[i] }

  // sekretín: losnar þegar sýra kemur í skeifugörnina
  let amax = 0
  for (let i = 0; i < N; i++) if (M.V[i] > 0.004) amax = Math.max(amax, styrkur(M, i))
  M.sec += (klemma((amax - 0.33) / 0.34, 0, 1.15) - M.sec) * (1 - Math.exp(-dt / 0.8))
  if (I.sprey !== null) {
    const c = I.sprey * N, st = 0.62 * M.sec
    for (let i = 0; i < N; i++) {
      const g = Math.exp(-((i + 0.5 - c) ** 2) / (2 * 2.3 * 2.3)); if (g < 0.02) continue
      if (M.V[i] > 1e-3) M.Ma[i] -= st * g * dt * M.V[i]
      M.vorn[i] = Math.min(1, M.vorn[i] + 1.3 * st * g * dt)
    }
  }
  // fitan skynjast og CCK stjórnar gallblöðrunni og brisinu
  const fe = fitaIGorn(M)
  M.cck += (klemma(fe / 0.3) - M.cck) * (1 - Math.exp(-dt / 0.9))
  M.gb = Math.min(1, M.gb + 0.035 * dt)
  if (I.kreista && M.gb > 0) {
    const q = Math.min(M.gb, 0.15 * (0.12 + 0.88 * M.cck) * dt), ip = Math.round(PAPILLA * N)
    M.gb -= q; M.B[ip] += q * 9; M.E[ip] += q * 30
  }
  // fitan: stór kúla verður að smáum ögnum í galli og lípasi vinnur á ögnunum við hlutlaust pH
  for (let j = M.globs.length - 1; j >= 0; j--) {
    const g = M.globs[j]; g.s += (FLAEDI / N) * dt * (0.9 + 0.2 * g.f)
    if (g.s >= 1) { M.leki += g.mass; M.atvik.push({ t: 'fitaut', s: 1, mass: g.mass, agna: g.agna }); M.globs.splice(j, 1); continue }
    const i = Math.min(N - 1, Math.floor(g.s * N))
    if (!g.agna) {
      if (M.slembi() < 3.2 * Math.min(M.B[i], 1.4) * dt) {
        M.globs.splice(j, 1); M.atvik.push({ t: 'sundra', s: g.s })
        for (let k = 0; k < 3; k++) M.globs.push({ id: M.nid++, s: g.s + (k - 1) * 0.012, x: klemma(g.x + (M.slembi() - 0.5) * 0.7, -1, 1), z: klemma(g.z + (M.slembi() - 0.5) * 0.5), mass: g.mass / 3, agna: true, f: M.slembi() })
      }
    } else if (M.slembi() < 2 * Math.min(M.E[i], 1.4) * klemma((phD(M, i) - 4.2) / 2) * dt) { M.fitaMelt += g.mass; M.globs.splice(j, 1); M.atvik.push({ t: 'melt', s: g.s }) }
  }

  // veggurinn: sýra brennir, bíkarbónat og slím verja
  for (let i = 0; i < N; i++) {
    const a = styrkur(M, i), skjol = Math.max(M.vorn[i], i < 5 ? 0.3 : 0)
    if (M.V[i] > 0.004 && a > 0.4) M.dmg[i] += 0.22 * (a - 0.4) * (1 - skjol) * Math.min(1, M.V[i] / 0.02) * dt
    else if (M.dmg[i] < 1 && a < 0.3) M.dmg[i] = Math.max(0, M.dmg[i] - 0.012 * dt)
    if (M.dmg[i] >= 1 && M.dmg[i] < 1.5) { M.dmg[i] = 1.5; M.atvik.push({ t: 'sar', i }) }
  }
  M.maxDmg = Math.max(...M.dmg.map((d) => Math.min(1, d))); M.minPhM = Math.min(M.minPhM, ...(M.V.map((v, i) => (v > 0.004 ? phD(M, i) : 8))))
  M.mesti = Math.max(M.mesti, M.maxDmg)

  if (M.t - M.saga0 >= 0.5) { M.saga0 = M.t; let m = 8; for (let i = 0; i < N; i++) if (M.V[i] > 0.004) m = Math.min(m, phD(M, i)); M.saga.push({ t: M.t, phM: phM(M), phS: m, fita: fitaIGorn(M) }) }

  const lok = (o: Orsok) => { M.fasi = 'lok'; M.orsok = o; M.atvik.push({ t: 'lok' }) }
  if (M.dmg.some((d) => d >= 1)) return lok('sar')
  if (M.leki >= LEKI_MAX) return lok('fita')
  if (M.of > 4) return lok('magi')
  M.stopp = M.komid >= RETTIR.length && M.S > 0.08 && M.V.reduce((a, v) => a + v, 0) < 0.05 && !M.globs.length ? M.stopp + dt : 0
  if (M.stopp > 16) return lok('fastur')
  if (M.komid >= RETTIR.length && eftir(M) < 0.08) return lok('sigur')
  if (M.t > TIMI_MAX) return lok(M.S > 0.1 ? 'fastur' : 'sigur')
}

/** Stjörnur eftir því hve vel tókst til: lítil sýra á veggnum og ekkert sem slapp. */
export function stjornur(M: Mal) { if (M.orsok !== 'sigur') return 0; return M.mesti < 0.3 && M.leki < 0.05 ? 3 : M.mesti < 0.65 && M.leki < 0.15 ? 2 : 1 }
