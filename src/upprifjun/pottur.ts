import type { Spurn } from '../svid/Prof'
import { SPURN as aexlun } from '../aexlun/gogn'
import { SPURN as bris } from '../bris/spurnbris'
import { SPURN as blodid } from '../blodid/spurn'
import { SPURN as blodras } from '../blodras/spurn'
import { SPURN as fruman } from '../fruman/gogn'
import { SPURN as grunnur } from '../grunnur/gogn'
import { SPURN as heili } from '../heili/spurn'
import { SPURN as hjarta } from '../hjarta/spurn'
import { SPURN as auga } from '../auga/spurn'
import { SPURN as botnlangi } from '../botnlangi/spurn'
import { SPURN as nef } from '../nef/spurn'
import { SPURN as eyra } from '../eyra/spurn'
import { SPURN as snertiskyn } from '../snertiskyn/gogn'
import { SPURN as utkirtlar } from '../utkirtlar/spurn'
import { SPURN as brjostid } from '../brjostid/spurn'
import { SPURN as fitan } from '../fitan/spurn'
import { SPURN as innkirtlar } from '../innkirtlar/spurn'
import { SPURN as maena } from '../maena/spurn'
import { SPURN as munnur, SPURN_RODD as rodd } from '../munnur/spurn'
import { SPURN as hudin } from '../hudin/gogn'
import { SPURN as jafnvaegi } from '../jafnvaegi/gogn'
import { SPURN as lifur } from '../lifur/spurn'
import { SPURN as lyf } from '../lyfin/spurn'
import { SPURN as magi } from '../magi/spurn'
import { SPURN as tharmar } from '../tharmar/spurn'
import { SPURN as melting } from '../melting/spurn'
import { SPURN as naering } from '../naering/spurn'
import { SPURN as ensim } from '../melting/spurnensim'
import { SPURN as nyrun } from '../nyru/spurn'
import { SPURN as ondun } from '../ondun/spurn'
import { SPURN as sjukdomar } from '../sjukdomar/spurn'
import { SPURN_STOD } from '../stodkerfi/spurn'
import { SPURN as sogaedar } from '../sogaedar/spurn'
import { SPURN as taugar } from '../taugar/spurn'
import { SPURN as vefir } from '../vefir/gogn'
import { SPURN as varnir } from '../vornir/spurn'
import { SPURN as ofnaemi } from '../ofnaemi/spurn'
import { HEILKENNI } from '../heilkenni/skra'
import { RASKANIR } from '../raskanir/skra'
import { HORMON } from '../hormon/gogn'
import { ALLIR_KAFLAR, STODKAFLAR } from '../heim/kaflar'

const val = <T,>(a: T[], n: number, ut: T) => { const u: T[] = [], b = a.filter((x) => x !== ut); while (u.length < n && b.length) u.push(b.splice(Math.floor(Math.random() * b.length), 1)[0]); return u }
/** Spurningar um hormónin eru búnar til úr gögnum kaflans. */
export const hormonaspurn = (): Spurn[] => { const K = [...new Set(HORMON.map((x) => x.k.n))], G = [...new Set(HORMON.map((x) => x.h.gerir))]; return HORMON.flatMap(({ k, h }): Spurn[] => [
  { q: `Hvaðan kemur ${h.n}${h.langt && h.langt.length > 4 ? ` (${h.langt.toLowerCase()})` : ''}?`, o: [k.n, ...val(K, 3, k.n)], x: h.kveikja, b: h.b },
  { q: `Hvað gerir ${h.n}?`, o: [h.gerir, ...val(G, 3, h.gerir)], x: `${h.n} kemur úr: ${k.n.toLowerCase()}.`, b: h.b },
]) }
export interface Pottspurn extends Spurn { k: string }
const SAFN: Record<string, Spurn[]> = { grunnur, hjarta, blodras, blodid, hudin, fitan, sogaedar, ondun, munnur, rodd, taugar, heili, maena, auga, eyra, snertiskyn, nef, utkirtlar, melting, naering, magi, tharmar, botnlangi, lifur, bris, nyrun, aexlun, brjostid, kirtlar: hormonaspurn(), innkirtlar, ensim, varnir, ofnaemi, jafnvaegi, sjukdomar, raskanir: RASKANIR.flatMap((s) => s.spurn), heilkenni: HEILKENNI.flatMap((s) => s.spurn), lyf, fruman, vefir, ...SPURN_STOD }
export const POTTUR: Pottspurn[] = Object.entries(SAFN).flatMap(([k, s]) => s.map(({ q, o, x, b, r }) => ({ q, o, x, b, r, k })))
export const PKAFLAR = Object.keys(SAFN)
export const erStod = (k: string) => k.startsWith('stod-')
/** Svæðin á líkamanum sem lýsast þegar spurt er úr stoðkerfinu. */
export const svaediKafla = (k: string) => STODKAFLAR.flatMap((f) => f.k).find((x) => x.slod === k)?.hluti ?? []
export const nafnKafla = (k: string) => ALLIR_KAFLAR.find((x) => x.slod === k)?.nafn ?? k
export const LIFKAFLA: Record<string, string> = { hjarta: 'hjarta', blodras: 'osaed', blodid: 'beinmergur', sogaedar: 'milta', ondun: 'lungu', munnur: 'tunga', rodd: 'barkakyli', taugar: 'maena', heili: 'heili', maena: 'maena', auga: 'augu', eyra: 'eyru', snertiskyn: 'heili', nef: 'nef', utkirtlar: 'munnvatn', melting: 'magi', naering: 'dausgorn', magi: 'magi', tharmar: 'dausgorn', botnlangi: 'botnlangi', lifur: 'lifur', bris: 'bris', nyrun: 'nyru', aexlun: 'leg', kirtlar: 'heiladingull', innkirtlar: 'skjaldkirtill', ensim: 'bris', varnir: 'hostarkirtill', ofnaemi: 'berkjur', jafnvaegi: 'hjarta', sjukdomar: 'berkjur', raskanir: 'heili', heilkenni: 'heili', lyf: 'heili' }

/* ---------- Árangur, geymdur í vafranum ---------- */
const LYKILL = 'liffaerin-prof'
export type Arangur = Record<string, 1 | 0>
export const lesaArangur = (): Arangur => { try { return JSON.parse(localStorage.getItem(LYKILL) ?? '{}') as Arangur } catch { return {} } }
export const geymaArangur = (a: Arangur) => { try { localStorage.setItem(LYKILL, JSON.stringify(a)) } catch { /* geymsla lokuð */ } }
