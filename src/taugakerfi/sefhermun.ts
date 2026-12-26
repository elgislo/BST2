/** Hermunin í Sef, án React svo sefprof.mjs geti keyrt hana í node. Notandinn er seftaugakerfið: önnur höndin róar hjartað en hin fylgir bitanum niður líkamann. Tölurnar eru valdar fyrir leikinn og eru ekki mælingar. */
export type Stod = 'ro' | 'munnur' | 'velinda' | 'loka' | 'magi' | 'skeifa' | 'tharmar' | 'bladra'
export const ROD: Stod[] = ['ro', 'munnur', 'velinda', 'loka', 'magi', 'skeifa', 'tharmar', 'bladra']
export type Orsok = 'hratt' | 'stopp' | 'hundur'
/** Eitthvað sem gerðist og á að segja frá strax. */
export type Skila = 'slef' | 'framhja' | 'syra' | 'missti' | 'rong' | 'snemma' | 'gelt' | 'stopp' | 'ot'
/** Tími boðsins frá heilastofni til hjartans og tíminn á milli stöðva. */
export const BOD_T = 0.5, SKIPTI = 1.3, STOPP_T = 2.8, ROLEGT: [number, number] = [52, 100], NOG = 2.6, LYKKJUR = 6, HITTA = 3, MEST_STOPP = 3
export interface Sekunda { t: number; p: number; i: number }
export interface Leikur {
  t: number; lok: '' | 'vann' | 'tapadi'; orsok: Orsok | null; /** Stöðin núna og tíminn á henni. */ i: number; st: number; skipti: number; /** Hve langt stöðin er komin, 0–1. */ fr: number
  nidri: boolean; lykill: boolean; /** Sekúndur síðan notandinn gerði síðast gagn. */ idja: number
  /** Adrenalín sem er eftir í blóðinu, 0–1. */ adr: number; /** Áhrif flökkutaugarinnar á hjartað. */ v: number; bod: number[]; puls: number; /** Sekúndur þar til hjartað nær sér. */ stopp: number; stopp_n: number; /** Órói sem safnast upp meðan hjartað hamast, 0–1. */ oroi: number; ro_t: number; allt_t: number
  /** Hve nálægt matnum hundurinn er, 0–1. */ hundur: number; gelt: number
  sidast: number; slef: number; kirtlar: number
  /** Bylgjan og bitinn í vélindanu, 0–1. */ hringur: number; biti: number; slapp: number
  op: number; syra: number
  snuningur: number; hradi: number
  mauk: { u: number; hitt: boolean }[]; naesta: number; kreist: number; hittir: number
  lykkjur: number; sveifla: number
  leki: number; samdr: number
  mistok: Partial<Record<Stod, number>>; lengd: Partial<Record<Stod, number>>; skila: { k: Skila; t: number } | null; saga: Sekunda[]; naest: number
}
export const nyr = (): Leikur => ({ t: 0, lok: '', orsok: null, i: 0, st: 0, skipti: 0, fr: 0, nidri: false, lykill: false, idja: 0, adr: 1, v: 0, bod: [], puls: 165, stopp: 0, stopp_n: 0, oroi: 0.1, ro_t: 0, allt_t: 0, hundur: 0, gelt: 0, sidast: -9, slef: 0, kirtlar: 0, hringur: -0.05, biti: 0, slapp: 0, op: 0, syra: 0, snuningur: 0, hradi: 0, mauk: [], naesta: 0.2, kreist: 0, hittir: 0, lykkjur: 0, sveifla: 0, leki: 0, samdr: 0, mistok: {}, lengd: {}, skila: null, saga: [], naest: 0 })
const kl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const stod = (s: Leikur) => ROD[Math.min(s.i, ROD.length - 1)]
/** Stöðin tekur við fingri: ekki í skiptingu og ekki meðan hjartað stendur. */
export const virk = (s: Leikur) => !s.lok && s.skipti <= 0 && s.stopp <= 0
const segja = (s: Leikur, k: Skila) => { s.skila = { k, t: s.t } }
const mistok = (s: Leikur, k: Skila, hundur = 0.07) => { const q = stod(s); s.mistok[q] = (s.mistok[q] ?? 0) + 1; s.hundur = kl(s.hundur + hundur); segja(s, k) }
const gagn = (s: Leikur, d: number) => { s.fr = kl(s.fr + d); s.idja = 0 }
function ljuka(s: Leikur) {
  s.lengd[stod(s)] = s.st; s.i++; s.st = 0; s.fr = 0; s.idja = 0; s.nidri = false; s.lykill = false
  if (s.i >= ROD.length) { s.i = ROD.length - 1; s.lok = 'vann'; s.fr = 1; return }
  s.skipti = SKIPTI
}

/** Eitt boð niður flökkutaugina að hjartanu. */
export function hjarta(s: Leikur) { if (!s.lok && s.stopp <= 0 && s.bod.length < 8) s.bod.push(0) }
export function yta(s: Leikur, lykill = false) {
  if (!virk(s) || s.nidri) return
  s.nidri = true; s.lykill = lykill; const q = stod(s), bil = s.t - s.sidast
  if (q === 'munnur') {
    // Kirtlarnir þurfa augnablik á milli. Þéttari boð skila ekki meira í bitann heldur leka út um munnvikið.
    s.sidast = s.t; gagn(s, 0.115 * kl(bil / 0.34, 0.12)); s.kirtlar = 1
    if (bil < 0.17) { s.slef += 0.34; if (s.slef >= 1) { s.slef = 0; segja(s, 'slef') } }
  } else if (q === 'velinda') s.hringur = s.biti - 0.09
  else if (q === 'skeifa') {
    if (s.kreist > 0.35) return
    s.kreist = 1; const m = s.mauk.find((x) => !x.hitt && Math.abs(x.u - 0.5) < 0.125)
    if (m) { m.hitt = true; s.hittir++; gagn(s, 1 / HITTA) } else mistok(s, 'missti', 0.03)
  } else if (q === 'tharmar' && lykill) sveifla(s, s.lykkjur % 2 ? -1 : 1)
  else if (q === 'bladra' && s.st < NOG) mistok(s, 'snemma', 0.02)
}
export function sleppa(s: Leikur) { s.nidri = false; s.lykill = false }
function sveifla(s: Leikur, att: number) {
  if (s.lykkjur >= LYKKJUR || s.t - s.sidast < 0.42) return
  const rett = s.lykkjur % 2 ? -1 : 1; if (att !== rett) return
  s.sidast = s.t; s.lykkjur++; s.sveifla = 0; gagn(s, 1 / LYKKJUR)
}
/** Fingurinn hreyfist. dx og dy eru hlutfall af hæð myndarinnar, th er hve mikið stefnan beygði í radíönum. */
export function draga(s: Leikur, dx: number, dy: number, th = 0) {
  if (!virk(s) || !s.nidri || s.lykill) return
  const q = stod(s)
  if (q === 'velinda') s.hringur += dy * 0.95
  else if (q === 'magi') s.snuningur += Math.min(0.9, Math.abs(th)) + Math.hypot(dx, dy) * 0.9
  else if (q === 'tharmar') { s.sveifla = s.sveifla * dx < 0 ? dx : s.sveifla + dx; if (Math.abs(s.sveifla) > 0.1) sveifla(s, Math.sign(s.sveifla)) }
}
export function skref(s: Leikur, dt: number) {
  if (s.lok) return
  s.t += dt; s.idja += dt; s.gelt = Math.max(0, s.gelt - dt); s.kirtlar = Math.max(0, s.kirtlar - dt * 2.6); s.kreist = Math.max(0, s.kreist - dt / 0.6)
  // Hjartað. Adrenalínið dofnar hægt og flökkutaugin togar á móti. Boðin eru smástund á leiðinni.
  s.adr *= Math.exp(-dt / 42); s.v *= Math.exp(-dt / 6.5)
  s.bod = s.bod.map((b) => b + dt).filter((b) => { if (b < BOD_T) return true; s.v = Math.min(1.5, s.v + 0.27); return false })
  if (s.stopp > 0) {
    s.stopp -= dt; s.puls = s.stopp > 0.9 ? 0 : 30; if (s.stopp <= 0) { s.v = 0.28; s.puls = 56 }
  } else {
    const mark = (68 + 98 * s.adr) * (1 - 0.6 * s.v); s.puls += (mark - s.puls) * Math.min(1, dt / 0.55)
    if (s.puls < 41) {
      s.stopp = STOPP_T; s.puls = 0; s.bod = []; s.stopp_n++; s.nidri = false; s.hundur = kl(s.hundur + 0.1); segja(s, 'stopp')
      if (s.stopp_n >= MEST_STOPP) { s.lok = 'tapadi'; s.orsok = 'stopp' }
    }
  }
  s.oroi = kl(s.oroi + dt * (s.puls > ROLEGT[1] + 5 ? 0.02 + 0.055 * kl((s.puls - 105) / 60) : -0.11))
  if (s.puls >= ROLEGT[0] && s.puls <= ROLEGT[1]) s.ro_t += dt; s.allt_t += dt
  if (s.oroi >= 1 && !s.lok) { s.lok = 'tapadi'; s.orsok = 'hratt' }
  const q = stod(s)
  if (s.skipti > 0) s.skipti -= dt
  else if (s.stopp <= 0) {
    const fyrir = s.st; s.st += dt
    // Hundurinn geltir af gleði á tveimur stöðum og þá hrekkur adrenalínið aftur í gang.
    if ((q === 'velinda' || q === 'tharmar') && fyrir < 0.9 && s.st >= 0.9) { s.gelt = 1.5; s.adr = Math.min(1, s.adr + 0.36); segja(s, 'gelt') }
    stodin(s, q, dt)
  }
  if (q !== 'ro' && s.stopp <= 0) s.hundur = kl(s.hundur + (dt / 120) * (s.st > 10 ? 2.6 : 1))
  if (s.hundur >= 1 && !s.lok) { s.lok = 'tapadi'; s.orsok = 'hundur' }
  if (s.t >= s.naest) { s.naest += 0.25; s.saga.push({ t: s.t, p: s.puls, i: s.i }) }
}
function stodin(s: Leikur, q: Stod, dt: number) {
  if (q === 'ro') { s.fr = kl((165 - s.puls) / (165 - ROLEGT[1])); if (s.puls <= ROLEGT[1]) { s.sidast = s.t; ljuka(s) } }
  else if (q === 'munnur') { s.slef = Math.max(0, s.slef - dt * 0.25); if (s.fr >= 1) ljuka(s) }
  else if (q === 'velinda') {
    if (s.nidri && s.lykill) s.hringur += dt * 0.25
    s.slapp = Math.max(0, s.slapp - dt)
    // Bylgjan ýtir á bitann en hann kemst ekki hraðar en vöðvinn. Of hröð stroka fer fram úr honum.
    if (s.nidri && s.slapp <= 0) {
      const yfir = s.hringur - (s.biti - 0.05)
      if (yfir > 0.22) { s.slapp = 0.5; s.nidri = false; s.biti = Math.max(0, s.biti - 0.05); mistok(s, 'framhja', 0.03) }
      else if (yfir > 0) { const d = Math.min(yfir, dt * 0.48); s.biti += d; gagn(s, d) }
    }
    s.fr = kl(s.biti); if (s.biti >= 1) { s.biti = 1; ljuka(s) }
  } else if (q === 'loka') {
    s.op = kl(s.op + (s.nidri ? dt / 0.8 : -dt / 0.4))
    if (s.fr < 1) { if (s.op > 0.75) gagn(s, dt / 1.1) }
    else if (s.op > 0.3) { s.syra += dt / 1.05; if (s.syra >= 1) { mistok(s, 'syra', 0.12); s.nidri = false; ljuka(s) } }
    else ljuka(s)
  } else if (q === 'magi') {
    if (s.nidri && s.lykill) s.snuningur += dt * 5.5
    const mest = 7.6 * dt, d = Math.min(s.snuningur, mest); s.hradi += (d / dt - s.hradi) * Math.min(1, dt / 0.18); s.snuningur = Math.min(1.2, s.snuningur - d)
    if (d > 0) gagn(s, d / 30); if (s.fr >= 1) ljuka(s)
  } else if (q === 'skeifa') {
    s.naesta -= dt; if (s.naesta <= 0) { s.naesta = 1.55; s.mauk.push({ u: 0, hitt: false }) }
    for (const m of s.mauk) m.u += dt / 2.5
    s.mauk = s.mauk.filter((m) => m.u < 1); if (s.hittir >= HITTA && s.kreist <= 0.1) ljuka(s)
  } else if (q === 'tharmar') { if (s.fr >= 0.999 && s.t - s.sidast > 0.6) ljuka(s) }
  else {
    const buid = s.st >= NOG
    s.samdr = kl(s.samdr + (s.nidri ? dt / 0.35 : -dt / 0.25)); s.op = s.samdr
    if (!buid) { if (s.nidri) { s.leki += dt / 1.6; if (s.leki >= 1) { s.leki = 0.4; s.nidri = false; mistok(s, 'ot', 0.1) } } }
    else if (s.samdr > 0.5) gagn(s, dt / 2.6)
    if (s.fr >= 1) ljuka(s)
  }
}
/** Hvað er að hjartanu núna, eða null. */
export const pulsvandi = (s: Leikur): 'hratt' | 'haegt' | null => (s.stopp > 0 || s.puls < ROLEGT[0] ? 'haegt' : s.puls > ROLEGT[1] ? 'hratt' : null)
/** Hlutfall tímans sem hjartað var rólegt eftir að það róaðist fyrst. */
export const rolegt = (s: Leikur) => { const n = s.saga.filter((x) => x.i > 0); return n.length ? n.filter((x) => x.p >= ROLEGT[0] && x.p <= ROLEGT[1]).length / n.length : 0 }
