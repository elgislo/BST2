/** Hermunin í Kalkinu, án React. Kalk í blóði er í mg/dl, tími í sekúndum og DAGUR sekúndur eru einn dagur (ein sekúnda eru fjórar klukkustundir).
 *  Úr bókum: eðlilegt jónað kalk um 9,4 mg/dl (Gu 955), krampi við um 6 og slappleiki yfir um 12 og mikill yfir 15 (Gu 956), PTH vekur beinfrumur strax (osteolysis)
 *  og beinátfrumur eftir daga til vikur (Gu 963, 964), nýrun spara kalk og losa fosfat (Gu 964), D-vítamín virkjast í nýrum með PTH og kalbindín tekur um 2 daga (Gu 961, 962),
 *  kalsítónín hefur lítil áhrif í fullorðnum (Gu 966), án kalkkirtla fellur kalk í 6 til 7 á 2 til 3 dögum (Gu 967). Hraðar, stærðir og þolmörk leiksins eru valin fyrir leikinn. */
export const DAGUR = 6, LEID = 62, NORMAL = 9.4, KRAMPI = 6.3, SLAKI = 15, FOSTUR = 12, GLOS = 6, ORBAR = 5
/** Yfir þessu er beinið orðið svo gisið að það brotnar við minnsta álag (Gu 968). */
export const BROTNAR = 55, GISID = 75
export type Fasi = 'leikur' | 'sigur' | 'gisid' | 'krampi' | 'slaki' | 'bein' | 'glos'
export type Tegund = 'fasta' | 'ostur' | 'nidurgangur'
export interface Vidburdur { tegund: Tegund; t: number; lengd: number }
export type Atvik = { t: 'glas'; i: number } | { t: 'orb' } | { t: 'dvit' } | { t: 'vidb'; v: Tegund } | { t: 'lok' } | { t: 'gat' }
export interface Inn { /** Hve hratt er nuddað á beinið, 0 til 1. */ bein: number; /** Haldið inni á nýranu. */ nyra: boolean; /** Ný D-vítamín sameind send af stað. */ orb?: boolean }
export interface Stada {
  fasi: Fasi; t: number; C: number; /** Boð úr beinmyndunarfrumum til beinátfrumna. */ S: number; /** Virkni beinátfrumna. */ OC: number; /** Hvað nýrað lokar. */ K: number; /** Kalbindín í þarmaveggnum. */ D: number
  /** Beinmassi í %. */ B: number; F: number; sek: number; orbar: number; /** Hvenær D-vítamín sem lagði af stað kemur í þarmana. */ send: number[]; p: number; glos: number; krampi: number; slaki: number
  vidb: Vidburdur[]; atvik: Atvik[]; saga: { t: number; C: number; bein: number; nyra: number }[]; orbT: number[]; kal: number; nu: Tegund | null; naest: Vidburdur | null
  tilbod: number; slembi: () => number; beinSum: number; nyraSum: number; ibandi: number
}
export const klemma = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const teningur = (s: number) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
export const dagur = (S: Stada) => S.t / DAGUR
export const lokid = (S: Stada) => S.fasi !== 'leikur'
/** Skjálfti í höndunum, 0 til 1,3. Hann byrjar um 9 mg/dl og er orðinn mikill við krampamörkin. */
export const skjalfti = (C: number) => klemma((9.1 - C) / 2.6, 0, 1.3)
/** Slappleiki, 0 til 1,2. */
export const slappleiki = (C: number) => klemma((C - 10.8) / 3.4, 0, 1.2)
export const lysaBein = (B: number) => (B > 88 ? 'heilt' : B > 72 ? 'farið að þynnast' : B > 55 ? 'gisið' : 'að brotna')

const RODUN: Tegund[][] = [['fasta', 'ostur', 'nidurgangur'], ['nidurgangur', 'fasta', 'ostur'], ['fasta', 'nidurgangur', 'ostur'], ['ostur', 'fasta', 'nidurgangur'], ['nidurgangur', 'ostur', 'fasta'], ['ostur', 'nidurgangur', 'fasta']]
const LENGD: Record<Tegund, number> = { fasta: FOSTUR, ostur: 7, nidurgangur: 8 }

export function nytt(fra = Math.floor(Math.random() * 1e9)): Stada {
  const r = teningur(fra), rod = RODUN[Math.floor(r() * RODUN.length)], gluggar = [[13, 20], [32, 40], [49, 54]]
  const vidb = rod.map((tegund, i): Vidburdur => ({ tegund, t: gluggar[i][0] + r() * (gluggar[i][1] - gluggar[i][0]), lengd: LENGD[tegund] }))
  return { fasi: 'leikur', t: 0, C: NORMAL, S: 0, OC: 0, K: 0, D: 0.4, B: 100, F: 1, sek: 1, orbar: ORBAR, send: [], p: 0, glos: GLOS, krampi: 0, slaki: 0, vidb, atvik: [], saga: [], orbT: [], kal: 0, nu: null, naest: vidb[0], tilbod: 0, slembi: r, beinSum: 0, nyraSum: 0, ibandi: 0 }
}

/** Þættirnir sem hreyfa kalkið, í mg/dl á sekúndu. Sýnt á myndinni og notað í hermuninni. */
export function straumar(s: Stada, inn: Inn) {
  const x = s.C - NORMAL, hatt = Math.max(0, x)
  const gat = 0.55 * s.F * (0.1 + 0.9 * Math.min(s.D, 1.4)), seyti = 0.26 * s.sek
  const svid = 0.16 * klemma((s.C - 5.5) / 3.9, 0.3, 1) + 0.11 * hatt, nyra = svid * (1 - 0.9 * s.K)
  const kal = 0.012 * hatt, buffer = 0.04 * hatt, strax = 0.55 * (inn.bein ?? 0), beinatur = 0.5 * s.OC
  return { gat, seyti, svid, nyra, kal, buffer, strax, beinatur, net: gat - seyti - nyra + strax + beinatur - buffer - kal }
}

export function skref(s: Stada, dt: number, inn: Inn) {
  if (lokid(s)) return
  s.atvik = []; s.t += dt
  // Atburðir koma með 3 sekúndna fyrirvara og breyta mat og meltingarvökvum.
  const v = s.vidb.find((e) => s.t >= e.t && s.t < e.t + e.lengd) ?? null
  if ((v?.tegund ?? null) !== s.nu) { s.nu = v?.tegund ?? null; if (v) s.atvik.push({ t: 'vidb', v: v.tegund }) }
  s.F = v?.tegund === 'fasta' ? 0 : v?.tegund === 'ostur' ? 3 : 1; s.sek = v?.tegund === 'nidurgangur' ? 4 : 1
  s.naest = s.vidb.find((e) => s.t < e.t) ?? null
  // D-vítamín: sameind sem er virkjuð í nýranu kemur í þarmana 2 dögum seinna og kalbindín endist í vikur.
  if (inn.orb && s.orbar > 0) { s.orbar--; s.send.push(s.t + 2 * DAGUR); s.orbT.push(s.t); s.atvik.push({ t: 'orb' }) }
  while (s.send.length && s.send[0] <= s.t) { s.send.shift(); s.D += 0.28; s.atvik.push({ t: 'dvit' }) }
  s.D -= (s.D * dt) / 100
  const f = straumar(s, inn), hatt = Math.max(0, s.C - NORMAL)
  // Boðin úr beinmyndunarfrumunum koma strax en beinátfrumurnar eru dögum að vakna og vinna lengi eftir að þú hættir.
  const bein = inn.bein ?? 0; s.S = klemma(s.S + dt * (0.55 * bein * (1 - s.S) - s.S / 3.5))
  const upp = s.S > s.OC, hid = 26 / (1 + 0.5 * klemma(hatt / 2))
  s.OC += (s.S - s.OC) * dt * (upp ? 1 / 9 : 1 / hid)
  s.K += ((inn.nyra ? 1 : 0) - s.K) * dt * 2.9
  s.B = Math.max(0, s.B - 2.6 * s.OC * dt)
  s.C += f.net * dt; s.kal += f.kal * dt; s.beinSum += bein * dt; s.nyraSum += (inn.nyra ? 1 : 0) * dt
  const ibandi = s.C > 8.4 && s.C < 10.4; s.ibandi += ibandi ? dt : 0
  // Gangan: hún hægist þegar hann er slappur og skjálftinn fellir glös.
  const sk = skjalfti(s.C), sl = slappleiki(s.C)
  s.p += (dt / LEID) * klemma(1 - 0.25 * sk - 0.8 * sl, 0.12, 1)
  const haetta = 0.55 * Math.max(0, sk - 0.55) ** 1.4 + 0.2 * Math.max(0, sl - 0.55)
  if (s.glos > 0 && s.slembi() < haetta * dt) { s.glos--; s.atvik.push({ t: 'glas', i: s.glos }) }
  s.krampi = s.C < KRAMPI ? s.krampi + dt : Math.max(0, s.krampi - 2 * dt); s.slaki = s.C > SLAKI ? s.slaki + dt : Math.max(0, s.slaki - 2 * dt)
  s.tilbod += dt; if (s.tilbod > 0.25) { s.tilbod = 0; s.saga.push({ t: s.t, C: s.C, bein: inn.bein, nyra: inn.nyra ? 1 : 0 }) }
  if (s.krampi >= 0.9) s.fasi = 'krampi'
  else if (s.slaki >= 1.5) s.fasi = 'slaki'
  else if (s.B <= BROTNAR) s.fasi = 'bein'
  else if (s.glos <= 2) s.fasi = 'glos'
  else if (s.p >= 1) s.fasi = s.B < GISID ? 'gisid' : 'sigur'
  if (lokid(s)) s.atvik.push({ t: 'lok' })
}
