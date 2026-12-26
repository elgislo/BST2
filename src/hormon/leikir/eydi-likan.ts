/** Hermunin í „Eyðimörkinni“, án React. Hún á tvær tölur sem hreyfast óháð hvor annarri:
 *  thett er hve þétt blóðið er (osmólstyrkur) og magn er hve mikið rúmmálið er. Báðar eru 0 þegar allt er í lagi og leiknum lýkur við ±1.
 *  ADH stýrir aðallega þéttninni. Aldósterón og ANP stýra aðallega rúmmálinu, því vatnið eltir saltið (Gu 356, 376, 925).
 *  Hraðarnir eru valdir svo gangan taki rúma mínútu en röð og munur fylgja bókinni: göngin koma á augabragði og fara aftur (5 til 10 mínútur, Gu 905),
 *  dælan byrjar ekki fyrr en löngu eftir að hún er pöntuð (um 45 mínútur) og endist (klukkustundir, Gu 927). */
export const LENGD = 74, N_GONG = 8, N_DAELUR = 5, GRAENT = 0.45
/** Hæð hlutanna í linsunni, 0 neðst og 1 efst. Breiddin er líka 0 til 1. */
export const VEGGUR = 0.745, KJARNI = { u: 0.33, v: 0.415, r: 0.13 }, HJARTA = { v: 0.2, r: 0.165 }
/** Hjartað situr úti við hægri kantinn, hversu breið sem linsan er. */
export const hjartaU = (asp: number) => 1 - (HJARTA.r + 0.04) / asp
export const DAELU_U = [0.09, 0.2, 0.33, 0.46, 0.58], raufU = (i: number) => 0.075 + (0.85 * i) / (N_GONG - 1)
export const SMIDI = 8, ENDING = 25, GONG_LIF = 9.5, MEST_GRIP = 3
const HRINGIR = 1.2

export type Hvad = 'vin' | 'bill' | 'supa' | 'hnetur' | 'brekka' | 'stormur'
/** x er breytingin á rúmmálinu, y á þéttninni og l hve margar sekúndur hún tekur. */
export const ATBURDIR: Record<Hvad, { n: string; skeyti: string; x: number; y: number; l: number }> = {
  vin: { n: 'Vin', skeyti: 'Vatn: blóðið þynnist', x: 0.2, y: -0.85, l: 3.4 },
  bill: { n: 'Blóðbankinn', skeyti: 'Þú gafst blóð: rúmmálið minnkar', x: -0.45, y: 0, l: 3.4 },
  supa: { n: 'Súputjald', skeyti: 'Súpa: rúmmálið eykst', x: 0.82, y: 0, l: 3.4 },
  hnetur: { n: 'Salthnetur', skeyti: 'Salt: þéttara og meira', x: 0.42, y: 0.42, l: 3 },
  brekka: { n: 'Sandalda', skeyti: 'Sviti: þéttara og minna', x: -0.18, y: 0.36, l: 7 },
  stormur: { n: 'Sandstormur', skeyti: 'Þurr vindur: blóðið þéttist', x: -0.06, y: 0.36, l: 7.5 },
}
export interface Atburdur { hvad: Hvad; t: number; /** Hve mikið er búið að gerast, 0 til 1. */ gert: number }
export interface Blodra { i: number; /** Heimastaður inni í frumunni. */ u0: number; v0: number; u: number; v: number; a: 'inni' | 'grip' | 'upp' | 'vegg' | 'nidur'; /** Sekúndur í þessu ástandi. */ s: number; /** Það sem er eftir í veggnum. */ lif: number }
export interface Daela { i: number; /** Sekúndur þar til hún er tilbúin. */ bid: number; lif: number; s: number }
export type Fasi = 'bid' | 'ganga' | 'sigur' | 'tap'
export type Orsok = 'thett' | 'thunnt' | 'litid' | 'mikid'
export type Rad = 'upp' | 'nidur' | 'kjarni' | 'hjarta'
export type Atvik = { t: 'gong' | 'inn' | 'pontun' | 'daela' | 'anp' | 'tomt' | 'fullt' | 'byrjar' | 'lok'; i?: number; hvad?: Hvad }
export interface Eydi {
  t: number; dagur: number; fasi: Fasi; orsok: Orsok | null
  magn: number; thett: number; /** Hreyfing á sekúndu, jöfnuð út, fyrir örvarnar. */ vm: number; vt: number
  blodrur: Blodra[]; daelur: Daela[]; /** Hve langt er í næstu pöntun, 0 til 1. */ hladid: number; snun: number; /** Hve hratt kjarninn snýst núna. */ snuV: number
  anp: number; hvild: number; rod: Atburdur[]; graent: number; notad: { gong: number; daelur: number; anp: number }
  saga: { t: number; m: number; th: number; g: number; d: number; a: number }[]; atvik: Atvik[]; R: () => number
}
export const teningur = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
export const klemma = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))

/** Fyrsti dagurinn kennir eitt í einu: fyrst göngin, svo dæluna og loks hjartað. Seinna er röðin tilviljun. */
const FYRSTA: Hvad[] = ['vin', 'bill', 'supa', 'hnetur', 'stormur']
function radaDegi(d: number, R: () => number): Atburdur[] {
  const T = d === 1 ? [13, 24, 37, 48, 58] : [10, 19.5, 29, 38.5, 48, 58]
  let u: Hvad[] = FYRSTA
  if (d > 1) { u = ['vin', 'bill', 'supa', 'hnetur', 'stormur', 'brekka']; for (let i = u.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [u[i], u[j]] = [u[j], u[i]] } }
  return T.map((t, i) => ({ hvad: u[i], t, gert: 0 }))
}
export function nytt(dagur = 1, fra = Math.floor(Math.random() * 1e9)): Eydi {
  const R = teningur(fra)
  return {
    t: 0, dagur, fasi: 'bid', orsok: null, magn: 0, thett: 0, vm: 0, vt: 0, daelur: [], hladid: 0, snun: 0, snuV: 0, anp: 0, hvild: 0, graent: 0, notad: { gong: 0, daelur: 0, anp: 0 }, saga: [], atvik: [], R, rod: radaDegi(dagur, R),
    blodrur: Array.from({ length: N_GONG }, (_, i) => { const u0 = klemma(raufU(i) + (R() - 0.5) * 0.05, 0.07, 0.93), v0 = 0.585 + (i % 2) * 0.055 + R() * 0.02; return { i, u0, v0, u: u0, v: v0, a: 'inni' as const, s: 0, lif: 0 } }),
  }
}
export const lokid = (F: Eydi) => F.fasi === 'sigur' || F.fasi === 'tap'
export const hluti = (F: Eydi) => klemma(F.t / LENGD)
/** Hitinn er mestur um miðjan dag. */
export const hiti = (F: Eydi) => (0.72 + 0.48 * Math.sin(Math.PI * hluti(F))) * (0.94 + 0.13 * Math.min(4, F.dagur - 1))
export const gong = (F: Eydi) => F.blodrur.reduce((n, b) => n + (b.a === 'vegg' ? 1 : 0), 0)
export const daelur = (F: Eydi) => F.daelur.reduce((n, d) => n + (d.bid <= 0 ? 1 : 0), 0)
/** Hve mikið er teygt á gáttunum. ANP losnar aðeins þá (Gu 339, 376). */
export const teygja = (F: Eydi) => klemma((F.magn - 0.1) / 0.6)
/** Hve dökkt þvagið er, 0 er glært og 1 dökkt. */
export const dokkt = (F: Eydi) => klemma(gong(F) / (N_GONG - 1) - 0.25 * Math.min(1, F.anp))
export const iGraenu = (F: Eydi) => Math.abs(F.magn) < GRAENT && Math.abs(F.thett) < GRAENT

/** Það sem hægt væri að gera núna, eftir því hvor talan er lengra frá réttu. Dælur í smíðum eru teknar með. */
export function rad(F: Eydi, mork = 0.3): Rad | null {
  const m = F.magn + F.daelur.reduce((n, d) => n + (d.bid > 0 ? 0.28 : (0.2 * d.lif) / ENDING), 0)
  if (Math.abs(F.thett) >= Math.abs(F.magn) || Math.abs(F.magn) < mork) { if (F.thett > mork && gong(F) < N_GONG) return 'upp'; if (F.thett < -mork && gong(F) > 0) return 'nidur' }
  if (F.magn > mork) return 'hjarta'
  // Dælan er lengi í smíðum og þess vegna þarf að panta hana áður en það er orðið of seint.
  if (m < -0.4 * mork && F.daelur.length < N_DAELUR) return 'kjarni'
  return null
}

/* ---------- Hendurnar þínar ---------- */
export function byrja(F: Eydi) { if (F.fasi === 'bid') F.fasi = 'ganga' }
export function upp(F: Eydi, i: number) { const b = F.blodrur[i]; if (!lokid(F) && (b.a === 'inni' || b.a === 'grip' || b.a === 'nidur')) { b.a = 'upp'; b.s = 0; return true } return false }
export function nidur(F: Eydi, i: number) { const b = F.blodrur[i]; if (!lokid(F) && (b.a === 'vegg' || b.a === 'upp')) { b.a = 'nidur'; b.s = 0; F.atvik.push({ t: 'inn', i }); return true } return false }
/** Lyklaborðið: næsta blaðra upp, eða elstu göngin inn. */
export function naestaUpp(F: Eydi) { const b = F.blodrur.filter((q) => q.a === 'inni'); if (!b.length) return false; return upp(F, b[Math.floor(F.R() * b.length)].i) }
export function elstaNidur(F: Eydi) { const b = F.blodrur.filter((q) => q.a === 'vegg').sort((a, c) => a.lif - c.lif)[0]; return b ? nidur(F, b.i) : false }
/** Kjarninn er undinn upp eins og klukka. Um tveir hringir með fingrinum panta eina dælu. */
export function vinda(F: Eydi, rad: number) {
  if (lokid(F)) return
  F.snun += rad; F.snuV = Math.max(F.snuV, Math.min(1, Math.abs(rad) * 4))
  if (F.daelur.length >= N_DAELUR) { F.hladid = 0; if (F.hvild <= 0) { F.atvik.push({ t: 'fullt' }); F.hvild = 0.6 } return }
  F.hladid += Math.abs(rad) / (Math.PI * 2 * HRINGIR)
  if (F.hladid >= 1) {
    F.hladid = 0; const laus = [2, 1, 3, 0, 4].find((i) => !F.daelur.some((d) => d.i === i))!
    F.daelur.push({ i: laus, bid: SMIDI, lif: ENDING, s: 0 }); F.notad.daelur++; F.atvik.push({ t: 'pontun', i: laus })
  }
}
/** Hjartað er kreist. Ef ekkert teygir á gáttunum kemur ekkert. */
export function kreista(F: Eydi) {
  if (lokid(F) || F.hvild > 0) return
  F.hvild = 0.24; const k = teygja(F)
  if (k <= 0) { F.atvik.push({ t: 'tomt' }); return }
  F.anp = Math.min(1.3, F.anp + 0.28 + 0.3 * k); F.notad.anp++; F.atvik.push({ t: 'anp' })
}

/** Fingurinn eða músin í linsunni. asp er breidd deilt með hæð. */
export interface Hond { hvad: 'blodrur' | 'veggur' | 'kjarni' | null; u: number; v: number; grip: number[]; faerd: number }
export const nyHond = (): Hond => ({ hvad: null, u: 0, v: 0, grip: [], faerd: 0 })
const bil = (u: number, v: number, a: number, b: number, asp: number) => Math.hypot((u - a) * asp, v - b)
export function ytaNidur(F: Eydi, H: Hond, u: number, v: number, asp: number) {
  H.u = u; H.v = v; H.grip = []; H.faerd = 0; H.hvad = null
  if (bil(u, v, hjartaU(asp), HJARTA.v, asp) < HJARTA.r * 1.15) { kreista(F); return }
  if (bil(u, v, KJARNI.u, KJARNI.v, asp) < KJARNI.r * 1.08) { H.hvad = 'kjarni'; return }
  if (v > VEGGUR - 0.055) { H.hvad = 'veggur'; return }
  H.hvad = 'blodrur'; grip(F, H, asp, 0.12)
}
function grip(F: Eydi, H: Hond, asp: number, r: number) {
  for (const b of F.blodrur) if (b.a === 'inni' && H.grip.length < MEST_GRIP && bil(H.u, H.v, b.u, b.v, asp) < r) { b.a = 'grip'; b.s = 0; H.grip.push(b.i) }
}
export function hreyfa(F: Eydi, H: Hond, u: number, v: number, asp: number) {
  const du = (u - H.u) * asp, dv = v - H.v, l = Math.hypot(du, dv), n = Math.max(1, Math.ceil(l / 0.03)), u0 = H.u, v0 = H.v; H.faerd += l
  if (H.hvad === 'kjarni') {
    // Strok í hring eða fram og til baka snýr kjarnanum, í þá átt sem fingurinn fer um miðjuna.
    const x = (H.u - KJARNI.u) * asp, y = H.v - KJARNI.v, att = Math.sign(x * dv - y * du) || 1
    vinda(F, (att * l) / KJARNI.r / 1.25)
  }
  for (let i = 1; i <= n; i++) {
    H.u = u0 + ((u - u0) * i) / n; H.v = v0 + ((v - v0) * i) / n
    if (H.hvad === 'veggur') for (const b of F.blodrur) if (b.a === 'vegg' && b.s > 0.15 && bil(H.u, H.v, b.u, VEGGUR, asp) < 0.085) nidur(F, b.i)
    if (H.hvad === 'blodrur') { grip(F, H, asp, 0.095); if (H.v > VEGGUR - 0.075) { H.grip.forEach((g) => upp(F, g)); H.grip = [] } }
  }
}
export function sleppa(F: Eydi, H: Hond, asp: number) {
  // Smellur dugar líka: blaðran fer þá sjálf upp og göng í veggnum fara inn.
  if (H.faerd < 0.035) {
    if (H.hvad === 'blodrur') { let n = -1, d = 0.13; for (const g of H.grip) { const b = F.blodrur[g], e = bil(H.u, H.v, b.u, b.v, asp); if (e < d) { d = e; n = g } } if (n >= 0) { upp(F, n); H.grip = H.grip.filter((g) => g !== n) } }
    if (H.hvad === 'veggur') { let n = -1, d = 0.11; for (const b of F.blodrur) if (b.a === 'vegg') { const e = bil(H.u, H.v, b.u, VEGGUR, asp); if (e < d) { d = e; n = b.i } } if (n >= 0) nidur(F, n) }
  }
  for (const g of H.grip) { const b = F.blodrur[g]; if (b.a === 'grip') { b.a = b.v > VEGGUR - 0.13 ? 'upp' : 'inni'; b.s = 0 } }
  H.grip = []; H.hvad = null
}

/* ---------- Tíminn ---------- */
const mjuk = (a: number, b: number, x: number) => { const k = klemma((x - a) / (b - a)); return k * k * (3 - 2 * k) }
export function skref(F: Eydi, dt: number, H?: Hond) {
  F.hvild = Math.max(0, F.hvild - dt); F.snuV *= Math.exp(-dt * 6)
  for (const b of F.blodrur) {
    b.s += dt
    if (b.a === 'inni') { const k = 1 - Math.exp(-dt * 3); b.u += (b.u0 + 0.012 * Math.sin(F.t * 0.9 + b.i * 2) - b.u) * k; b.v += (b.v0 + 0.012 * Math.sin(F.t * 1.3 + b.i * 1.7) - b.v) * k }
    else if (b.a === 'grip' && H) { const j = H.grip.indexOf(b.i), k = 1 - Math.exp(-dt * 22); b.u += (H.u + (j - (H.grip.length - 1) / 2) * 0.055 - b.u) * k; b.v += (Math.min(VEGGUR - 0.05, H.v) - b.v) * k }
    else if (b.a === 'upp') { const k = 1 - Math.exp(-dt * 13); b.u += (raufU(b.i) - b.u) * k; b.v += (VEGGUR + 0.01 - b.v) * k; if (b.v > VEGGUR - 0.012) { b.a = 'vegg'; b.s = 0; b.u = raufU(b.i); b.v = VEGGUR; b.lif = GONG_LIF * (0.88 + 0.24 * F.R()); F.notad.gong++; F.atvik.push({ t: 'gong', i: b.i }) } }
    else if (b.a === 'nidur') { const k = 1 - Math.exp(-dt * 6); b.u += (b.u0 - b.u) * k; b.v += (b.v0 - b.v) * k; if (b.s > 0.55) { b.a = 'inni'; b.s = 0 } }
    else if (b.a === 'vegg' && F.fasi === 'ganga') { b.lif -= dt; if (b.lif <= 0) nidur(F, b.i) }
  }
  if (F.fasi !== 'ganga') { F.anp = Math.max(0, F.anp - dt * 0.35); return }
  for (const d of F.daelur) { d.s += dt; if (d.bid > 0) { d.bid -= dt; if (d.bid <= 0) { d.s = 0; F.atvik.push({ t: 'daela', i: d.i }) } } else d.lif -= dt }
  F.daelur = F.daelur.filter((d) => d.lif > 0)
  F.anp = Math.max(0, F.anp - dt * 0.3)

  F.t += dt; const p = gong(F) / N_GONG, h = hiti(F), byrjun = 0.3 + 0.7 * mjuk(1, 9, F.t), a = Math.min(1, F.anp), g = 0.88 + 0.12 * Math.min(4, F.dagur - 1)
  // Sviti er saltminni en blóðið: þéttnin hækkar og rúmmálið minnkar. Án ganga fer vatnið allt með þvaginu.
  let dy = ((F.dagur < 2 ? 0.026 : 0.035) * h + 0.145 * (0.38 - p)) * byrjun, dx = (-0.014 * h - 0.011 + 0.016 * (p - 0.42)) * byrjun + 0.024 * daelur(F) * (1 - 0.8 * a) - 0.15 * a
  for (const e of F.rod) {
    const A = ATBURDIR[e.hvad]; if (F.t < e.t || e.gert >= 1) continue
    if (e.gert === 0) F.atvik.push({ t: 'byrjar', hvad: e.hvad })
    const n = Math.min(1 - e.gert, dt / A.l); e.gert += n; if (e.gert > 0.9999) e.gert = 1; dx += (A.x * g * n) / dt; dy += (A.y * g * n) / dt
  }
  F.magn += dx * dt; F.thett += dy * dt; const k = 1 - Math.exp(-dt * 4); F.vm += (dx - F.vm) * k; F.vt += (dy - F.vt) * k
  if (iGraenu(F)) F.graent += dt
  if (!F.saga.length || F.t - F.saga[F.saga.length - 1].t > 0.33) F.saga.push({ t: F.t, m: F.magn, th: F.thett, g: gong(F), d: daelur(F), a })
  const o: Orsok | null = F.thett >= 1 ? 'thett' : F.thett <= -1 ? 'thunnt' : F.magn <= -1 ? 'litid' : F.magn >= 1 ? 'mikid' : null
  if (o) { F.orsok = o; F.fasi = 'tap'; F.atvik.push({ t: 'lok' }) } else if (F.t >= LENGD) { F.fasi = 'sigur'; F.atvik.push({ t: 'lok' }) }
}
/** Það sem var í gangi þegar leiknum lauk eða rétt áður. Notað til að segja hvað gerðist. */
export const sidast = (F: Eydi): Hvad | null => { const e = [...F.rod].reverse().find((q) => q.gert > 0); return e && F.t - e.t < ATBURDIR[e.hvad].l + 5 ? e.hvad : null }
export const hlutfall = (F: Eydi) => Math.round((100 * F.graent) / Math.max(1, F.t))
