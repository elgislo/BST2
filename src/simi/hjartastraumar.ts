import { leidir, type Leid } from '../hjarta/blod'
import { BIL, BRAUTIR } from '../hjarta/HjartaSena'
import type { Straumur } from '../svid/Agnahjupur'

/** Agnirnar í Hjartanu: blóðið á leið sinni og rafboðið um leiðslukerfið. */
const BLATT = '#4f8dff', RAUTT = '#ff4b4b', GULT = '#ffd76a'
/** Bútur af miðlínu blóðsins. Breiddin fylgir geisla æðarinnar. */
const butur = (l: Leid, a: number, b: number): number[][] => Array.from({ length: 14 }, (_, i) => { const k = Math.min(699, Math.round(a + ((b - a) * i) / 13)); return [l.p[k * 3], l.p[k * 3 + 1], l.p[k * 3 + 2], l.r[k] / 0.08] })
const bil = (i: number, litur: string, gegn = 0.5): Straumur[] => leidir.map((l) => { const [a, b] = BIL(l, i); return { p: butur(l, Math.max(0, a), Math.min(699, b)), litur, d: 0.05, hradi: 0.3, gegn, staerd: 0.8 } })
const LITUR = [BLATT, BLATT, BLATT, '#a070d0', RAUTT, RAUTT, RAUTT, RAUTT]
export const blodskref: Straumur[][] = LITUR.map((c, i) => bil(i, c))
/** Öll leiðin í einu. */
export const blod: Straumur[] = leidir.flatMap((l): Straumur[] => [{ p: butur(l, 0, l.hlid.lunga), litur: BLATT, d: 0.05, hradi: 0.1, gegn: 0.4, staerd: 0.8 }, { p: butur(l, l.hlid.lunga, 699), litur: RAUTT, d: 0.05, hradi: 0.1, gegn: 0.4, staerd: 0.8 }])
const leidsla = (l: number[], hradi = 0.5): Straumur[] => l.map((i) => ({ p: BRAUTIR[i].p, litur: GULT, d: 0.018, hradi, gegn: 0.6, staerd: 0.8 }))
/** Hvert skref rafboðsins á sínum þráðum. */
export const bodskref: Straumur[][] = [leidsla([0, 1, 2], 0.3), leidsla([0, 1, 2]), leidsla([0, 1], 0.25), leidsla([3, 4, 5]), leidsla([6, 7, 8, 9, 10, 11], 0.8)]
export const bod: Straumur[] = leidsla([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
export const bodAnAV: Straumur[] = leidsla([0, 1, 2]), bodAnSA: Straumur[] = leidsla([3, 4, 5, 6, 7, 8, 9, 10, 11])
