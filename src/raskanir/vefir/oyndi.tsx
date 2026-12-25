import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Heili, stada, Svid, toppur, useSima } from './sameiginlegt/Heilanet'

const D = 30, R = 24, N = D * R, B = 0.225
/** Skap 0 til 1 í hverjum kubbi. u er staða í öllu tímabilinu, z er slembitala dagsins. */
const STIG: { f: (u: number, z: number, i: number) => number; t: string; o: string; gy: number }[] = [
  { f: (u, z) => 0.52 + 0.42 * (z - 0.5) * 2 + 0.06 * Math.sin(u * 40), t: 'Góðir og slæmir dagar til skiptis', o: '24 mánuðir', gy: 0.1 },
  { f: (_u, z) => (z > 0.9 ? 0.7 : 0.3 + 0.1 * z), t: 'Lágt flesta daga', o: '24 mánuðir', gy: 0.55 },
  { f: (u, z) => (z > 0.93 ? 0.6 : 0.32 + 0.08 * z) - 0.26 * Math.min(1, toppur(u, 0.34, 0.12) * 1.5 + toppur(u, 0.78, 0.09) * 1.5), t: 'Djúpar lægðir ofan á', o: '24 mánuðir', gy: 1 },
  { f: (u, z) => { const b = u > 0.42 && u < 0.7; return b ? 0.6 + 0.3 * (z - 0.3) : z > 0.92 ? 0.6 : 0.29 + 0.09 * z }, t: 'Bati og svo bakslag', o: 'Tíu ár, hver kubbur 5 dagar', gy: 0.6 },
  { f: (u, z) => { const p = Math.min(1, u * 1.35); return z < 0.12 + 0.75 * p ? 0.55 + 0.4 * slembi(Math.round(z * 1e4), 3) : 0.32 }, t: 'Góðum dögum fjölgar', o: '24 mánuðir', gy: 0.25 },
]
const LITIR = [[0, '#3a4470'], [0.12, '#3f4a78'], [0.34, '#6f86b8'], [0.55, '#a89a8e'], [0.75, '#ffcf6a'], [1, '#ffdd8a']] as const
/** Dagatal þar sem hver kubbur er dagur. Hæð og litur sýna skapið. */
export function Dagatalid(e: Senueigindi) {
  const a = stada(STIG, e, 1), sima = useSima(), v = useRef(new Float32Array(N).fill(0.3)), fyrra = useRef(a), T = useRef(0), k = useMemo(() => LITIR.map(([x, c]) => [x, new THREE.Color(c)] as const), [])
  if (fyrra.current !== a) { fyrra.current = a; T.current = 0 }
  return <Svid>
    <Heili p={[-2.7, 2.05, -0.4]} s={1.35} ljos={{ gyrdill: ['#6f86b8', a.gy], ennisblad: ['#ffcf6a', 0.55 - a.gy * 0.5] }} blik={0.2} merki={[{ p: [0.05, 7.4, 0.35], t: 'Gyrðilbörkur', hlid: 90 }]} />
    <group position={[0.1, sima ? -0.4 : -0.5, 0]} rotation={[0.72, -0.32, 0.03]} scale={0.84}>
      <mesh position={[0, -0.09, 0]} raycast={() => null}><boxGeometry args={[D * B + 0.3, 0.12, R * B + 0.3]} /><meshPhysicalMaterial color="#2a2140" roughness={0.75} clearcoat={0.15} /></mesh>
      <Agnir n={N} litur="#fff" f={(i, _t, o, dt) => {
        if (i === 0) T.current += dt
        const r = Math.floor(i / D), d = i % D, u = i / N, m = Math.max(0.03, Math.min(1, a.f(u, slembi(i, 7), i))), nu = v.current
        if (T.current * 0.55 > u) nu[i] += (m - nu[i]) * Math.min(1, dt * 5)
        const h = 0.06 + nu[i] * 0.95; o.position.set((d - (D - 1) / 2) * B, h / 2, (r - (R - 1) / 2) * B); o.scale.set(1, h, 1)
      }} lita={(i, c) => { const x = v.current[i]; let j = 1; while (j < k.length - 1 && x > k[j][0]) j++; c.lerpColors(k[j - 1][1], k[j][1], Math.max(0, Math.min(1, (x - k[j - 1][0]) / (k[j][0] - k[j - 1][0])))).multiplyScalar(0.7) }}><boxGeometry args={[B * 0.84, 1, B * 0.84]} /></Agnir>
      <Merki position={[-1.2, 0.1, (R * B) / 2 + 0.55]} texti={a.o} flokkur="daufur" />
    </group>
    <Merki position={[1.9, 1.75, 0]} texti={a.t} flokkur={a.gy > 0.5 ? 'fremst' : ''} />
  </Svid>
}
