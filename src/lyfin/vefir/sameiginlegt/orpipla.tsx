import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../../sjukdomar/Senur'
import { mjuk, slembi } from '../../../svid/Leiksvid'
import { lerp } from './grunnur'

/* Örpípla úr raunverulegum túbúlínkubbum (6DPU). Fyrir lyf sem trufla örpíplur. */
export const ALFA = '#3f8f86', BETA = '#86b98c'
export const Alfa = () => <meshPhysicalMaterial color={ALFA} roughness={0.55} clearcoat={0.35} envMapIntensity={0.4} />
export const Beta = () => <meshPhysicalMaterial color={BETA} roughness={0.55} clearcoat={0.35} envMapIntensity={0.4} />
/** 13 þræðir í hring. RAD er fjarlægð kubbs frá miðju, HAED lengd kubbs og STIGI hliðrun milli þráða, allt í hnitum líkansins. */
const PF = 13, RADIR = 9, RAD = 6.48, HAED = 4.94, STIGI = 0.55, K = 0.235, N = PF * RADIR, LAUS = 16, X0 = -4.6
/** Píplan liggur eftir x-ásnum og vaxtarendinn er til hægri. Án lyfs vex hún og hrynur á víxl, með lyfi lokast endinn og hún styttist. */
export function Orpipla({ lyf, lyflitur }: { lyf: boolean; lyflitur: string }) {
  const g = useNet('mark-kolkisin'), a = useRef<THREE.InstancedMesh>(null), b = useRef<THREE.InstancedMesh>(null), d = useRef<THREE.InstancedMesh>(null), L = useMjukt(lyf ? 1 : 0, 1), S = useRef({ t: 0, len: 5.6, stefna: 1 }), kula = useMemo(() => new THREE.SphereGeometry(1, 16, 12), [])
  const o = useMemo(() => new THREE.Object3D(), []), M = useMemo(() => new THREE.Matrix4(), []), grunn = useMemo(() => new THREE.Matrix4().makeRotationZ(-Math.PI / 2), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), s = S.current; s.t += dt
    if (lyf) s.len = Math.max(2.6, s.len - dt * (s.len > 3.2 ? 0.38 : 0.06))
    else { if (s.stefna > 0) { s.len += dt * 0.55; if (s.len > 8.3) s.stefna = -1 } else { s.len -= dt * 1.9; if (s.len < 4.2) s.stefna = 1 } }
    const setja = (i: number, sk: number, medLyfi: boolean) => {
      o.updateMatrix(); M.multiplyMatrices(grunn, o.matrix); a.current?.setMatrixAt(i, M); b.current?.setMatrixAt(i, M)
      o.translateX(1.7 * K); o.translateY(0.15 * K); o.scale.setScalar(medLyfi ? 0.72 * sk * K : 0); o.updateMatrix(); M.multiplyMatrices(grunn, o.matrix); d.current?.setMatrixAt(i, M)
    }
    for (let i = 0; i < N; i++) {
      const pf = i % PF, r = Math.floor(i / PF), h = (pf / PF) * Math.PI * 2, y = r + (pf * STIGI) / HAED, e = s.len - y, k = mjuk(-0.1, 0.75, e), laus = 1 - k
      // Kubbur við endann losnar út á við eða flýgur inn á sinn stað.
      const rad = (RAD + laus * (5 + 4 * slembi(i, 1190))) * K; o.position.set(Math.cos(h) * rad, X0 + (y * HAED + laus * 6 * (0.4 + slembi(i, 1191))) * K, Math.sin(h) * rad); o.rotation.set(0, -h, -laus * 1.1); const sk = e < -0.1 ? 0 : Math.min(1, k * 2.2); o.scale.setScalar(sk * K)
      setja(i, sk, lyf && L.current > 0.3 && e < 1.05 && slembi(i, 1192) < 0.75)
    }
    for (let j = 0; j < LAUS; j++) { const u = (slembi(j, 1193) + s.t * 0.02) % 1, x = lerp(3.4, 8, slembi(j, 1194)); o.position.set((slembi(j, 1195) - 0.5) * 6.2 + 0.2 * Math.sin(s.t * 0.7 + j), x - 1.6 + 0.8 * (u - 0.5), (slembi(j, 1196) - 0.5) * 3 - 0.6); o.rotation.set(j + s.t * 0.25, j * 2, s.t * 0.2 + j); const sk = Math.min(1, u * 8, (1 - u) * 8); o.scale.setScalar(sk * K); setja(N + j, sk * Math.min(1, L.current * 1.3), lyf && slembi(j, 1197) < 0.8) }
    for (const m of [a.current, b.current, d.current]) if (m) m.instanceMatrix.needsUpdate = true
  })
  return <>
    <instancedMesh ref={a} args={[g.pipa_a, undefined, N + LAUS]} frustumCulled={false} raycast={() => null}><Alfa /></instancedMesh>
    <instancedMesh ref={b} args={[g.pipa_b, undefined, N + LAUS]} frustumCulled={false} raycast={() => null}><Beta /></instancedMesh>
    <instancedMesh ref={d} args={[kula, undefined, N + LAUS]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial color={lyflitur} emissive={lyflitur} emissiveIntensity={0.12} roughness={0.35} clearcoat={0.6} /></instancedMesh>
  </>
}
