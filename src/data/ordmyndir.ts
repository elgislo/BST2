import { BEYGING, type Ordfaersla } from './ord/gerd'

const SKRAR = import.meta.glob<{ default: Ordfaersla[] }>(['./ord/*.ts', '!./ord/gerd.ts'], { eager: true })
export const TEXTAORD: Ordfaersla[] = Object.values(SKRAR).flatMap((s) => s.default)
export const myndir = (m: string): string[] => m.split(',').flatMap((x) => {
  const [stofn, fl] = x.trim().split(':')
  if (!fl) return [stofn]
  if (!BEYGING[fl]) throw new Error(`Óþekktur beygingarflokkur: ${x}`)
  const ut = BEYGING[fl].split(' ').map((e) => stofn + (e === '_' ? '' : e))
  // „viðtaki“ fær ö í þágufalli fleirtölu: viðtökum.
  return fl === 'ki' && stofn.endsWith('viðtak') ? [...ut, ...['ökum', 'ökunum'].map((e) => stofn.slice(0, -2) + e)] : ut
})

/** Fyrsta orð hverrar orðmyndar vísar á allar myndir sem byrja á því, þá lengstu fyrst. */
const TRE = new Map<string, [mynd: string, o: Ordfaersla][]>()
/** Orðmyndir sem tvær færslur eigna sér. Prófunin (scripts/ordaprof.mjs) kvartar yfir þeim. */
export const TVITEKID: string[] = []
const ORD = /[\p{L}\d]+/u, STAFUR = /[\p{L}\d]/u
{
  const sed = new Map<string, Ordfaersla>()
  for (const o of TEXTAORD) for (const mynd of new Set(myndir(o.m).map((x) => x.toLowerCase()))) {
    const f = sed.get(mynd)
    if (f) { if (f !== o) TVITEKID.push(`${mynd}: ${f.n} / ${o.n}`); continue }
    sed.set(mynd, o)
    const l = ORD.exec(mynd)![0], r = TRE.get(l) ?? []
    r.push([mynd, o]); TRE.set(l, r)
  }
  for (const r of TRE.values()) r.sort((a, b) => b[0].length - a[0].length)
}

export type Biti = string | { ord: string; o: Ordfaersla }
/** Klýfur texta í venjulegan texta og orð með skýringu. Hvert orð er aðeins merkt í fyrsta sinn (sed geymir þau sem eru komin). */
export function finnaOrd(t: string, sed = new Set<string>()): Biti[] {
  const ut: Biti[] = [], lagt = t.toLowerCase(), leit = /[\p{L}\d]+/gu
  let sidast = 0
  for (let m = leit.exec(lagt); m; m = leit.exec(lagt)) {
    // Aftari hluti samsetts orðs með bandstriki er ekki sjálfstætt orð.
    if (m.index && lagt[m.index - 1] === '-' && STAFUR.test(lagt[m.index - 2] ?? '')) continue
    const f = TRE.get(m[0])?.find(([mynd]) => {
      const e = m.index + mynd.length
      return lagt.startsWith(mynd, m.index) && !STAFUR.test(lagt[e] ?? '') && !(lagt[e] === '-' && STAFUR.test(lagt[e + 1] ?? ''))
    })
    if (!f) continue
    const e = m.index + f[0].length
    leit.lastIndex = e
    if (sed.has(f[1].n)) continue
    sed.add(f[1].n)
    if (m.index > sidast) ut.push(t.slice(sidast, m.index))
    ut.push({ ord: t.slice(m.index, e), o: f[1] }); sidast = e
  }
  if (sidast < t.length) ut.push(t.slice(sidast))
  return ut
}
