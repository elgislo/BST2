import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { slembi } from '../svid/Leiksvid'
import { stadur } from './Likon'

/** Leiðir í sneiðinni, [z, y] í mm. */
export const NEFLEID: [number, number][] = [[118, -46], [110, -34], [103, -21], [84, -13], [60, -12], [42, -14], [28, -19], [18.5, -30], [15.5, -48], [14, -66], [15, -82], [22, -92], [24.5, -100], [23.5, -112], [18.5, -132], [12, -156]]
export const MUNNLEID: [number, number][] = [[126, -47], [112, -47], [98, -45], [82, -39], [62, -35.5], [46, -37], [30, -46], [19, -56], [14, -68], [15, -82], [22, -92], [24.5, -100], [23.5, -112], [18.5, -132], [12, -156]]
const A = new THREE.Color('#8fd4ff'), B = new THREE.Color('#ffb38a')
/** Loft sem streymir fram og til baka. hradi() er jákvæður inn og neikvæður út. */
export function Loft({ leid, hradi, magn = () => 1, n = 110, breidd = 2.4, x = -4 }: { leid: [number, number][]; hradi: (t: number) => number; magn?: () => number; n?: number; breidd?: number; x?: number }) {
  const c = useMemo(() => new THREE.CatmullRomCurve3(leid.map(([z, y]) => new THREE.Vector3(...(stadur(z, y, x) as P3))), false, 'centripetal').getSpacedPoints(160), [leid]), f = useRef(0), t0 = useRef(0), st = useMemo(() => new Float32Array(n), [n])
  useFrame((_, dt0) => { const dt = HR.stopp ? 0 : Math.min(dt0, 0.05); t0.current += dt; f.current += hradi(t0.current) * dt })
  const uf = (i: number) => (((slembi(i) + f.current * (0.85 + 0.3 * slembi(i, 4))) % 1) + 1) % 1
  return <Agnir n={n} litur="#fff" gegn={0.85} lita={(i, k) => { k.copy(A).lerp(B, Math.min(1, uf(i) * 1.7)) }} f={(i, t, o, dt) => {
    st[i] += ((slembi(i, 1) < magn() ? 1 : 0) - st[i]) * Math.min(1, dt * 4); if (st[i] < 0.03) return false
    const u = uf(i), k = u * 159, a = Math.floor(k); o.position.copy(c[a]).lerp(c[a + 1], k - a); const b = breidd / 10
    o.position.x += (slembi(i, 2) - 0.5) * 1.6 * b; o.position.y += (slembi(i, 3) - 0.5) * 2 * b + 0.02 * Math.sin(t * 5 + i); o.position.z += (slembi(i, 5) - 0.5) * 2 * b; o.scale.setScalar(st[i] * Math.min(1, u * 14, (1 - u) * 14))
  }}><sphereGeometry args={[0.062, 12, 10]} /></Agnir>
}
