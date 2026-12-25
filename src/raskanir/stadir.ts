/** Staðir á líkamanum sem raskanirnar nota aftur og aftur, í hnitum likami.glb. */
import type { Ahrif } from '../lyfin/gogn'
import type { Texti } from '../sjukdomar/gerd'

type P3 = [number, number, number]
type Grunnur = Pick<Ahrif, 'n' | 'p' | 'hl'> & Partial<Ahrif>
const b = (n: string, p: P3, hl = 90, d = 7): Grunnur => ({ n, p, hl, sv: 'blettur', d }), l = (n: string, p: P3, lif: string[], hl = 90, d = 7): Grunnur => ({ n, p, hl, lif, d })
const STADIR = {
  mandla: l('Mandla', [0.25, 6.86, 0.1], ['mandla'], -90), framheili: b('Framheili', [0.2, 7.35, 0.75], -90), dreki: l('Dreki', [-0.35, 6.85, 0], ['dreki'], -90), undirstuka: l('Undirstúka', [0.05, 6.92, 0.2], ['undirstuka']), heiladingull: l('Heiladingull', [0.05, 6.55, 0.2], ['heiladingull'], 80), kongull: b('Heilaköngull', [-0.05, 6.95, -0.25], -90),
  stofn: l('Heilastofn', [0.05, 6.5, -0.1], ['heilastofn']), djupkjarnar: b('Djúpkjarnar', [0.15, 7.05, 0.15], 90), eyja: b('Eyjarbörkur', [0.42, 7.13, 0.15], 90), gyrdill: b('Gyrðilbörkur', [0.05, 7.4, 0.35], -90), umbun: b('Umbunarkjarni', [0.12, 6.83, 0.3], 90), hreyfibork: b('Hreyfibörkur', [-0.35, 7.65, 0], -90), hnakki: b('Sjónbörkur', [-0.1, 6.95, -0.85], -90), heyrnarborkur: b('Heyrnarbörkur', [0.6, 6.95, -0.05], 90), hvirfill: b('Hvirfilblað', [0.3, 7.6, -0.5], 90), ennisblad: b('Ennisblað', [0.3, 7.4, 0.55], 90),
  auga: l('Augu', [0.25, 6.65, 0.85], ['augu']), eyra: b('Eyra', [0.62, 6.55, 0.05]), andlit: b('Andlit', [0.05, 6.35, 0.85], -90), munnur: b('Munnur', [0.05, 6.05, 0.85], 90), hals: b('Háls', [0.05, 5.6, 0.6], 80, 8), velinda: b('Vélinda', [0.05, 4.7, 0.3], -90, 9),
  hjarta: l('Hjarta', [0.2, 3.95, 0.8], ['hjarta'], 90, 9), lungu: l('Lungu', [-0.75, 4, 0.5], ['lungu'], -90, 9), magi: l('Magi', [0.45, 2.6, 0.6], ['magi'], 90, 9), tharmar: b('Þarmar', [0.05, 1, 0.8], -90, 10), hettur: b('Nýrnahettur', [0.35, 2.35, 0], 90, 9), eggjastokkar: b('Eggjastokkar', [-0.4, -0.05, 0.3], -90, 9),
  blodra: b('Þvagblaðra', [0.05, -0.55, 0.75], 90, 9), endatharmur: b('Endaþarmur', [0.02, -0.75, -0.35], -90, 9), nyru: b('Nýru', [-0.5, 1.75, 0], -90, 9), botn: b('Grindarbotn', [0.02, -1.05, 0.2], 90, 9),
  maena: b('Mæna', [0.02, 3, -0.35], -90, 10), hond: b('Hendur', [2.88, -1.35, 0.45], -90, 9), bak: b('Mjóbak', [0.02, 1.4, -0.3], -90, 10), laeri: b('Læri', [0.9, -2.4, 0.3], 90, 10), fotur: b('Fótleggir', [0.95, -4.9, 0.25], 90, 10), hud: b('Húð', [2.2, 1.15, 0.35], 90, 9), handleggur: b('Handleggur', [-2.2, 1.15, 0.35], -90, 9),
} satisfies Record<string, Grunnur>
export type Stadur = keyof typeof STADIR
/** Staður í skrefinu „Hvar“. m er merkið á myndinni, an er án einkenna og med með þeim. */
export const stad = (id: Stadur, m: string, an: Texti, med: Texti, n?: string, hl?: number): Ahrif => ({ ...(STADIR[id] as Grunnur), id, m, an, med, ...(n ? { n } : {}), ...(hl ? { hl } : {}) })
/** Punktur á líkamanum fyrir einkenni. */
export const pt = (id: Stadur): P3 => STADIR[id].p
