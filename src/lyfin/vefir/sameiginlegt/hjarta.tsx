import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useVef } from '../../../sjukdomar/Senur'
import type { P3 } from './grunnur'

/* ---------- Hjarta sem slær ---------- */
/** Hlutar hjartalíkansins og litir þeirra. */
export const HJH: Record<string, [string, string]> = { sleglaveggur: ['#c0453f', '#7a1f24'], vgattveggur: ['#c4605a', '#802c30'], hgattveggur: ['#b8584f', '#742a2c'], osaed: ['#e0564e', '#96282a'], lungnastofn: ['#5a78c8', '#2f4488'], lungnaslagaedar: ['#5a78c8', '#2f4488'], lungnablaaedar: ['#d8605a', '#8e2c2e'], efriholaed: ['#5570c0', '#2c4080'], nedriholaed: ['#5570c0', '#2c4080'], vkransaed: ['#ff7a62', '#b03a30'], hkransaed: ['#ff7a62', '#b03a30'], hjartablaaedar: ['#6a86d8', '#3a5098'] }
const SLEG = new Set(['sleglaveggur', 'vkransaed', 'hkransaed', 'hjartablaaedar'])
/** Stærð hjartans í senunum og staður sínushnútsins. */
export const HK = 4.3, HNU: P3 = [-0.36 * HK, 0.4 * HK, 0.5]
/** Einn hluti hjartans. sl er samdráttur slegla og ga samdráttur gátta. */
export function Hjartahluti({ g, n, s }: { g: THREE.BufferGeometry; n: string; s: React.RefObject<{ sl: number; ga: number }> }) {
  const e = useVef({ a: HJH[n][0], b: HJH[n][1], tid: 7, hryf: 0.012, gljai: 0.55 }), m = useRef<THREE.Mesh>(null)
  useFrame(() => { const o = m.current; if (!o) return; const k = SLEG.has(n) ? s.current.sl : /gatt/.test(n) ? s.current.ga : -0.35 * s.current.sl; o.scale.set(1 - k, 1 - k * 0.8, 1 - k) })
  return <mesh ref={m} geometry={g} material={e} raycast={() => null} />
}
