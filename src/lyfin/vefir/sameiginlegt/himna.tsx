import { useMemo } from 'react'
import { Agnir } from '../../../svid/Agnir'
import { slembi } from '../../../svid/Leiksvid'
import type { P3 } from './grunnur'

/** Tvöfalt fitulag frumuhimnu. gat skilar true þar sem prótein stendur og engin fita á að vera. */
export function Fitulag({ w = 15, d = 2.2, y = 0, k = 1, gat }: { w?: number; d?: number; y?: number; k?: number; gat?: (x: number, z: number) => boolean }) {
  const st = useMemo(() => { const u: P3[] = []; for (let x = -w / 2; x <= w / 2; x += 0.3) for (let z = -d; z <= 0.01; z += 0.3) if (!gat?.(x, z)) u.push([x + (slembi(u.length) - 0.5) * 0.07, y + 0.05 * Math.sin(x), z]); return u }, []), n = st.length
  return <>
    <Agnir n={n * 2} litur="#b08a68" ljos={0.03} f={(i, t, o) => { const p = st[i % n]; o.position.set(p[0], p[1] + (i < n ? 0.6 : -0.6) * k + 0.02 * Math.sin(t + i), p[2]) }}><sphereGeometry args={[0.17, 14, 10]} /></Agnir>
    <Agnir n={n * 2} litur="#7d5c40" ljos={0.02} f={(i, _t, o) => { const p = st[i % n]; o.position.set(p[0], p[1] + (i < n ? 0.28 : -0.28) * k, p[2]); o.scale.y = k * 0.7 }}><cylinderGeometry args={[0.035, 0.035, 0.78, 6]} /></Agnir>
  </>
}
