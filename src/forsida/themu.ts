import { useSyncExternalStore } from 'react'
import { SIMAMAL } from '../svid/simamal'
import { bidjaUmSamstillingu, setjaStillingar } from '../glosur/google'

/** Litaþemu forsíðunnar. Nýtt þema er ein lína. scripts/birtuskil.mjs athugar að textinn sé læsilegur. */
export interface Thema { id: string; nafn: string; ljost: boolean; v: { bg: string; flot: string; flot2: string; lina: string; blek: string; daufur: string; aks: string; hnappur: string; hnappurT: string } }
export const THEMU: Thema[] = [
  { id: 'vin', nafn: 'Vínrautt', ljost: false, v: { bg: '#120812', flot: '#26111b', flot2: '#43202c', lina: '#5a3540', blek: '#fdeee9', daufur: '#cfb1ac', aks: '#ffb7a6', hnappur: '#fdeee9', hnappurT: '#3a0f18' } },
  { id: 'midnaetti', nafn: 'Miðnætti', ljost: false, v: { bg: '#080d18', flot: '#131c2c', flot2: '#20304a', lina: '#33455f', blek: '#eef4fb', daufur: '#a3b6cd', aks: '#6fd0ea', hnappur: '#e6f2fa', hnappurT: '#0c1f30' } },
  { id: 'kol', nafn: 'Kol', ljost: false, v: { bg: '#0d0d0e', flot: '#1b1b1d', flot2: '#303033', lina: '#46464a', blek: '#f5f4f2', daufur: '#b5b3af', aks: '#f2bd5c', hnappur: '#f5f4f2', hnappurT: '#1b1b1d' } },
  { id: 'dagur', nafn: 'Dagsbirta', ljost: true, v: { bg: '#edf2f8', flot: '#ffffff', flot2: '#dde8f4', lina: '#b9c8d9', blek: '#132338', daufur: '#4a5d75', aks: '#1c5f9e', hnappur: '#17456f', hnappurT: '#ffffff' } },
  { id: 'ros', nafn: 'Rós', ljost: true, v: { bg: '#f8ecec', flot: '#fffafa', flot2: '#f3dcdd', lina: '#dcbcbf', blek: '#37121b', daufur: '#71484f', aks: '#a32445', hnappur: '#7a1d36', hnappurT: '#ffffff' } },
  { id: 'salvia', nafn: 'Salvía', ljost: true, v: { bg: '#e9f1ea', flot: '#fbfefb', flot2: '#d6e6d9', lina: '#b2c9b7', blek: '#14291d', daufur: '#46604f', aks: '#1f6b45', hnappur: '#1d5438', hnappurT: '#ffffff' } },
]
/** Sama svarta útlit og kaflarnir hafa í síma. Sést aðeins þar og gildir þar til annað er valið. */
export const SVART: Thema = { id: 'svart', nafn: 'Svart', ljost: false, v: { bg: '#000000', flot: '#101010', flot2: '#262626', lina: '#383838', blek: '#ffffff', daufur: '#b5b5b5', aks: '#aa88ff', hnappur: '#1c1c1c', hnappurT: '#ffffff' } }

const LYKILL = 'bst2.stillingar'
/** t er hvenær valið var gert. Nýjasta valið gildir þegar tvö tæki eru ósammála. */
interface Val { g: string; t: number }
const gilt = (v: unknown): v is Val => { const x = v as Val | undefined; return typeof x?.g === 'string' && Number.isFinite(x.t) }
const lesa = (): Val => { try { const v = (JSON.parse(localStorage.getItem(LYKILL) ?? '{}') as { thema?: unknown }).thema; if (gilt(v)) return v } catch { /* geymsla lokuð */ } return { g: THEMU[0].id, t: 0 } }
let val = lesa()
const hl = new Set<() => void>(), til = (id: string) => id === SVART.id || THEMU.some((x) => x.id === id)
const setja = (v: Val) => { val = v; try { localStorage.setItem(LYKILL, JSON.stringify({ thema: v })) } catch { /* geymsla lokuð */ } hl.forEach((f) => f()) }

export function veljaThema(id: string) { if (id === val.g) return; setja({ g: id, t: Date.now() }); bidjaUmSamstillingu() }
const SIMI = matchMedia(SIMAMAL)
export const useThema = () => {
  const id = useSyncExternalStore((f) => { hl.add(f); SIMI.addEventListener('change', f); return () => { hl.delete(f); SIMI.removeEventListener('change', f) } }, () => (SIMI.matches ? (val.t ? val.g : SVART.id) : val.g))
  return SIMI.matches && id === SVART.id ? SVART : THEMU.find((x) => x.id === id) ?? THEMU[0]
}

addEventListener('storage', (e) => { if (e.key === LYKILL) { val = lesa(); hl.forEach((f) => f()) } })
/** Ber valið saman við stillingar.json í Drive. Skilar nýju innihaldi ef þessi vél er með nýrra val, annars null. */
export function samraema(sky: unknown) {
  const o = sky && typeof sky === 'object' ? sky as Record<string, unknown> : {}, s = gilt(o.thema) ? o.thema : null
  if (s && s.t >= val.t) { if (s.t > val.t && til(s.g)) setja({ g: s.g, t: s.t }); return null }
  return val.t ? { ...o, thema: val } : null
}
setjaStillingar(samraema)
