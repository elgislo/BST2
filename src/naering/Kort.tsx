import { useMemo } from 'react'
import * as THREE from 'three'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import { LIFFAERI } from '../liffaerin/gogn'
import { Eitt, useLikan } from '../liffaerin/Senur'
import { Nofn } from '../svid/Nofn'
import type { Horn } from '../svid/Leiksvid'

type P3 = [number, number, number]
export const SMA = ['skeifugorn', 'asgorn', 'dausgorn'], RISTILL = ['botnristill', 'risristill', 'thverristill', 'fallristill', 'bugaristill']
/** Líffærin sem næringin snertir: meltingarvegurinn og þau sem geyma efnin eða bila þegar þau vantar. */
const MED = new Set([...LIFFAERI.filter((l) => l.k.includes('melting')).map((l) => l.id), 'nyru', 'skjaldkirtill', 'kalkkirtlar', 'heiladingull', 'beinmergur', 'heili', 'maena', 'hjarta', 'augu'])
const KORT = LIFFAERI.filter((l) => MED.has(l.id))
export const HORN: Horn = { fra: [0.6, 4.2, 24], a: [0, 3.6, 0] }

/** Allur líkaminn með næringarlíffærunum. Þau sem eru í `lyst` lýsa og fá nafn, hin eru dauf. */
export function Kort({ lyst, hud = 0.9, nofn = true }: { lyst: string[]; hud?: number; nofn?: boolean }) {
  const L = useLikan(), s: KroppStada = useMemo(() => ({ birta: () => 0, valid: [], merki: false, aed: () => [0.05, 0], hud }), [hud])
  const midja = (id: string) => { const l = KORT.find((x) => x.id === id)!; return l.p ?? (L.kassi[id].getCenter(new THREE.Vector3()).toArray() as P3) }
  // Ristillinn fær eitt nafn svo fimm merki hrúgist ekki saman.
  const merkt = lyst.filter((id) => !RISTILL.includes(id) || id === 'thverristill')
  return <>
    <Kroppur s={s} />
    {KORT.map((l) => <Eitt key={l.id} l={l} g={L.g} birta={lyst.includes(l.id) ? 1 : 0.12} valid={lyst.includes(l.id)} />)}
    {nofn && <Nofn listi={merkt.map((id) => { const l = KORT.find((x) => x.id === id)!; return { id, p: midja(id), texti: id === 'thverristill' ? 'Ristill' : id === 'beinmergur' ? 'Bein og beinmergur' : l.n, hlid: l.hl, bent: true } })} onSmell={() => {}} />}
  </>
}
