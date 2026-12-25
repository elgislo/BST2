/** Skrá yfir allar raskanir. Hver skrá í skra/ kemur sjálfkrafa inn. */
import { safna } from '../sjukdomar/safna'
import type { Roskun } from './gerd'

export const RASKANIR = safna(import.meta.glob<Record<string, Roskun>>('./skra/*.ts', { eager: true }))
/** Merki sömu megin við höfuðið fá minnst 0,34 á milli sín svo þau skarist ekki. */
const BIL = 0.34, SIMI = typeof innerWidth !== 'undefined' && innerWidth < 760
for (const s of RASKANIR) for (const h of [1, -1]) {
  const M = s.hvar.stadir.filter((x) => Math.sign(x.hl) === h).sort((a, b) => b.p[1] - a.p[1]), y = M.map((x) => x.p[1])
  for (let k = 0; k < 40; k++) for (let i = 1; i < y.length; i++) { const v = BIL - (y[i - 1] - y[i]); if (v > 0.001) { y[i - 1] += v / 2; y[i] -= v / 2 } }
  // Á síma eru hnappar yfir merkjum hægra megin við ennið. Þar raðast þau niður á við.
  if (h > 0 && SIMI && y.filter((q) => q > 6).length > 1) y.forEach((q, i) => { y[i] = Math.min(M[i].p[1], i ? y[i - 1] - 0.4 : 6.86) })
  M.forEach((x, i) => { if (Math.abs(y[i] - x.p[1]) > 0.02) x.my = y[i] })
}
