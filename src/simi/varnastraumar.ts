import GOGN from '../data/sogleidir.json'
import stodvar from '../data/hvarfstodvar.json'
import type { Straumur } from '../svid/Agnahjupur'
import { EITILL, FL, type KlonStig, type Skrefid } from '../vornir/Senur'

/** Hvað agnirnar sýna á hverju spjaldi í Ónæmiskerfinu: vessa, blóð, boðefni, mótefni eða veirur. Leiðirnar fylgja senunum. */
const VESSI = '#7fe8a0', BLOD = '#ff5a5a', GULT = '#fff08a'

/** Vessinn rennur úr öllum líkamanum um eitlana og út í blóðið við hálsinn. */
const VALDAR = (['nari', 'hol', 'hals', 'gorn'] as const).flatMap((s) => GOGN.leidir.filter((l) => l.s === s).slice(0, s === 'nari' ? 9 : s === 'gorn' ? 4 : 6))
export const likaminn: Straumur[] = VALDAR.map((l) => ({ p: l.p.filter((_, i) => i % 2 === 0 || i === l.p.length - 1), litur: l.h ? '#ffb45a' : VESSI, d: 0.045, hradi: 5 / l.p.length, hluti: l.p.length / 50, gegn: 0.6, staerd: 0.9 }))

/** Húðin. Alltaf sömu straumarnir í sömu röð, svo þeir færist mjúklega á milli skrefa. */
export function hud(id: Skrefid): Straumur[] {
  const er = (...x: Skrefid[]) => (x.includes(id) ? 1 : 0), bolga = !er('rof', 'vidgerd', 'aftur'), mot = er('motefni', 'hratt'), hiti = er('hiti')
  const upp = mot ? FL.mot : id === 'stor' ? '#ff8a3d' : id === 'dauf' ? FL.dauf : '#ffa8a0', w = bolga ? 0.66 : 0.42
  const M = [[-2.2, -0.3], [0.6, 0.3], [2.7, -0.5]]
  return [
    { p: [[-8.4, -3, 0], [0, -3, 0], [8.4, -3, 0]], beint: true, litur: BLOD, d: [0.2, w, w], hradi: bolga ? 0.2 : 0.11, hluti: 2, gegn: 0.45 },
    { p: [[0, 5.4, 0.3, 1.3], [0, 3, 0.3, 0.6], [0, 1.6, 0.2, 0.7], [0.3, 0.2, 0.2, 2.6]], litur: FL.bakt, magn: er('rof', 'aftur'), d: 0.5, hradi: 0.24, hluti: 0.9 },
    ...M.map(([x, y]): Straumur => ({ p: [[x * 1.25 + 0.6, -2.9, 0.2, 0.8], [x + 0.35, -1.7, 0.4, 0.9], [x, y, 0.3, 1.5]], litur: upp, magn: er('bolga', 'dauf', 'stor', 'motefni', 'hratt'), d: [0.42, 0.24, 0.42], hradi: id === 'hratt' ? 0.55 : 0.28, hluti: 0.9, gegn: 0.6 })),
    ...[-1.6, 1.8].map((x): Straumur => ({ p: [[x, -0.4, 0, 1], [x + (x < 0 ? -0.5 : 0.5), -1.5, 0.2, 1.8], [x + (x < 0 ? -0.9 : 0.9), -2.6, 0.2, 2.6]], litur: '#ffd23d', magn: er('bolga'), d: 0.5, utan: true, hradi: 0.34, hluti: 0.8 })),
    ...[-1.8, 1.4].map((x): Straumur => ({ p: [[x, -0.2, 0.3, 1], [x + 1, -2, 0.3, 0.7], [x + 2.2, -3, 0.2, 0.6], [8.4, -3, 0.2, 0.7]], litur: '#ff8a3d', magn: hiti, d: 0.5, hradi: 0.26, hluti: 0.8, staerd: 1.1 })),
  ]
}
const TH = [-0.6, 0.35], BF = [1.9, -0.3]
/** Vessi rennur inn í eitilinn vinstra megin og út hægra megin. Boðefni og mótefni fara á milli frumnanna. */
export function eitill(id: Skrefid, veira: boolean): Straumur[] {
  const er = (...x: Skrefid[]) => (x.includes(id) ? 1 : 0), E = EITILL, p = (a: number[][]) => a.map(([x, y, z, w = 1]) => [x + E, y, z, w])
  return [
    { p: p([[-9.5, 1.9, 0.3, 0.6], [-5.6, 1.2, 0.2, 0.7], [-2.5, 1.7, -0.4, 1.9], [1.5, 1.6, -0.4, 1.9], [4.9, 0.3, 0.1, 0.8], [9.5, -0.6, 0.2, 0.6]]), litur: VESSI, d: 0.5, hradi: 0.13, hluti: 1.5, gegn: 0.45 },
    ...[0.6, 2.2, 3.8, 5.4].map((a): Straumur => ({ p: p([[TH[0], TH[1], 1, 0.3], [TH[0] + Math.cos(a) * 2.3, TH[1] + Math.sin(a) * 1.7, 1, 1.4]]), beint: true, litur: GULT, magn: er('hjalp'), d: 0.5, hradi: 0.42, hluti: 0.4 })),
    { p: p([[TH[0], TH[1], 1, 1], [0.7, 0.3, 1.3, 0.7], [BF[0], BF[1], 1, 1.3]]), litur: GULT, magn: er('plasma', 'tdrap'), d: 0.5, hradi: 0.4, hluti: 1 },
    { p: p([[BF[0], BF[1], 0.9, 2], [4.2, -0.4, 0.9, 1.3], [9.5, -0.5, 0.6, 1]]), litur: veira ? FL.tc : FL.mot, magn: er('plasma', 'tdrap') * 0.8 + er('muna'), d: 0.7, hradi: er('muna') ? 0.42 : 0.24, hluti: 1.5 },
  ]
}
/** Þekjan í öndunarveginum. Hópurinn situr 0,6 neðar en hnitin í senunni. */
export function vegur(id: Skrefid): Straumur[] {
  const er = (...x: Skrefid[]) => (x.includes(id) ? 1 : 0), Y = -0.6, dr = er('nk', 'drap')
  return [
    { p: [[-7, 2.75 + Y, 0], [0, 2.75 + Y, 0], [7, 2.75 + Y, 0]], beint: true, litur: '#d8f0b0', magn: er('slim'), d: [0.3, 0.42, 1], hradi: 0.1, hluti: 1.6, gegn: 0.5 },
    { p: [[0, 0.6 + Y, 0.4, 0.8], [0, 1.8 + Y, 0.5, 1], [0.3, 3.9 + Y, 0.5, 2.6]], litur: FL.veira, magn: er('veira') + er('ifn', 'nk', 'drap') * 0.25, d: 0.6, hradi: 0.24, hluti: 1 },
    ...[-4.6, -2.3, 2.3, 4.6].map((x): Straumur => ({ p: [[Math.sign(x) * 0.7, Y, 0.9, 0.5], [x / 2, Math.abs(x) * 0.28 + Y, 1.1, 1], [x, Y, 1, 1.5]], litur: FL.ifn, magn: er('ifn'), d: 0.6, hradi: 0.32, hluti: 0.7 })),
    { p: [[0.3, 2.1 + Y, 0.9, 0.5], [0.25, 0.9 + Y, 0.9, 1], [0.1, -0.5 + Y, 0.7, 1.6]], litur: '#ffe27a', magn: dr, d: 0.45, hradi: 0.5, hluti: 1, staerd: 1.15 },
  ]
}
/** Blóðið í æðinni. Fjöldi mótefna og sýkla fylgir reiknaða ferlinum. */
export const minnid = (p: number, m: number, g: number): Straumur[] => ([[BLOD, 1, 1, 0.3], [FL.bakt, Math.min(1, p), 1, 0.7], ['#ff9ac8', Math.min(1, m * 1.3), 1, 0.8], [FL.mot, Math.min(1, g * 0.9), 1.4, 0.8]] as [string, number, number, number][]).map(([litur, magn, hluti, gegn]) => ({ p: [[-6, 0.4, 0], [0, 0.4, 0], [6.8, 0.4, 0]], beint: true, litur, magn, hluti, gegn, d: [0.4, 1.7, 1.5], hradi: 0.085 }))
/** Sömu staðir og í lóðréttu uppröðuninni í Klonsena. */
export const klon = (stig: KlonStig): Straumur[] => [
  { p: [[0, 2.2, 0.5, 0.6], [0, -1.5, 0.8, 2.6]], beint: true, litur: GULT, magn: stig === 'fjolgun' ? 1 : 0, d: 0.9, hradi: 0.5, hluti: 1 },
  ...[-1, 0, 1].map((k): Straumur => ({ p: [[k * 2.2, -1.6, 0.9, 1.6], [k * 2, 0.6, 1.1, 0.8], [k * 0.8, 2.1, 0.5, 1.1]], litur: FL.mot, magn: stig === 'motefni' ? 1 : 0, d: 0.6, hradi: 0.34, hluti: 0.9 })),
]
const S = stodvar.motefni as { endar: number[][]; fc: number[] }, a = (p: number[], w: number) => [1.1 + p[0] * 0.64, -0.3 + p[1] * 0.64, p[2] * 0.64, w]
/** Mótefnavakinn leitar í báða armana. Við fasta hlutann taka aðrar varnir við. */
export const motefni = (hluti: 'heild' | 'endar' | 'stofn' | 'bundid'): Straumur[] => [
  ...S.endar.map((e): Straumur => ({ p: [a([e[0] * 1.5, e[1] + 4.5, e[2]], 2.2), a([e[0] * 1.2, e[1] + 1.6, e[2]], 1), a(e, 0.9)], litur: '#ffc46a', magn: hluti === 'endar' || hluti === 'bundid' ? 1 : 0, d: 0.5, hradi: 0.26, hluti: 1 })),
  { p: [a(S.fc, 1.3), a([S.fc[0], S.fc[1] - 2.2, 0], 1.6), a([S.fc[0], S.fc[1] - 5, 0], 3)], litur: '#c98aff', magn: hluti === 'stofn' ? 1 : 0, d: 0.6, hradi: 0.24, hluti: 1 },
]
