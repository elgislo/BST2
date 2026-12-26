/** Hermunin í Fjallinu, án React. Lengd er í einingum mergsins (hæð 1, breidd 2 × HALF), tími í sekúndum og DAGUR sekúndur eru einn dagur á fjallinu.
 *  Úr bókum: ný rauðkorn skila sér eftir um 5 daga (Gu 416), rauðkorn lifa um 120 daga (Tortora 338), blóðkornaskil 40 til 45% og hækka í um 60% í þunnu lofti (Gu 529),
 *  súrefnismettun eftir hæð (Gu 527, 528, tafla 43-1) og seigjan rýkur upp við 60 til 70% (Gu 165). Hraði, þrek og stærð hverrar frumu eru valin fyrir leikinn. */
export const DAGUR = 1.7, LOKADAGUR = 44, HALF = 0.66, THROSKI = 5, SEINT = 6.6
export const BUDIR = [3000, 4000, 5000, 5800, 6400]
/** Hver ung fruma skiptir sér tvisvar og verður að fjórum rauðkornum. Hvert þeirra stendur fyrir ótal korn. */
const KORN = 0.25, EDLILEGT = 45
/** Þroskastig þar sem fruman skiptir sér, og þar sem kjarninn fer. */
export const SKIPTI = [0.2, 0.42], KJARNI = 0.72
/** Yfir þessu fer blóðið að silast og hjartað að streða. */
export const SIROP = 63

export interface Fruma { id: number; x: number; y: number; vx: number; vy: number; /** Þroski 0 til 1. */ m: number; bjargad: boolean; /** Sekúndur sem ósnert fruma á eftir. */ lif: number; yta: number; skipt: number; kjarni: boolean; /** Sekúndur síðan hún fæddist, var snert og smaug af stað út. */ a: number; s: number; ut: number; daud: number; f: number }
export type Fasi = 'bid' | 'budir' | 'ganga' | 'rennur' | 'sigur' | 'thunnt' | 'sirop' | 'timi'
export type Atvik = { t: 'bjarga' | 'skipt' | 'kjarni' | 'ut' | 'daud'; x: number; y: number; id: number } | { t: 'hufa' | 'budir' | 'afstad' | 'lok' }
export interface Fjall {
  fasi: Fasi; t: number; haed: number; /** Síðustu búðir sem hann náði. */ bud: number; hct: number; threk: number; hufa: boolean; frumur: Fruma[]; atvik: Atvik[]
  naest: number; nid: number; fra: number; rt: number; saga: { d: number; hct: number; h: number }[]; bjorg: number[]; fyrstaUt: number; misst: number; slembi: () => number
}
const mjuk = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
const klemma = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
/** Mulberry32, svo prófin gefi alltaf sömu útkomu. */
export const teningur = (s: number) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

const TAFLA = [[0, 97], [3048, 90], [6096, 73], [9144, 24]]
/** Súrefnismettun í slagæðablóði hjá óvönum, % eftir hæð í metrum. */
export function mettun(h: number) { const i = h < 3048 ? 0 : h < 6096 ? 1 : 2, [a, x] = TAFLA[i], [b, y] = TAFLA[i + 1]; return x + ((h - a) / (b - a)) * (y - x) }
/** Hve vel blóðið rennur. Fram undir 57% skiptir seigjan litlu í leiknum en svo fer hún að telja. */
export const flaedi = (hct: number) => 1 - 0.78 * mjuk(57, 70, hct)
/** Súrefni sem kemst til vöðvanna, miðað við sjávarmál. */
export const burdur = (hct: number, h: number) => (hct / EDLILEGT) * (mettun(h) / 97) * flaedi(hct)
/** Gönguhraði, 0 til 1. */
export const kraftur = (hct: number, h: number) => klemma((burdur(hct, h) - 0.78) / 0.17)
/** Blóðkornaskil sem duga til að komast sæmilega í búðir n. */
export const tharf = (n: number) => { const h = BUDIR[Math.min(n, BUDIR.length - 1)]; return (0.88 * EDLILEGT * 97) / mettun(h) }
export const dagur = (F: Fjall) => F.t / DAGUR
export const lokid = (F: Fjall) => F.fasi === 'sigur' || F.fasi === 'thunnt' || F.fasi === 'sirop' || F.fasi === 'timi'
/** Blóðkornaskil sem eru enn á leiðinni úr mergnum. */
export const aLeidinni = (F: Fjall) => F.frumur.reduce((s, f) => s + (f.bjargad && !f.daud ? KORN * 2 ** (2 - f.skipt) : 0), 0)

export function nytt(fra = Math.floor(Math.random() * 1e9)): Fjall {
  const F: Fjall = { fasi: 'bid', t: 0, haed: BUDIR[0], bud: 0, hct: EDLILEGT, threk: 1, hufa: true, frumur: [], atvik: [], naest: 2.4, nid: 1, fra: 0, rt: 0, saga: [{ d: 0, hct: EDLILEGT, h: BUDIR[0] }], bjorg: [], fyrstaUt: -1, misst: 0, slembi: teningur(fra) }
  for (const [x, y] of [[-0.2, 0.78], [0.02, 0.84], [0.24, 0.77]]) F.frumur.push(ny(F, x, y))
  return F
}
const ny = (F: Fjall, x: number, y: number): Fruma => ({ id: F.nid++, x, y, vx: 0, vy: 0, m: 0, bjargad: false, lif: 4.6, yta: 0, skipt: 0, kjarni: true, a: 0, s: -1, ut: 0, daud: 0, f: F.slembi() })

/** EPO strýkur yfir svæði með geisla r. Ungar frumur bjargast og þær sem eru lagðar af stað flýta sér. Skilar fjölda sem bjargaðist. */
export function snerta(F: Fjall, x: number, y: number, r: number, vx = 0, vy = 0) {
  if (lokid(F)) return 0
  let n = 0
  for (const f of F.frumur) {
    if (f.daud || f.ut || Math.hypot(f.x - x, f.y - y) > r + 0.055) continue
    if (!f.bjargad) { f.bjargad = true; f.s = 0; n++; F.bjorg.push(dagur(F)); F.atvik.push({ t: 'bjarga', x: f.x, y: f.y, id: f.id }) }
    f.yta = 1.6; f.vx += klemma(vx * 0.12, -0.5, 0.5); f.vy += klemma(vy * 0.08, -0.35, 0.2)
  }
  if (n && F.fasi === 'bid') F.fasi = 'budir'
  return n
}
export function leggjaAf(F: Fjall) { if (F.fasi !== 'budir' && F.fasi !== 'bid') return false; F.fasi = 'ganga'; F.atvik.push({ t: 'afstad' }); return true }

export function skref(F: Fjall, dt: number) {
  if (lokid(F)) return
  mergur(F, dt)
  if (F.fasi === 'bid') return
  const d0 = dagur(F), dd = dt / DAGUR
  F.t += dt
  F.hct = Math.max(12, F.hct - (F.hct * dd) / 120)
  const k = kraftur(F.hct, F.haed), sir = klemma((F.hct - SIROP) / 5), mark = BUDIR[F.bud + 1]
  if (F.fasi === 'ganga') {
    F.haed = Math.min(mark, F.haed + 152 * k * dd)
    F.threk = klemma(F.threk + (k < 0.35 ? -0.3 * (1 - k / 0.35) : 0.06) * dd - 0.3 * sir * dd)
    if (F.haed >= mark) { F.bud++; if (F.bud === BUDIR.length - 1) return enda(F, 'sigur'); F.fasi = 'budir'; F.atvik.push({ t: 'budir' }) }
  } else if (F.fasi === 'budir') F.threk = klemma(F.threk + (sir > 0 ? -0.3 * sir : 0.2) * dd)
  else if (F.fasi === 'rennur') {
    F.rt += dt; F.haed = F.fra + (BUDIR[F.bud] - F.fra) * mjuk(0.5, 2.6, F.rt)
    if (F.rt > 2.9) { F.haed = BUDIR[F.bud]; F.fasi = 'budir'; F.threk = 0.75 }
  }
  if (F.threk <= 0) {
    if (sir > 0) return enda(F, 'sirop')
    if (!F.hufa) return enda(F, 'thunnt')
    F.hufa = false; F.fasi = 'rennur'; F.fra = F.haed; F.rt = 0; F.threk = 0.01; F.atvik.push({ t: 'hufa' })
  }
  if (Math.floor(dagur(F) * 2) > Math.floor(d0 * 2)) F.saga.push({ d: dagur(F), hct: F.hct, h: F.haed })
  if (dagur(F) >= LOKADAGUR) enda(F, F.hct < 50 ? 'thunnt' : 'timi')
}
function enda(F: Fjall, u: Fasi) { F.fasi = u; F.fra = F.haed; F.saga.push({ d: dagur(F), hct: F.hct, h: F.haed }); F.atvik.push({ t: 'lok' }) }

function mergur(F: Fjall, dt: number) {
  const R = F.slembi, bid = F.fasi === 'bid'
  if (!bid && (F.naest -= dt) <= 0) {
    // Ungu frumurnar koma tvær eða þrjár saman undan stofnfrumunum við beinið.
    const n = R() < 0.5 ? 3 : 2, x0 = (R() * 2 - 1) * (HALF - 0.24)
    for (let i = 0; i < n; i++) F.frumur.push(ny(F, x0 + (i - (n - 1) / 2) * 0.17, 0.98 + R() * 0.05))
    F.naest = 2.35 + R() * 1
  }
  const nyjar: Fruma[] = []
  for (const f of F.frumur) {
    f.a += dt
    if (f.daud) { f.daud += dt; continue }
    if (f.ut) { f.ut += dt; if (f.ut >= 0.55 && f.m < 2) { f.m = 2; F.hct += KORN; if (F.fyrstaUt < 0) F.fyrstaUt = dagur(F); F.atvik.push({ t: 'ut', x: f.x, y: f.y, id: f.id }) } continue }
    const demp = Math.exp(-dt * 3.2); f.vx *= demp; f.vy *= demp
    let ty = 0.8 + 0.05 * Math.sin(f.f * 6.28)
    if (!f.bjargad) { if (!bid && (f.lif -= dt) <= 0) { f.daud = dt; F.misst++; F.atvik.push({ t: 'daud', x: f.x, y: f.y, id: f.id }); continue } }
    else {
      f.s += dt; f.yta = Math.max(0, f.yta - dt)
      if (!bid) f.m += dt / DAGUR / (f.yta > 0 ? THROSKI : SEINT)
      ty = 0.8 - 0.55 * Math.min(1, f.m)
      if (f.skipt < 2 && f.m >= SKIPTI[f.skipt]) { f.skipt++; const v = 0.32 - 0.08 * f.skipt; nyjar.push({ ...f, id: F.nid++, x: f.x + 0.02, vx: v, f: R(), a: 0 }); f.x -= 0.02; f.vx = -v; f.a = 0; F.atvik.push({ t: 'skipt', x: f.x, y: f.y, id: f.id }) }
      if (f.kjarni && f.m >= KJARNI) { f.kjarni = false; F.atvik.push({ t: 'kjarni', x: f.x, y: f.y, id: f.id }) }
      if (f.m >= 1) { f.ut = dt; continue }
    }
    f.vy += (ty - f.y) * dt * 9; f.vx += 0.05 * Math.sin(f.a * 1.3 + f.f * 9) * dt
    for (const g of F.frumur) {
      if (g === f || g.daud || g.ut) continue
      const dx = f.x - g.x, dy = f.y - g.y, d = Math.hypot(dx, dy) || 0.001, r = geisli(f) + geisli(g) + 0.012
      if (d < r) { const k = ((r - d) / d) * dt * 26; f.vx += dx * k; f.vy += dy * k * 0.5 }
    }
    f.x += f.vx * dt; f.y += f.vy * dt
    const b = HALF - 0.09; if (Math.abs(f.x) > b) { f.x = Math.sign(f.x) * b; f.vx *= -0.4 }
    f.y = Math.min(0.99, f.y)
  }
  F.frumur.push(...nyjar)
  F.frumur = F.frumur.filter((f) => f.daud < 1.1 && f.ut < 0.9)
}
/** Frumurnar minnka við hverja skiptingu. */
export const geisli = (f: Fruma) => [0.084, 0.07, 0.056][f.skipt] * (f.kjarni ? 1 : 0.94)
