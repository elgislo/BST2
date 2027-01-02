import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { reiknaVigra } from '../../../svid/vigrar'

type P3 = [number, number, number]
/** Bogi pípunnar. Hún er opin að framan svo sjáist inn í hana. */
const A0 = THREE.MathUtils.degToRad(97), A1 = THREE.MathUtils.degToRad(263)
/** Punktur í pípu eftir x-ási: a er hornið í boganum, 0 upp og eykst aftur fyrir og niður. */
export const iPipu = (x: number, a: number, r: number): P3 => [x, Math.sin(a) * r, Math.cos(a) * r]
export const BOGI = (k: number) => A0 + (A1 - A0) * k
/** Sveigir pípuna: miðpunktur og einingarstefna þvert á hana. */
export type Leid = (u: number) => [number, number, number, number]
/**
 * Eitt lag í vegg pípu sem má breyta í hverjum ramma. inn og ut gefa geisla eftir staðnum u frá 0 til 1 og horninu k frá 0 til 1.
 * lykill() er tala sem breytist þegar þarf að reikna lögunina aftur.
 */
export function Lag({ x0 = -6.8, x1 = 6.8, n = 56, m = 44, inn, ut, efni, lykill, leid }: { x0?: number; x1?: number; n?: number; m?: number; inn: (u: number, k: number) => number; ut: (u: number, k: number) => number; efni: THREE.Material; lykill: () => number; leid?: Leid }) {
  const sidast = useRef(NaN), f = useRef({ inn, ut }); f.current = { inn, ut }
  const g = useMemo(() => {
    const g = new THREE.BufferGeometry(), W = n + 1, H = m + 1, ix: number[] = [], net = (o: number, w: number, h: number, v: boolean) => { for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const a = o + j * w + i, b = a + 1, c = a + w, d = c + 1; if (v) ix.push(a, c, b, b, c, d); else ix.push(a, b, c, b, d, c) } }
    net(0, W, H, true); net(W * H, W, H, false); net(2 * W * H, W, 2, true); net(2 * W * H + 2 * W, W, 2, false); net(2 * W * H + 4 * W, H, 2, false); net(2 * W * H + 4 * W + 2 * H, H, 2, true)
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((2 * W * H + 4 * W + 4 * H) * 3), 3)); g.setIndex(ix); return g
  }, [n, m])
  useFrame(() => {
    const l = lykill(); if (Math.abs(l - sidast.current) < 0.0015) return; sidast.current = l
    const P = g.attributes.position.array as Float32Array, F = f.current; let q = 0
    const setja = (i: number, j: number, uti: boolean) => { const u = i / n, k = j / m, a = BOGI(k), r = Math.max(0, uti ? Math.max(F.ut(u, k), F.inn(u, k)) : F.inn(u, k)); const h = Math.sin(a) * r; if (leid) { const L = leid(u); P[q++] = L[0] + L[2] * h; P[q++] = L[1] + L[3] * h } else { P[q++] = x0 + (x1 - x0) * u; P[q++] = h } P[q++] = Math.cos(a) * r }
    for (const uti of [true, false]) for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) setja(i, j, uti)
    for (const j of [0, m]) for (const uti of [true, false]) for (let i = 0; i <= n; i++) setja(i, j, uti)
    for (const i of [0, n]) for (const uti of [true, false]) for (let j = 0; j <= m; j++) setja(i, j, uti)
    g.attributes.position.needsUpdate = true; reiknaVigra(g)
  })
  return <mesh geometry={g} material={efni} frustumCulled={false} raycast={() => null} />
}
