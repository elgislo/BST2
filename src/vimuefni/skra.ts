/** Skrá yfir vímuefnin. Notar kortin úr Lyfjunum en breytir engu þar: hver færsla fær sitt eigið forskeyti. */
import { AHRIF, FERDIR, LYFLITUR, VIRKTEFNI } from '../lyfin/gogn'
import type { Efni, Flokkur } from './gerd'
import { afengi } from './efni/afengi'
import { amfetamin } from './efni/amfetamin'
import { ghb } from './efni/ghb'
import { cbdEfni, kannabis } from './efni/kannabis'
import { greip, sykur } from './efni/annad'
import { ketamin } from './efni/ketamin'
import { kava } from './efni/kava'
import { betel, khat } from './efni/khat'
import { koffin } from './efni/koffin'
import { kratom } from './efni/kratom'
import { phenibut } from './efni/phenibut'
import { tianepin } from './efni/tianepin'
import { kokain } from './efni/kokain'
import { mdma } from './efni/mdma'
import { nikotin } from './efni/nikotin'
import { ofskynjun } from './efni/ofskynjun'
import { opioidar } from './efni/opioidar'
import { roandi } from './efni/roandi'
import { sterar } from './efni/sterar'

export const EFNI: Efni[] = [nikotin, koffin, khat, betel, afengi, ghb, roandi, phenibut, kava, kokain, amfetamin, mdma, opioidar, kratom, tianepin, kannabis, ofskynjun, ketamin, sterar, cbdEfni, sykur, greip]
export const FLOKKAR: Record<Flokkur, string> = { orvandi: 'Örvandi', roandi: 'Róandi', opioidar: 'Ópíóíðar', kannabis: 'Kannabis', skynjun: 'Breyta skynjun', frammistada: 'Vöðvar og frammistaða', annad: 'Annað' }
export const lykill = (e: Efni, v: number, hluti = '') => `vima-${e.id}-${e.vorur[v].id}${hluti}`
/** Heiti allra skrefa efnisins í réttri röð, líka þeirra sem aðeins ein vara á. */
export const SKREF: Record<string, string[]> = Object.fromEntries(EFNI.map((e) => {
  const T: string[] = []
  for (const v of e.vorur) { let j = -1; for (const { t } of v.skref) { const k = T.indexOf(t); if (k < 0) T.splice(++j, 0, t); else j = k } }
  return [e.id, T]
}))
/** Vörurnar flokkaðar eftir því sem skjárinn sýnir á þessu skrefi. Vörur með sama innihald lenda í sama hópi, svo valið birtist aðeins þar sem munur er. */
export function hopar(e: Efni, t: string, st: number, stod?: string): number[][] {
  const H = new Map<string, number[]>()
  e.vorur.forEach((v, j) => {
    const s = v.skref.find((x) => x.t === t)
    if (!s) return
    const x = s.sena?.startsWith('hradi') ? j : s.g === 'ferd' ? v.ferd.find((y) => y.id === stod) ?? v.ferd : s.g === 'likami' ? [null, v.ahrif, v.langt][st] : s.g === 'brad' ? v.brad : s.g === 'tolur' ? v.tolur : s
    const k = JSON.stringify(x); H.set(k, [...(H.get(k) ?? []), j])
  })
  return [...H.values()]
}
for (const e of EFNI) e.vorur.forEach((v, i) => {
  FERDIR[lykill(e, i)] = v.ferd
  for (const [h, A, c] of [['', v.ahrif, e.litur], ['-an', v.ahrif.filter((a) => a.an), e.litur], ['-langt', v.langt, '#ff8a5c'], ['-brad', v.brad, '#ff4a4a']] as const) {
    const k = lykill(e, i, h)
    AHRIF[k] = A; LYFLITUR[k] = c; VIRKTEFNI[k] = e.virkt
  }
})
