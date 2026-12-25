import { useFrame } from '@react-three/fiber'
import { useState } from 'react'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Aexli, useTimi, type Hogg } from '../Senur'
import type { Senueigindi } from '../sena'

const HOGG: [Hogg, string][] = [['tjara', 'Tjara úr tóbaksreyk'], ['utfjolu', 'Útfjólublátt ljós'], ['hpv', 'HPV-veira']]
/** Þekja þar sem stökkbreytt fruma fjölgar sér. 6 er skurðaðgerð og 7 er geislameðferð. */
export function Thekja({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, [k, setK] = useState(0), T = useTimi(k), h = HOGG[k % 3]
  useFrame(() => { if (n === 1 && T.current > 3.4) setK(k + 1) })
  return <>
    <Aexli stig={n === 6 ? 0 : n === 7 ? 3 : n} hogg={n === 1 ? { teg: h[0], n: k } : null} eydd={n === 7} merki={n === 6 ? 'Heil þekja án æxlis' : n === 7 ? 'Frumur með brotna litninga deyja' : undefined} />
    {n === 1 && <Merki position={[-0.2, 2.5, 0.6]} texti={h[1]} flokkur="fremst" />}
    {n === 7 && <group position={[0.6, 0.6, 0]}><Agnir n={34} litur="#ffe27a" ljos={1.6} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.55) % 1, x = (slembi(i, 2) - 0.5) * 3; o.position.set(x + (1 - u) * 1.9, 5 - u * 6.6, 0.75 + slembi(i, 3) * 0.4); o.rotation.z = -0.28; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><capsuleGeometry args={[0.025, 0.75, 5, 8]} /></Agnir></group>}
  </>
}
