import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { smellur } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import type { Vefjagerd } from '../svid/vefur'
import { HF, HN, HR, HU, leggja, NAFLI } from './snid'

export { MJO } from '../lifur/efni'
/** 1 eining = 10 mm. */
export const cm = (p: readonly number[]): P3 => [p[0] / 10, p[1] / 10, p[2] / 10]
export const BEIN: Vefjagerd = { a: '#e2cfa6', b: '#a5825a', tid: 1.4, hryf: 0.02, gljai: 0.25 }
export const SPONG: Vefjagerd = { a: '#e6d3ac', b: '#7a5238', tid: 1.6, hryf: 0.02, gljai: 0.15 }
export const HUD: Vefjagerd = { a: '#d99a7e', b: '#a8644e', tid: 1.6, hryf: 0.006, gljai: 0.3 }
export const SLIM: Vefjagerd = { a: '#c8645e', b: '#8a343a', tid: 2.4, hryf: 0.01, gljai: 0.8, tvihlida: true }
export const BRJOSK: Vefjagerd = { a: '#bcd8e0', b: '#7fa6b4', tid: 2.2, hryf: 0.01, gljai: 0.5 }
export const KUD: Vefjagerd = { a: '#8a78d0', b: '#4c3c94', tid: 1.8, hryf: 0.01, gljai: 0.7 }
export const BOGI: Vefjagerd = { a: '#58a8d8', b: '#2c6492', tid: 1.8, hryf: 0.008, gljai: 0.7 }
export const TAUG: Vefjagerd = { a: '#f2dc9a', b: '#c0964a', tid: 4, hryf: 0.01, gljai: 0.5 }
export const VODVI: Vefjagerd = { a: '#b8443c', b: '#6e201e', tid: 6, hryf: 0.012, gljai: 0.6 }

/** Hljóðhimnan sem keila með naflann innst. r er 0 í miðju og 1 við brún. */
export const himnudypt = (r: number) => NAFLI * (1 - r) ** 1.25 * (1 + 0.25 * r)
export const ahimnu = (r: number, w: number, ut = 0): P3 => cm(leggja([0, 0, 0], [HU, HR * r * Math.cos(w)], [HF, HR * r * Math.sin(w)], [HN, ut - himnudypt(r)]))
/** sveifla segir hve langt inn himnan er dregin í mm, eftir geisla og horni. */
export function Himna({ sveifla, birta = 0.5, litur = '#d8c4b4', valid, onVelja }: { sveifla?: (r: number, w: number, t: number) => number; birta?: number; litur?: string; valid?: boolean; onVelja?: () => void }) {
  const R = 16, W = 48, yfir = useRef(false)
  const geo = useMemo(() => { const g = new THREE.BufferGeometry(), I: number[] = [], P: number[] = []; for (let j = 0; j <= R; j++) for (let i = 0; i <= W; i++) P.push(...ahimnu(j / R, (i / W) * Math.PI * 2)); for (let j = 0; j < R; j++) for (let i = 0; i < W; i++) { const a = j * (W + 1) + i, c = a + W + 1; I.push(a, c, a + 1, a + 1, c, c + 1) } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g }, [])
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.28, clearcoat: 1, transparent: true, opacity: birta, side: THREE.DoubleSide, depthWrite: false, emissive: '#ff9a7a', emissiveIntensity: 0.04 }), [])
  const hr = useMemo(() => new THREE.TorusGeometry(HR / 10, 0.02, 12, 60), []), q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...HN)), [])
  useFrame(({ clock }) => {
    m.opacity += (birta + (valid ? 0.25 : 0) - m.opacity) * 0.1; m.emissiveIntensity += ((valid ? 0.4 : yfir.current ? 0.25 : 0.04) - m.emissiveIntensity) * 0.15; m.color.set(litur)
    if (!sveifla) return; const p = geo.attributes.position.array as Float32Array, t = clock.elapsedTime
    for (let j = 0; j <= R; j++) for (let i = 0; i <= W; i++) { const r = j / R, w = (i / W) * Math.PI * 2, v = ahimnu(r, w, -sveifla(r, w, t)), k = (j * (W + 1) + i) * 3; p[k] = v[0]; p[k + 1] = v[1]; p[k + 2] = v[2] }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals()
  })
  return <group><mesh geometry={geo} material={m} renderOrder={4} frustumCulled={false} {...smellur({ onVelja, yfir: (b) => { yfir.current = b } })} /><mesh geometry={hr} quaternion={q} raycast={() => null}><meshPhysicalMaterial color="#c8a890" roughness={0.5} /></mesh></group>
}
