import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'

/** Vöðvatreflar eftir að vöðvinn hefur lengst undir álagi. sk er hlutfall skemmda: 1 er eins og eftir 70 endurtekningar með mestu áreynslu. */
export const TR = { sk: 0, m: 0 }
const NT = 9, NS = 15, N = NT * NS, L = 0.92
/** 0 heill, 1 raskaður, 2 eyðilagður. Hlutföllin 13% og 15% eru úr mælingu Lauritzen o.fl. */
const rodun = Array.from({ length: N }, (_, i) => i).sort((a, b) => slembi(a, 9) - slembi(b, 9)), stadaI = new Float32Array(N)
rodun.forEach((i, r) => { stadaI[i] = r / N })
const stig = (i: number, s: number) => { const r = stadaI[i], a = 0.15 * s, b = 0.28 * s; return r < a ? 2 : r < b ? 1 : 0 }
export function Treflar() {
  const hl = useMemo(() => { const g = new THREE.CylinderGeometry(0.29, 0.29, 1, 26, 6); g.rotateZ(Math.PI / 2); return g }, []), z = useMemo(() => { const g = new THREE.CylinderGeometry(0.315, 0.315, 0.05, 30, 1); g.rotateZ(Math.PI / 2); return g }, [])
  const mA = useMemo(() => efni('#7c1722'), []), mI = useMemo(() => efni('#dc9d97'), []), mZ = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.4, clearcoat: 0.4, envMapIntensity: 0.3 }), [])
  const korn = useMemo(() => new THREE.SphereGeometry(1, 10, 8), []), gult = useMemo(() => new THREE.Color('#ffb03a'), []), raudt = useMemo(() => new THREE.Color('#ff5a2a'), [])
  const k = useMemo(() => new Float32Array(N), [])
  useFrame((_, dt) => { TR.sk += (TR.m - TR.sk) * (1 - Math.exp(-dt * 5)); for (let i = 0; i < N; i++) k[i] += (stig(i, TR.sk) - k[i]) * (1 - Math.exp(-dt * 6)) })
  const y = (t: number) => ((t % 3) - 1) * 1.02 + (Math.floor(t / 3) - 1) * 0.3, zz = (t: number) => (Math.floor(t / 3) - 1) * -0.78
  const stada = (i: number, o: THREE.Object3D) => { const t = Math.floor(i / NS), s = i % NS; o.position.set((s - (NS - 1) / 2) * L + (t % 2) * 0.06, y(t), zz(t)); return t }
  return (
    <group position={[0.4, 0.1, 0]}>
      <Eintok n={N} geo={hl} efni={mA} f={(i, o) => { stada(i, o); const d = k[i]; o.position.y += d * 0.05 * (slembi(i, 4) - 0.5) * 2; o.position.x += d * 0.1 * (slembi(i, 5) - 0.5); o.rotation.z = d * 0.14 * (slembi(i, 6) - 0.5) * 2; o.scale.set(0.52 * (1 - 0.1 * d), 1 - 0.16 * d, 1 - 0.16 * d) }} />
      <Eintok n={N} geo={hl} efni={mI} f={(i, o) => { stada(i, o); o.position.x += L / 2; const d = k[i]; o.scale.set(0.42 * (1 + 0.1 * d), 0.93 - 0.24 * d, 0.93 - 0.24 * d) }} />
      {/* Z-línan: bein skífa sem gárast, brotnar og leysist upp */}
      <Eintok n={N} geo={z} efni={mZ} f={(i, o) => { const d = k[i], q = 1 - Math.min(1, d) * 0.94; stada(i, o); o.position.x += L / 2; if (d > 0.97) return false; o.scale.set(1, q, q) }} lita={(i, c) => c.set('#4a3a9a').lerp(gult, Math.min(1, k[i]))} />
      <Eintok n={N * 22} geo={korn} efni={mZ} f={(j, o) => { const i = Math.floor(j / 22), d = k[i]; if (d < 0.03) return false; stada(i, o); const w = slembi(j, 1) * 6.283, e = Math.min(1, d), r = 0.29 * Math.sqrt(slembi(j, 2)) * e, br = 0.055 + 0.17 * Math.max(0, d - 1); o.position.x += L / 2 + br * Math.sin(w * 2 + i) + br * (slembi(j, 3) - 0.5); o.position.y += Math.sin(w) * r; o.position.z += Math.cos(w) * r; o.rotation.z = (slembi(j, 4) - 0.5) * 1.4; const s = (0.6 + slembi(j, 5) * 0.8) * e; o.scale.set(s * 0.075, s * 0.034, s * 0.034) }}
        lita={(j, c) => { c.copy(k[Math.floor(j / 22)] > 1.2 ? raudt : gult) }} />
      <Merki position={[-1.4, 1.75, 0]} texti="Z-línur" />
    </group>
  )
}
