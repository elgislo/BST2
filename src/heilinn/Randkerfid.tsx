/** Senan í flipanum Tilfinningar og umbun: hlutar randkerfisins inni í gegnsæjum berki,
 * umbunarbrautin út frá miðheilanum og óttakeðjan frá möndlungi niður í heilastofninn.
 * Netin eru úr heili.glb. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet } from '../sjukdomar/Senur'
import { glerefni } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from '../lifur/efni'
import { Braut } from './Heilamynd'
import { HLUTAR, HLUTI, OTTI, UMBUN, UMBUNARSTOD, type Hluti } from './tilfinning'

const BORKUR = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili']
const STOFN = ['bru', 'maenukylfa']

/** Einn hluti randkerfisins. Hann lýsir þegar hann er valinn eða virkur. */
function Hlutinn({ id, virkni, onSmell }: { id: Hluti; virkni: () => number; onSmell?: () => void }) {
  const h = HLUTI[id], g = useNet('heili')
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: h.litur, roughness: 0.4, clearcoat: 0.4, emissive: h.litur, emissiveIntensity: 0.1, transparent: true, opacity: 0.9 }), [h.litur])
  useFrame(() => { const v = virkni(); m.emissiveIntensity += (0.08 + v * 0.8 - m.emissiveIntensity) * 0.12; m.opacity += (0.62 + v * 0.35 - m.opacity) * 0.12 })
  if (!g[h.net]) return null
  return <mesh geometry={g[h.net]} material={m} renderOrder={3}
    onClick={onSmell && ((e) => { e.stopPropagation(); onSmell() })}
    onPointerOver={onSmell && (() => { document.body.style.cursor = 'pointer' })}
    onPointerOut={onSmell && (() => { document.body.style.cursor = '' })} />
}

export function Randsena({ valid, onVelja, virkni, brautir, mandla = true, merkt }: {
  valid: Hluti | null
  onVelja?: (h: Hluti) => void
  /** Hve sterkt hver hluti lýsir núna. */
  virkni?: (h: Hluti) => number
  /** Hvaða brautir eru dregnar og hve sterkar þær eru. */
  brautir?: 'umbun' | 'otti'
  styrkur?: () => number
  mandla?: boolean
  /** Hvaða hlutar eru merktir. Sjálfgefið allir. */
  merkt?: Hluti[]
}) {
  const g = useNet('heili')
  const gler = useMemo(() => glerefni('#ffb0a4', 0.08), [])
  const stofn = useMemo(() => glerefni('#ffd9b0', 0.2), [])
  const synd = HLUTAR.filter((h) => h.id !== 'mandla' || mandla)
  const v = (h: Hluti) => (virkni ? virkni(h) : valid === h ? 1 : 0)
  const merki = merkt ?? HLUTAR.map((h) => h.id)
  return <group>
    {BORKUR.map((n) => g[n] && <mesh key={n} geometry={g[n]} material={gler} raycast={() => null} renderOrder={6} />)}
    {STOFN.map((n) => g[n] && <mesh key={n} geometry={g[n]} material={stofn} raycast={() => null} renderOrder={5} />)}
    {synd.map((h) => <Hlutinn key={h.id} id={h.id} virkni={() => v(h.id)} onSmell={onVelja && (() => onVelja(h.id))} />)}
    {brautir === 'umbun' && UMBUN.map((p, i) => <Braut key={i} p={p} litur="#7fe0b0" magn={() => v('midheili')} n={10} hradi={0.5} r={0.008} />)}
    {brautir === 'otti' && mandla && OTTI.map((p, i) => <Braut key={i} p={p} litur="#ff7ab8" magn={() => (i ? v('undirstuka') : v('mandla'))} n={10} hradi={0.6} r={0.008} />)}
    {brautir === 'umbun' && <Merki position={[UMBUNARSTOD[0], UMBUNARSTOD[1] + 0.26, UMBUNARSTOD[2]]} texti="Umbunarstöðin" hlid={-52} flokkur="lina" ord="Umbunarstöð" />}
    {synd.filter((h) => merki.includes(h.id)).map((h) => (!MJO || h.id === valid) && <Merki key={`m${h.id}`} texti={h.n}
      position={[h.p[0], h.p[1] + h.dy, h.p[2]]} hlid={h.hl} flokkur={valid === h.id ? 'lina fremst' : 'lina'}
      onSmell={onVelja && (() => onVelja(h.id))} />)}
  </group>
}

/** Klukka sem telur lotuna frá 0 upp í lengd og byrjar upp á nýtt. */
export function useLota(lengd: number, ganga: boolean) {
  const t = useRef(0)
  useFrame((_, dt) => { if (ganga) t.current = (t.current + Math.min(dt, 0.05)) % lengd })
  return t
}
