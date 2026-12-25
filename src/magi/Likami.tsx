import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ror, type Hluti } from '../lifur/efni'
import { useNet } from '../sjukdomar/Senur'
import { glerefni } from '../svid/Leiksvid'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { GERD, INNI, Lag, UTAN } from './efni'
import { ILIKAMA, pipa, type P3, type Stada } from './form'

/** Sameiginlegt fyrir flipana sem sýna magann í líkamanum. Hnitin eru þau sömu og í atlas.glb. */
export type Hlutur = Parameters<typeof Hluti>[0]
const HVEL = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad']
/** Líffæri úr líkani sem lýsist upp eða dofnar. */
export function Bitur({ geo, gerd, birta = 1, ljos = 0, f }: { geo: THREE.BufferGeometry; gerd: Vefjagerd; birta?: number; ljos?: number; f?: (m: THREE.Mesh, dt: number) => void }) {
  const m = useMemo(() => { const m = vefjaefni({ ...gerd, gegn: 0.99 }); m.opacity = 0; return m }, []), r = useRef<THREE.Mesh>(null)
  useEffect(() => () => m.dispose(), [m])
  useFrame((_, dt) => { const k = Math.min(1, dt * 5); m.opacity += (birta - m.opacity) * k; m.depthWrite = m.opacity > 0.5; m.emissive.copy(m.color); m.emissiveIntensity += (ljos - m.emissiveIntensity) * k; if (r.current) { r.current.visible = m.opacity > 0.015; f?.(r.current, Math.min(dt, 0.05)) } })
  return <mesh ref={r} geometry={geo} material={m} raycast={() => null} renderOrder={birta > 0.6 ? 1 : 3} />
}
/** Flökkutaugin beggja vegna, frá mænukylfu niður með vélinda. */
export const SKREYJA: P3[][] = [[[0.07, 6.32, -0.2], [0.17, 5.95, -0.08], [0.24, 5.3, 0.04], [0.2, 4.6, -0.02], [0.1, 3.9, -0.13], [0.09, 3.3, -0.1], [0.13, 3.02, 0.06], [0.22, 2.88, 0.2], [0.32, 2.72, 0.34]], [[-0.07, 6.32, -0.2], [-0.17, 5.95, -0.08], [-0.24, 5.3, 0.04], [-0.17, 4.6, -0.06], [-0.05, 3.9, -0.16], [0.02, 3.3, -0.14], [0.04, 3.02, 0.02], [0.16, 2.8, 0.12], [0.26, 2.6, 0.28]]]
export function Skreyja({ ljos }: { ljos: number }) {
  const g = useMemo(() => SKREYJA.map((p) => ror(p, 0.022, 90, 10)), [])
  return <>{g.map((x, i) => <Bitur key={i} geo={x} gerd={{ a: '#f2d46a', b: '#a8842a', tid: 6, hryf: 0.01 }} ljos={ljos} />)}</>
}
export function Utlina({ styrkur = 0.4 }: { styrkur?: number }) {
  const g = useNet('likami'), m = useMemo(() => glerefni('#ffb9a0', styrkur), [])
  return <mesh geometry={g.hud} material={m} raycast={() => null} renderOrder={6} />
}
export function Heili({ ljos = 0, stofn = 0, birta = 1 }: { ljos?: number; stofn?: number; birta?: number }) {
  const g = useNet('heili'), a: Vefjagerd = { a: '#e4a9a0', b: '#a8605e', tid: 7, hryf: 0.012, gljai: 0.6 }
  return <>{HVEL.map((k) => <Bitur key={k} geo={g[k]} gerd={a} ljos={ljos} birta={birta} />)}<Bitur geo={g.litliheili} gerd={{ a: '#d09088', b: '#8e4a4c', tid: 14, hryf: 0.02 }} birta={birta} /><Bitur geo={g.bru} gerd={{ a: '#e8c8a8', b: '#a87e60', tid: 9 }} /><Bitur geo={g.maenukylfa} gerd={{ a: '#f0c890', b: '#b0803e', tid: 9 }} ljos={stofn} /></>
}
/** Maginn og skeifugörnin á sínum stað í líkamanum. */
export function MagiILikama({ stada, birta = 1, ljos }: { stada?: () => Stada; birta?: number; ljos?: number }) {
  const p = useMemo(() => pipa(), []), g = useNet('atlas')
  return <><group {...ILIKAMA}><Lag val={{ geisli: birta > 0.6 ? UTAN : INNI }} gerd={GERD.hala} birta={birta} stada={stada} valid={!!ljos} /><Bitur geo={p} gerd={{ a: '#dd8a62', b: '#a9543a', tid: 2.2, hryf: 0.02 }} birta={birta} /></group><Bitur geo={g.velinda} gerd={{ a: '#c97868', b: '#96483f', tid: 9, hryf: 0.014 }} birta={birta} /></>
}
