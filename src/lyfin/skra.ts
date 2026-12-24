/** Skrá yfir öll lyf kaflans. Hver skrá í lyf/ kemur sjálfkrafa inn, svo hér þarf engu að breyta þegar lyf bætist við. */
import type { Afbrigdi, Lyfjagogn, Skref } from './gerd'
import { AHRIF, FERDIR, LYFLITUR, VIRKTEFNI } from './gogn'

const AUKASKREF: Skref = { t: 'Aukaverkanir', g: 'auka' }
/** Aukaverkanir koma á eftir Áhrifunum í hverju lyfi. */
const medAuka = <T extends Afbrigdi>(l: T): T => ({ ...l, skref: l.skref.flatMap((s) => (s.g === 'ahrif' ? [s, AUKASKREF] : [s])) })

const skrar = import.meta.glob<Record<string, Lyfjagogn>>('./lyf/*.ts', { eager: true })
export const LYFIN: Lyfjagogn[] = Object.entries(skrar).map(([f, m]) => {
  const id = f.slice(6, -3), l = m[id]
  if (l?.id !== id) throw new Error(`${f} á að flytja út ${id} með sama id`)
  return { ...medAuka(l), afbrigdi: l.afbrigdi?.map(medAuka) }
}).sort((a, b) => a.n.localeCompare(b.n, 'is'))
export const LYF: Record<string, Lyfjagogn> = Object.fromEntries(LYFIN.map((l) => [l.id, l]))

// Ferdin.tsx og Folk.tsx fletta upp í þessum töflum eftir id. Vímuefnin skrá sín efni í þær á sama hátt.
for (const l of LYFIN.flatMap((x) => [x, ...(x.afbrigdi ?? [])]) as Lyfjagogn[]) { FERDIR[l.id] = l.ferd; AHRIF[l.id] = l.ahrif; LYFLITUR[l.id] = l.litur; VIRKTEFNI[l.id] = l.virkt ?? l.efni }
