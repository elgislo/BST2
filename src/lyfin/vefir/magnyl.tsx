import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { AEDX, TR, TKULA, OpinSlagaed } from './sameiginlegt/aedar'
import { lerp, type P3 } from './sameiginlegt/grunnur'

/** Yfirborð skellunnar, eða æðaveggsins þar sem skellan er ekki. */
const skelluY = (x: number, z: number) => { const q = 1 - ((x - AEDX) / 1.75) ** 2 - (z / 1.35) ** 2; return Math.max(-Math.sqrt(Math.max(0.05, TR * TR - z * z)), q > 0 ? -TR + 0.95 * Math.sqrt(q) : -9) }
const FLP = Array.from({ length: 118 }, (_, i) => { const p = TKULA(i, 250); if (i % 3 === 0) p.normalize().multiplyScalar(0.96); p.z = Math.abs(p.z) * (i % 5 ? 1 : -0.6); return p }).sort((a, b) => a.length() + a.y * 0.4 - b.length() - b.y * 0.4)
const FLN = 13
export function Slagtappi({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), T = useRef(0), sl = useRef(lyf), S = useRef({ g: 0, f: 0 }), hopur = useRef<THREE.Group>(null), [lokud, setLokud] = useState(false), lo = useRef(false)
  const sk = useVef({ a: '#c2a24a', b: '#7a5c26', tid: 3, hryf: 0.05, gljai: 0.35 }), rifa = useVef({ a: '#7c2430', b: '#4a1018', tid: 5, hryf: 0.05, gljai: 0.2 })
  const sg = useMemo(() => new THREE.SphereGeometry(1, 60, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), []), rg = useMemo(() => { const c = new THREE.CatmullRomCurve3([-0.62, -0.35, -0.12, 0.14, 0.4, 0.66].map((x, i) => new THREE.Vector3(AEDX + x, skelluY(AEDX + x, 0.28 + (i % 2 ? 0.13 : -0.07)) + 0.005, 0.28 + (i % 2 ? 0.13 : -0.07)))); return new THREE.TubeGeometry(c, 60, 0.085, 10) }, [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), s = S.current; if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += d
    const t = T.current % 20; s.g = lyf ? mjuk(0.5, 4, T.current) * (FLN / FLP.length) : Math.min(1, 0.09 * mjuk(0.5, 2.5, t) + 0.91 * mjuk(2.5, 12, t)) * (1 - mjuk(19, 20, t)); s.f += d * (lyf ? 1 : 1 - 0.93 * mjuk(0.35, 0.95, s.g))
    const k = 1 - 0.13 * (lyf ? 0 : mjuk(0.1, 0.7, s.g)); hopur.current?.scale.set(1, k, k); const n = !lyf && s.g > 0.9; if (n !== lo.current) { lo.current = n; setLokud(n) }
  })
  const flstad = (i: number, o: THREE.Vector3) => { const p = FLP[i], z = p.z * 1.3, x = AEDX + 0.05 + p.x * 1.55; o.set(x, Math.min(TR - 0.12 - 0.3 * z * z, skelluY(x, z) + 0.06 + p.y * 2.15), z) }
  const renna = (i: number, r: number, o: THREE.Vector3) => {
    const u = (slembi(i, 260) + S.current.f * 0.075 * (0.8 + 0.4 * slembi(i, 261))) % 1, a = slembi(i, 262) * 6.283, q = Math.sqrt(slembi(i, 263)) * (TR - r), x = -6.2 + u * 12.4, z = Math.min(0.95, Math.cos(a) * q), dx = (x - AEDX) / 1.7, hae = Math.abs(dx) < 1 ? Math.sqrt(1 - dx * dx) * 2.1 * mjuk(0, 1, S.current.g) : 0, m = skelluY(x, z) + hae + r
    o.set(x, lerp(m, Math.max(m, TR - r), Math.min(1, Math.max(0, (Math.sin(a) * q + TR) / (2 * TR)))), z); return Math.min(1, u * 14, (1 - u) * 14) * (m > TR - r * 0.2 ? 0 : 1)
  }
  return <group position={sima ? [0.3, 1, 0] : [0.7, 0.2, 0]} rotation={[0.16, -0.16, 0]} scale={sima ? 0.66 : 0.98}><group ref={hopur}>
    <OpinSlagaed />
    <mesh geometry={sg} material={sk} position={[AEDX, -TR, 0]} scale={[1.75, 0.95, 1.35]} raycast={() => null} /><mesh geometry={rg} material={rifa} raycast={() => null} />
    <Agnir n={95} litur="#b81a26" ljos={0.2} f={(i, t, o) => { const k = renna(i, 0.24, o.position); o.rotation.set(t * 0.5 * (1 - 0.8 * S.current.g) + i, i, i * 2); o.scale.setScalar(0.24 * k) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={26} litur="#d6a850" ljos={0.05} f={(i, t, o) => { const k = renna(i + 400, 0.16, o.position); o.rotation.set(i + t * 0.4, i, i * 2); o.scale.setScalar(0.15 * k) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    <Agnir n={FLP.length} litur="#d6a850" ljos={0.03} f={(i, _t, o) => { const k = Math.min(1, Math.max(0, (S.current.g * FLP.length - i) / 2)); if (k <= 0) return false; flstad(i, o.position); o.position.x -= 1.6 * (1 - k); o.position.y += 0.7 * (1 - k); o.rotation.set(i * 1.3, i, i * 0.7); o.scale.setScalar(0.235 * Math.min(1, k * 3)) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    <Agnir n={lyf ? 0 : 60} litur="#ff5ad0" ljos={0.8} r={0.05} f={(i, t, o) => { const n = Math.floor(S.current.g * FLP.length); if (n < 4 || slembi(i, 270) > 0.35 + S.current.g) return false; const u = (slembi(i, 271) + t * 0.3) % 1, a = (slembi(i, 272) - 0.5) * 2.6; flstad(Math.floor(slembi(i, 273) * n), o.position); o.position.x += Math.sin(a) * u * 1.6; o.position.y = Math.min(TR - 0.1, o.position.y + Math.cos(a) * u * 1); o.position.z += 0.25 + 0.5 * u; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
  </group>
    <Merki position={[AEDX - 1.35, -1.4, 0.75]} hlid={-130} texti="Skella í æðaveggnum" flokkur="lina" />
    <Merki position={lyf ? [AEDX + 0.35, -0.45, 0.8] : [AEDX + 0.5, 0.35, 0.9]} hlid={45} texti={lyf ? 'Aðeins fáar flögur festast' : lokud ? 'Æðin er stífluð' : 'Flögur hópast að'} flokkur="lina fremst" />
  </group>
}
/* ---------- Blóðflögum skipt út eftir síðustu töflu ---------- */
const DFL = Array.from({ length: 46 }, (_, i) => ({ d: 2 + 12 * ((i * 17) % 46 + 0.5) / 46, a: slembi(i, 280) * 6.283, q: Math.sqrt(slembi(i, 281)) * (TR - 0.35), u: (i + 0.5) / 46 })), MK: P3 = [-2.2, 1.75, 0]
export function Flogudagar({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), T = useRef(0), sl = useRef(lyf), [dagur, setDagur] = useState(0), df = useRef(0), mk = useRef<THREE.Group>(null)
  const umfr = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c79ad8', transparent: true, opacity: 0.42, roughness: 0.35, clearcoat: 0.5, depthWrite: false }), []), kj = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.03, gljai: 0.4 })
  const ug = useMemo(() => { const q = new THREE.IcosahedronGeometry(1, 20), p = q.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const k = 1 + 0.09 * Math.sin(v.x * 7 + 1) * Math.cos(v.y * 6) + 0.05 * Math.sin(v.z * 11 + v.x * 5); p.setXYZ(i, v.x * k, v.y * k, v.z * k) } q.computeVertexNormals(); return q }, [])
  const d = () => (sl.current ? Math.min(14, Math.max(0, T.current - 1.2) * 1.05) : 0)
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); const n = Math.floor(d() + 0.001); if (n !== df.current) { df.current = n; setDagur(n) } if (mk.current) { mk.current.rotation.y = 0.25 * Math.sin(T.current * 0.3); mk.current.scale.setScalar(1 + 0.012 * Math.sin(T.current * 1.4)) } })
  const stad = (i: number, t: number, o: THREE.Vector3) => { const q = DFL[i], u = (q.u + t * 0.012) % 1; o.set(-5.6 + u * 11.2, Math.sin(q.a) * q.q, Math.min(0.9, Math.cos(q.a) * q.q)); return Math.min(1, u * 16, (1 - u) * 16) }
  const gamalt = (i: number) => 1 - mjuk(DFL[i].d - 0.7, DFL[i].d, d()), nytt = (i: number) => mjuk(DFL[i].d - 0.5, DFL[i].d + 0.6, d()), v = useMemo(() => new THREE.Vector3(), []), P = useMemo(() => new THREE.Vector3(MK[0] + 0.5, MK[1] + 1.15 - 0.5, 0.6), [])
  return <group position={sima ? [0.3, 0.75, 0] : [0.7, 0, 0]} scale={sima ? 0.66 : 1.05}>
    <group position={[0, -1.15, 0]} rotation={[0.12, 0, 0]}><OpinSlagaed />
      <Agnir n={70} litur="#a81824" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 290) + t * 0.02) % 1, a = slembi(i, 291) * 6.283, q = Math.sqrt(slembi(i, 292)) * (TR - 0.24); o.position.set(-5.8 + u * 11.6, Math.sin(a) * q, Math.min(0.35, Math.cos(a) * q)); o.rotation.set(i + t * 0.2, i, i * 2); o.scale.setScalar(0.2 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
      <Agnir n={46} litur="#7d7a96" f={(i, t, o) => { const k = stad(i, t, o.position) * gamalt(i); if (k < 0.01) return false; o.rotation.set(1 + 0.4 * Math.sin(t * 0.4 + i), i, 0.3 * Math.sin(i)); o.scale.setScalar(0.27 * k) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
      <Agnir n={46} litur="#ff8a3c" ljos={0.7} f={(i, t, o) => { const k = stad(i, t, o.position) * gamalt(i); if (k < 0.01) return false; o.position.z += 0.24; o.scale.setScalar(k) }}><sphereGeometry args={[0.065, 14, 10]} /></Agnir>
      <Agnir n={46} litur="#e0b050" ljos={0.12} f={(i, t, o) => { const n = nytt(i); if (n < 0.01) return false; const k = stad(i, t, v); o.position.lerpVectors(P, v, n); o.position.z += 0.9 * Math.sin(n * Math.PI); o.rotation.set(1 + 0.4 * Math.sin(t * 0.4 + i), i, 0.3 * Math.sin(i)); o.scale.setScalar(0.28 * Math.min(1, n * 6) * Math.max(k, 1 - n)) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
      {/* Á lyfinu: hver ný flaga hittir næstu töflu og dofnar */}
      {[0, 1].map((e) => <Agnir key={e} n={5} litur={e ? '#7d7a96' : '#e0b050'} ljos={e ? 0 : 0.12} f={(i, t, o) => { if (sl.current) return false; const u = (i / 5 + t * 0.07) % 1, hitt = u > 0.55; if (hitt !== !!e) return false; v.set(-1.4 + i * 0.95, 0.2 + 0.4 * Math.sin(i * 2), 1); o.position.lerpVectors(P, v, mjuk(0, 0.5, u)); o.rotation.set(1.1, i, 0.2); o.scale.setScalar(0.28 * Math.min(1, u * 10, (1 - u) * 8)) }}><primitive object={g.flaga} attach="geometry" /></Agnir>)}
      <Agnir n={26} litur="#ffd24a" ljos={0.35} f={(i, t, o) => { if (sl.current && T.current > 1.6) return false; const u = (slembi(i, 293) + t * 0.05) % 1; o.position.set(-5.4 + u * 10.8, (slembi(i, 294) - 0.5) * 2.2, 0.6 + 0.5 * slembi(i, 295)); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9) * (sl.current ? 1 - mjuk(0.2, 1.6, T.current) : 1)) }}><capsuleGeometry args={[0.05, 0.12, 8, 12]} /></Agnir>
    </group>
    <group position={MK}><group ref={mk}><mesh geometry={ug} material={umfr} scale={[1.35, 1.05, 1.05]} raycast={() => null} renderOrder={3} /><mesh geometry={g.risakjarni} material={kj} scale={0.75} raycast={() => null} /></group></group>
    <Merki position={[MK[0] + 1.1, MK[1] + 0.35, 0.5]} hlid={50} texti="Risakjarnafruma í beinmerg" flokkur="lina" />
    <Merki position={sima ? [2.4, 0.75, 0.6] : [2.9, 1.35, 0.6]} texti={!lyf ? 'Tekið daglega' : dagur ? `Dagur ${dagur}` : 'Síðasta taflan'} flokkur="fremst" />
  </group>
}
