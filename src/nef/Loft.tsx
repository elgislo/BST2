import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { slembi } from '../svid/Leiksvid'
import { stadur } from './Likon'

export type Leid = [number, number, number][]
/** Leiðir loftsins í gegnum nefið, [z, y, x] í mm. Mest fer um ganginn undir miðju skelinni. */
export const NEDST: Leid = [[116, -46, -7], [109, -34, -7], [101, -22, -4], [90, -19, -3], [70, -21.5, -2.2], [52, -20, -2.2], [40, -18, -4], [28, -19, -5], [19.5, -28, -5], [17, -46, -5]]
export const MID: Leid = [[117, -46, -7], [110, -34, -7], [103, -17, -4], [93, -9, -3], [76, -8.4, -2.4], [58, -10.6, -2.4], [44, -12, -4], [30, -15, -5], [21, -26, -5], [18.5, -46, -5]]
export const EFST: Leid = [[117, -46, -7], [111, -34, -7], [105, -13, -4], [96, 1, -2.6], [84, 8, -2.2], [68, 9.4, -2], [54, 7.6, -2], [46, 0, -3], [34, -12, -5], [22, -24, -5], [19.5, -46, -5]]
export const ferill = (l: Leid) => new THREE.CatmullRomCurve3(l.map(([z, y, x]) => new THREE.Vector3(...stadur(z, y, x))), false, 'centripetal').getSpacedPoints(200)
export const KALT = new THREE.Color('#5fb4ff'), HEITT = new THREE.Color('#ff9a62')
/** Hve langt loftið er komið í að ná líkamshita, 0 til 1, eftir hlutfalli leiðarinnar. */
export const hitun = (u: number) => 1 - Math.exp(-Math.max(0, u - 0.12) * 6.2)
/** Loft sem streymir fram og til baka. flaedi() er jákvætt inn og neikvætt út. */
export function Loft({ leid, flaedi, n = 90, breidd = [1.5, 2.6, 2], hiti = () => 0, magn = () => 1, r = 0.05 }: { leid: Leid; flaedi: (t: number) => number; n?: number; breidd?: [number, number, number]; /** 0 kalt og 1 heitt */ hiti?: (u: number, inn: boolean) => number; magn?: () => number; r?: number }) {
  const c = useMemo(() => ferill(leid), [leid]), f = useRef(0), t0 = useRef(0), inn = useRef(true), s = useMemo(() => new Float32Array(n), [n])
  useFrame((_, dt0) => { const dt = HR.stopp ? 0 : Math.min(dt0, 0.05); t0.current += dt; const q = flaedi(t0.current); inn.current = q >= 0; f.current += q * dt })
  const uf = (i: number) => (((slembi(i, 9) + f.current * (0.8 + 0.4 * slembi(i, 4))) % 1) + 1) % 1
  return <Agnir n={n} litur="#fff" gegn={0.9} lita={(i, k) => { k.copy(KALT).lerp(HEITT, hiti(uf(i), inn.current)) }} f={(i, t, o, dt) => {
    s[i] += ((slembi(i, 1) < magn() ? 1 : 0) - s[i]) * Math.min(1, dt * 4); if (s[i] < 0.03) return false
    const u = uf(i), k = u * 199, a = Math.floor(k), v = Math.min(1, Math.abs(u - 0.5) * 2.4)
    o.position.copy(c[a]).lerp(c[a + 1], k - a); o.position.x += (slembi(i, 2) - 0.5) * breidd[0] / 10; o.position.y += (slembi(i, 3) - 0.5) * (breidd[1] / 10) * (1 - 0.3 * v) + 0.015 * Math.sin(t * 6 + i); o.position.z += (slembi(i, 5) - 0.5) * breidd[2] / 10; o.scale.setScalar(s[i] * Math.min(1, u * 16, (1 - u) * 10))
  }}><sphereGeometry args={[r, 12, 10]} /></Agnir>
}
