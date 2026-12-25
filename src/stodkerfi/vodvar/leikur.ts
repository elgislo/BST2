import type { Horn } from '../../svid/Leiksvid'
import { VOD } from './gogn'
import { HREYFINGAR, type Hl } from './hreyfingar'
import type { Vodvi } from './likan'
import type { Tog } from './Likami'

export interface Spurning { i: number; titill: string; bil: [number, number]; tog: Tog; rett: { k: Vodvi; hl: Hl }[]; hlid: boolean; horn: Horn }
/** Allir fasar þar sem að minnsta kosti einn vöðvi sem togar liggur yst og sést því utan frá. */
export const SPURNINGAR: Spurning[] = HREYFINGAR.flatMap((h, i) => h.ganga ? [] : h.fasar.flatMap((f, j) => {
  const a = h.lyk.findIndex((l) => l.f === j); if (a < 0) return []
  let b = a; while (b + 1 < h.lyk.length - 1 && h.lyk[b + 1].f === j) b++
  const tog = (['s', 'l'] as Tog[]).find((t) => f.togar.some((x) => x[1] === t)); if (!tog) return []
  const rett = f.togar.filter((x) => x[1] === tog).flatMap(([L, , hl]) => L.map((k) => ({ k, hl }))).sort((x, y) => VOD[x.k].lag - VOD[y.k].lag)
  return rett.some((r) => VOD[r.k].lag === 0) ? [{ i, titill: `${h.n}: ${f.n.toLowerCase()}`, bil: [h.lyk[a].t, h.lyk[b + 1].t - 0.02] as [number, number], tog, rett, hlid: new Set(rett.map((r) => r.hl)).size > 1, horn: h.horn }] : []
}))
export function stokka() { const r = SPURNINGAR.map((_, i) => i); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] } return r }
