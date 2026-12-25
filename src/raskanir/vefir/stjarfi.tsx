import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { Braut, ekki, Heili, Hjarta, lysa, Manneskja, stada, Svid, useSima, type P3 } from './sameiginlegt/Heilanet'

/** of: hreyfisvæði ofvirkt, nidur: hreyfiboð sem komast niður, gaba: bremsuboð, m: hreyfimynstur mannsins, hiti: 0 til 1, pu: púls í myndinni. */
const STIG = [
  { of: 0.4, nidur: 1, gaba: 0.7, m: 'gengur', hiti: 0, pu: 1, t: 'Hreyfir sig að vild', f: '', litur: '#b9a3cf' },
  { of: 1, nidur: 0.05, gaba: 0.12, m: 'frosinn', hiti: 0, pu: 1.1, t: 'Heldur sömu stellingu', f: 'fremst', litur: '#9fa6c4' },
  { of: 1, nidur: 0.8, gaba: 0.12, m: 'aftur', hiti: 0.1, pu: 1.4, t: 'Sama hreyfing aftur og aftur', f: 'fremst', litur: '#c9a08c' },
  { of: 1, nidur: 0.1, gaba: 0.05, m: 'stifur', hiti: 1, pu: 2.4, t: 'Stífur með háan hita', f: 'fremst', litur: '#d8805e' },
  { of: 0.45, nidur: 0.9, gaba: 1, m: 'losnar', hiti: 0, pu: 1, t: 'Losnar um hreyfinguna', f: '', litur: '#a9cdb8' },
] as const
const ST: P3 = [-1.75, -0.85, -0.2]
/** Hreyfiboðin stöðvast við hlið í heilastofni og manneskjan frýs í miðri hreyfingu. */
export function Frosinn(e: Senueigindi) {
  const a = stada(STIG, e, 1), sima = useSima(), O = useMjukt(a.nidur > 0.5 ? 1 : 0, 1.4), H = useMjukt(a.hiti, 0.9), hl = useRef<(THREE.Mesh | null)[]>([]), g = useMemo(() => lysa('#c05a4a', 0.2), []), litir = useMemo(() => [new THREE.Color('#c05a4a'), new THREE.Color('#5fae88')], [])
  useFrame(() => { hl.current.forEach((m, i) => { if (m) m.position.x = (i ? 1 : -1) * (0.19 + 0.26 * O.current) }); g.color.lerpColors(litir[0], litir[1], O.current); g.emissive.copy(g.color) })
  return <Svid>
    <Heili p={[-1.75, 1.45, 0]} s={2.15} blik={a.of > 0.8 ? 1 : 0.3} ljos={{ hreyfiborkur: ['#ff7a5a', a.of * 0.85], gyrdill: ['#ff7a5a', a.of * 0.5], djupkjarnar: ['#4fae80', a.gaba * 0.4] }}
      leidir={[{ k: [[0.1, 7.65, 0.02], [0.08, 7.1, 0], [0.04, 6.7, -0.1], [0.02, 6.05, -0.16]], litur: '#8fd0ff', magn: 0.9, n: 50 }, { k: [[0.15, 7.05, 0.15], [0.2, 7.35, 0.12], [0.12, 7.62, 0.04]], litur: '#8fe0b0', magn: a.gaba, n: 40 }]}
      merki={[{ p: [0.1, 7.68, 0.02], t: a.of > 0.8 ? 'Hreyfisvæði ofvirkt' : 'Hreyfisvæði', hlid: sima ? 30 : 110, f: a.of > 0.8 ? 'fremst' : 'daufur', sima: true }, { p: [0.15, 7.05, 0.15], t: a.gaba < 0.3 ? 'Vantar bremsuboð' : 'GABA', hlid: -115, f: a.gaba > 0.9 ? 'fremst' : 'daufur' }]} />
    <Braut l={{ k: [ST, [-1.7, -1.7, -0.1], [-0.6, -2.1, -0.1], [0.7, -1.3, 0], [1.85, -0.25, 0]], litur: '#8fd0ff', magn: a.nidur, n: 70, hradi: 0.32 }} i={5} r={0.05} rorR={0.03} />
    <group position={[-1.75, -0.95, -0.1]}>{[0, 1].map((i) => <mesh key={i} ref={(m) => { hl.current[i] = m }} material={g} raycast={ekki}><boxGeometry args={[0.42, 0.22, 0.6]} /></mesh>)}</group>
    {a.nidur < 0.5 && <Merki position={[-1.75, -0.95, 0.2]} texti="Boðin stoppa" flokkur="lina fremst" hlid={sima ? -20 : -80} />}
    <Manneskja net="mid" p={[2.1, 0.05, 0]} s={0.265} snun={[0, -0.55, 0]} litur={a.litur} glod={a.hiti > 0.5 ? '#ff5a2a' : '#000000'}
      stelling={(t) => a.m === 'gengur' ? { haegri: 0.4 * Math.sin(t * 2.4), vinstri: -0.4 * Math.sin(t * 2.4), armarF: 0.3 + 0.25 * Math.sin(t * 1.2), armarU: 0.15 + 0.15 * Math.sin(t * 0.9), hofud: 0.1 * Math.sin(t) }
        : a.m === 'frosinn' ? { armarF: 1.35, armarU: 0.4, hofud: 0.28, haegri: 0.18 }
        : a.m === 'aftur' ? { armarF: 0.9 + 0.75 * Math.sign(Math.sin(t * 5)), armarU: 0.25, hofud: 0.22 * Math.sign(Math.sin(t * 5)) }
        : a.m === 'stifur' ? { armarF: 0.75, armarU: 0.15, hofud: -0.3, titr: 0.9 }
        : { armarF: 0.55 + 0.55 * Math.cos(t * 1.1), armarU: 0.3 + 0.2 * Math.sin(t * 0.8), haegri: 0.25 * Math.sin(t * 1.6), vinstri: -0.25 * Math.sin(t * 1.6) }} />
    <Agnir n={50} litur="#ffb347" ljos={0.4} gegn={0.5} r={0.05} f={(i, t, o) => { if (slembi(i, 1) > H.current) return false; const u = (slembi(i, 2) + t * 0.35) % 1; o.position.set(2.1 + (slembi(i, 3) - 0.5) * 1.7, -1.9 + 4.4 * u, 0.4 * (slembi(i, 4) - 0.5)); o.scale.setScalar(Math.sin(u * Math.PI)) }} />
    <Hjarta p={[4, 1.15, 0.2]} s={0.75} pu={a.pu} merki={sima ? undefined : a.pu > 2 ? 'Hraður púls' : 'Púls'} />
    <Merki position={[2.1, -2.72, 0.4]} texti={a.t} flokkur={a.f} />
  </Svid>
}
