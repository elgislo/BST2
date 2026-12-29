import { useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Hluti } from '../lifur/efni'
import { useNet } from '../sjukdomar/Senur'
import type { Horn } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'
import { vefjaefni } from '../svid/vefur'
import { cm, Himna, HUD, MJO, SPONG } from './Eyra'
import { BLADKA, HLUTAR, UMGJORD } from './hlutar'

/** Hægra eyrað utan frá, opnað og innan frá. Notað í kynningunni og í nafnaleiknum. */
export type Syn = 'utan' | 'opid' | 'innra'
export const HORN: Record<Syn, Horn> = {
  utan: { fra: [-20, 1.4, 5], a: MJO ? [-3.4, -0.9, 0.1] : [-3.4, 0, 0.1] },
  opid: { fra: MJO ? [-1.5, 1.6, 19] : [-1.5, 1.6, 14.5], a: MJO ? [-0.6, -1.6, 0] : [-0.6, -0.2, 0] },
  innra: { fra: MJO ? [0.2, 1, 7] : [-0.2, 1, 5.9], a: MJO ? [0.7, -0.35, 0] : [0.55, 0.15, 0] },
}
/** Blaðkan er skorin við z = 0 þegar eyrað er opnað og sárið fær lit brjósksins. */
function Bladka({ skurdur, valid, onVelja, syn }: { skurdur: boolean; syn: boolean; valid: boolean; onVelja: () => void }) {
  const g = useNet('eyra'), pl = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, -1), 3), []), m = useMemo(() => { const m = vefjaefni({ ...HUD, gegn: 0.99 }); m.clippingPlanes = [pl]; return m }, [pl]), sar = useMemo(() => new THREE.MeshBasicMaterial({ color: '#8fb4c0', side: THREE.BackSide, clippingPlanes: [pl] }), [pl])
  useFrame(({ gl }, dt) => { gl.localClippingEnabled = true; const k = Math.min(1, dt * 3); pl.constant += ((skurdur ? 0 : 3) - pl.constant) * k; m.emissive.copy(m.color); m.emissiveIntensity += ((valid ? 0.2 : 0.01) - m.emissiveIntensity) * k; m.opacity += ((syn ? 1 : 0) - m.opacity) * k; m.visible = m.opacity > 0.02; sar.visible = m.opacity > 0.5 })
  return <group><mesh geometry={g.eyrad} material={m} onClick={(e) => { if (e.delta < 6 && m.visible && e.point.z < pl.constant) { e.stopPropagation(); onVelja() } }} /><mesh geometry={g.eyrad} material={sar} raycast={() => null} /></group>
}
export function Opid({ syn, valid, onVelja }: { syn: Syn; valid: string; onVelja: (id: string) => void }) {
  const g = useNet('eyra'), ut = syn === 'utan'
  return <group>
    <Bladka skurdur={!ut} syn={syn !== 'innra'} valid={!ut && valid === 'blodka'} onVelja={() => !ut && onVelja('blodka')} />
    <Hluti geo={g.bein} gerd={SPONG} birta={ut ? 0 : 1} />
    {UMGJORD.map(([k, e]) => <Hluti key={k} geo={g[k]} gerd={e} birta={ut ? 0 : 1} />)}
    {HLUTAR.slice(1).filter((h) => h.net.length).map((h) => h.net.map((n) => <Hluti key={n} geo={g[n]} gerd={h.gerd} birta={ut ? 0 : 1} valid={valid === h.id} onVelja={ut ? undefined : () => onVelja(h.id)} />))}
    {!ut && <Himna valid={valid === 'hljodhimna'} onVelja={() => onVelja('hljodhimna')} />}
  </group>
}
/** Nöfn á hlutunum. Með `spurt` sést aðeins hlutinn sem spurt er um, með spurningarmerki þar til búið er að svara. */
export function Nafnasyn({ syn, valid, onSmell, spurt }: { syn: Syn; valid: string; onSmell?: (id: string) => void; spurt?: 'nafn' | 'svar' }) {
  const L = (syn === 'utan' ? BLADKA : HLUTAR).filter((x) => (syn !== 'innra' || !['blodka', 'hlust', 'kokhlust', 'taug7'].includes(x.id)) && (!(MJO || spurt) || x.id === valid))
  return <Nofn listi={L.map((x) => ({ id: x.id, p: cm(x.p), texti: spurt === 'nafn' ? '?' : x.n, hlid: x.hl, bent: x.id === valid }))} onSmell={onSmell} jadar={44} />
}
