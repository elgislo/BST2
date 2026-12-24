/** Spurningar fyrstu lyfjanna. Stóra prófið í upprifjun/pottur.ts notar þær. */
import type { Spurn } from '../svid/Prof'
import { concerta } from './lyf/concerta'
import { elvanse } from './lyf/elvanse'
import { ibufen } from './lyf/ibufen'
import { krabbalyf } from './lyf/krabbalyf'
import { zoloft } from './lyf/zoloft'

/** Spurningar sem eiga ekki við eitt ákveðið lyf. */
export const ALMENNAR: Spurn[] = [
  { q: 'Af hverju er lyf borið saman við lyfleysu þegar aukaverkanir eru taldar?', o: ['Fólk fær líka einkenni á gervilyfi', 'Lyfleysa læknar aukaverkanir', 'Lyfleysa er sterkara lyf', 'Þá þarf færri þátttakendur'], x: 'Munurinn á hópunum sýnir hvað lyfið sjálft bætir við. Í einni samantekt fengu 27 af 100 aukaverkun á íbúprófeni en 32 af 100 á lyfleysu.', r: ['kellstein'] },
]
export const SPURN: Spurn[] = [...[concerta, elvanse, zoloft, ibufen, krabbalyf].flatMap((l) => l.spurn), ...ALMENNAR]
