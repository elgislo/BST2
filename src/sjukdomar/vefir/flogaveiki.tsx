import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'

/** r: hve langt frá upptökunum flogið nær. k: styrkur. d: venjuleg virkni. rit: útslag á hverri af þremur línum heilaritsins. */
const STIG = [
  { r: 0, k: 0, d: 1, rit: [0, 0, 0], merki: 'Frumurnar skjóta hver á sínum tíma' },
  { r: 0.2, k: 0.5, d: 1, rit: [0.35, 0, 0], merki: 'Ofurnæmt svæði' },
  { r: 0.5, k: 1, d: 0.8, rit: [1, 0.25, 0], merki: 'Staðbundið flog' },
  { r: 1.9, k: 1, d: 0.3, rit: [1, 1, 1], merki: 'Allur heilinn tekur þátt' },
  { r: 0, k: 0, d: 0.12, rit: [-0.7, -0.7, -0.7], merki: 'Þreyttar frumur' },
]
const UPPTOK = new THREE.Vector3(0.56, 7.42, -0.12), N = 1100
/** Bylgjurnar fara hægt um börkinn, undir einni á sekúndu, svo ljósið blikki ekki. */
const GLSL = `float d=distance(vO,fF),inni=(1.-smoothstep(fR-.14,fR,d))*fK,p=pow(.5+.5*sin(d*13.-fT*4.5),2.5),q=smoothstep(.6,.8,vs(vO*8.+vec3(0.,fT*.5,fT*.2)));
diffuseColor.rgb*=mix(.5,1.,fD)*(1.-.55*q*fD*(1.-inni))*(1.-.6*inni*p);totalEmissiveRadiance+=vec3(.04,.24,.85)*q*.5*fD*(1.-inni)+vec3(1.,.36,.03)*inni*(.06+.62*p);`
export function Flogid({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), r = useMjukt(a.r, 0.55), k = useMjukt(a.k, 1), d = useMjukt(a.d, 1), rit = [useMjukt(a.rit[0], 1.1), useMjukt(a.rit[1], 1.1), useMjukt(a.rit[2], 1.1)], T = useRef(0)
  const { e, u } = useBodefni({ a: '#c98fa2', b: '#8a4a66', tid: 7, hryf: 0.006, gljai: 0.4 }, 'flog', GLSL, { fF: UPPTOK, fR: 0, fK: 0, fT: 0, fD: 1 }), stofn = useVef({ a: '#b88a9a', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 })
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); u.fT.value = T.current; u.fR.value = r.current; u.fK.value = k.current; u.fD.value = d.current })
  /** Heilarit: óregluleg lág bylgja, eða háir og samstilltir toppar í flogi. */
  const lina = (l: number, x: number, t: number) => { const v = rit[l].current, q = x * 1.6 + t * 1.3, su = Math.sin(q * 5.1 + l * 2) * 0.5 + Math.sin(q * 8.7 + l * 5) * 0.3 + Math.sin(q * 13.3 + l) * 0.2, f = (((q * 0.9) % 1) + 1) % 1, topp = Math.exp(-(((f - 0.3) / 0.09) ** 2)) * 1.25 - Math.exp(-(((f - 0.55) / 0.13) ** 2)) * 0.55; return su * 0.075 * (v < 0 ? 1 + v : 1) + Math.max(0, v) * topp * 0.24 }
  return <group position={sima ? [0, 1.05, 0] : [0.75, 0.85, 0]} scale={sima ? 0.53 : 1}>
    <group rotation={[0.1, -1.15, 0]} scale={3.1}><group position={[0, -7.08, 0.08]}>
      {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad'].map((x) => <mesh key={x} geometry={h[x]} material={e} raycast={() => null} />)}
      {['litliheili', 'bru', 'maenukylfa', 'midheili'].map((x) => <mesh key={x} geometry={h[x]} material={stofn} raycast={() => null} />)}
      <Merki position={[0.6, 7.44, -0.12]} hlid={60} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} />
    </group></group>
    <group position={[0, -2.95, 0.6]}>
      {[0, 1, 2].map((l) => <Agnir key={l} n={N} litur={['#ffc24a', '#9fd0ff', '#b8a0f0'][l]} ljos={0.5} f={(i, t, o) => { const x = lerp(-3.7, 3.7, i / (N - 1)); o.position.set(x, 0.5 - l * 0.5 + lina(l, x, t), 0) }}><sphereGeometry args={[0.024, 8, 6]} /></Agnir>)}
      <Merki position={[-3.4, 1, 0]} texti="Heilarit" flokkur="daufur" />
    </group>
  </group>
}
