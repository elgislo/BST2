/** Skrá yfir vímuefnin. Notar kortin úr Lyfjunum en breytir engu þar: hver færsla fær sitt eigið forskeyti. */
import { AHRIF, FERDIR, LYFLITUR, VIRKTEFNI } from '../lyfin/gogn'
import type { Efni, Flokkur } from './gerd'
import { afengi } from './efni/afengi'
import { amfetamin } from './efni/amfetamin'
import { kannabis } from './efni/kannabis'
import { kokain } from './efni/kokain'
import { mdma } from './efni/mdma'
import { nikotin } from './efni/nikotin'
import { opioidar } from './efni/opioidar'

export const EFNI: Efni[] = [nikotin, afengi, kokain, amfetamin, mdma, opioidar, kannabis]
export const FLOKKAR: Record<Flokkur, string> = { orvandi: 'Örvandi', roandi: 'Róandi', opioidar: 'Ópíóíðar', kannabis: 'Kannabis' }
export const lykill = (e: Efni, v: number, hluti = '') => `vima-${e.id}-${e.vorur[v].id}${hluti}`
for (const e of EFNI) e.vorur.forEach((v, i) => {
  FERDIR[lykill(e, i)] = v.ferd
  for (const [h, A, c] of [['', v.ahrif, e.litur], ['-langt', v.langt, '#ff8a5c'], ['-brad', v.brad, '#ff4a4a']] as const) {
    const k = lykill(e, i, h)
    AHRIF[k] = A; LYFLITUR[k] = c; VIRKTEFNI[k] = e.virkt
  }
})
