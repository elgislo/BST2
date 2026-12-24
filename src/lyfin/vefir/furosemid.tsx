import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Nyrungur, NYRA, type EfniId } from '../../nyru/Nyrungur'
import { type P3, lerp } from './sameiginlegt/grunnur'

/* ---------- Nýrungurinn með stíflaða saltferju ---------- */
export function Lykkjan({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), [gildi, setGildi] = useState<boolean | null>(null)
  useEffect(() => { NYRA.syki = false; NYRA.adh = 0.8; NYRA.a = 0.8; NYRA.stifla = lyf ? 1 : 0; setGildi(lyf); return () => { NYRA.stifla = 0; NYRA.adh = 0.5 } }, [lyf])
  return <group position={sima ? [-0.35, 1.75, 0] : [0.75, 0.75, 0]} scale={sima ? 0.4 : 0.57}>
    {gildi !== null && <Nyrungur key={String(gildi)} efni={SALTVATN} vatnslag />}
    <Merki position={[1.3, -1.6, 0.3]} hlid={-140} texti={lyf ? 'Saltið kemst ekki út' : 'Salt fer út í merginn'} flokkur="lina fremst" />
    <Merki position={[-3.7, 5.1, 0.3]} texti="Æðahnoðri" flokkur="daufur" />
  </group>
}
const SALTVATN: EfniId[] = ['natrium', 'vatn']
/* ---------- Vökvi í lungnablöðrum ---------- */
const LBR = 1.75, LBP: P3[] = [[-2.15, 0.85, 0], [2.05, 0.95, -0.15]]
/** Vökvi neðst í kúlu. haed er frá -1 (tómt) til 1 (full). */
function Pollur({ haed }: { haed: () => number }) {
  const R = LBR - 0.06, NU = 22, NA = 56, m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#6fc3ea', transparent: true, opacity: 0.6, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), [])
  const g = useMemo(() => { const q = new THREE.BufferGeometry(), I: number[] = []; q.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NU + 7) * (NA + 1) * 3), 3)); for (let i = 0; i < NU + 6; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j; I.push(a, a + 1, a + NA + 1, a + 1, a + NA + 2, a + NA + 1) } q.setIndex(I); return q }, [])
  useFrame(({ clock }) => {
    const h = Math.max(-0.995, haed()) * R, p = g.attributes.position as THREE.BufferAttribute, t = clock.elapsedTime, a1 = Math.acos(-h / R)
    for (let i = 0, k = 0; i < NU + 7; i++) for (let j = 0; j <= NA; j++, k++) {
      const a = (j / NA) * Math.PI * 2; let r: number, y: number
      if (i <= NU) { const f = (i / NU) * a1; r = Math.sin(f) * R; y = -Math.cos(f) * R } else { r = Math.sin(a1) * R * (1 - (i - NU) / 6); y = h }
      const x = Math.cos(a) * r, z = Math.sin(a) * r; if (i >= NU) y += 0.035 * Math.sin(x * 2.6 + t * 1.7) * Math.cos(z * 2.2 + t * 1.2) * (1 - (r / R) ** 4); p.setXYZ(k, x, y, z)
    }
    p.needsUpdate = true; g.computeVertexNormals()
  })
  return <mesh geometry={g} material={m} raycast={() => null} renderOrder={3} />
}
export function Lungnabjugur({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), H = useMjukt(lyf ? -0.985 : 0.12, 0.35), L = useMjukt(lyf ? 1 : 0, 0.4), B = useRef<(THREE.Group | null)[]>([])
  const e = useVef({ a: '#e8a59a', b: '#a8565c', tid: 2.6, hryf: 0.02, gljai: 0.5, tvihlida: true }), kj = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }), skel = useMemo(() => new THREE.SphereGeometry(LBR, 64, 48, Math.PI, Math.PI), []), rond = useMemo(() => new THREE.TorusGeometry(LBR, 0.075, 16, 90), [])
  const bogi = useMemo(() => new THREE.CatmullRomCurve3(([[-6.4, -2.15, 0.25], [-4.3, -1.75, 0.3], [-2.2, -1.62, 0.35], [-0.1, -1.95, 0.3], [2, -1.55, 0.3], [4.2, -1.75, 0.3], [6.4, -2.3, 0.2]] as P3[]).map((p) => new THREE.Vector3(...p))), []), rg = useMemo(() => new THREE.TubeGeometry(bogi, 160, 0.56, 32), [bogi]), rm = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8505a', transparent: true, opacity: 0.32, roughness: 0.25, clearcoat: 0.6, depthWrite: false }), []), bf = useNet('blodfrumur'), v = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ clock }) => B.current.forEach((g, i) => { if (g) g.scale.setScalar(1 + (0.012 + 0.03 * L.current) * Math.sin(clock.elapsedTime * 1.3 + i * 0.3)) }))
  return <group position={sima ? [0.35, 1.05, 0] : [0.75, 0.25, 0]} scale={sima ? 0.62 : 1}>
    {LBP.map((p, i) => <group key={i} position={p}><group ref={(m) => { B.current[i] = m }}>
      <mesh geometry={skel} material={e} raycast={() => null} /><mesh geometry={rond} material={e} raycast={() => null} />
      {[0.5, 1.7, 2.9, 4.1, 5.4].map((a, k) => <mesh key={k} position={[Math.cos(a + i) * LBR, Math.sin(a + i) * LBR, 0.03]} rotation={[0, 0, a + i]} scale={[0.55, 1.5, 0.7]} material={kj} raycast={() => null}><sphereGeometry args={[0.13, 18, 14]} /></mesh>)}
      <Pollur haed={() => H.current} />
    </group></group>)}
    <mesh geometry={rg} material={rm} raycast={() => null} renderOrder={4} />
    <Agnir n={34} litur="#c8262c" ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 300) + t * 0.035) % 1; bogi.getPoint(u, o.position); o.position.y += (slembi(i, 301) - 0.5) * 0.6; o.position.z += (slembi(i, 302) - 0.5) * 0.5; o.rotation.set(t * 0.5 + i, i, i * 2); o.scale.setScalar(0.21 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={48} litur="#6fc8ff" ljos={0.4} r={0.06} f={(i, t, o) => { const inn = slembi(i, 303) < L.current, u0 = (slembi(i, 304) + t * 0.11) % 1, u = inn ? 1 - u0 : u0, b = LBP[i % 2]; if (inn && H.current < -0.93) return false; bogi.getPoint(((b[0] + 6.4 + (slembi(i, 305) - 0.5) * 2) / 12.8), v); o.position.set(lerp(v.x, b[0] + (slembi(i, 306) - 0.5) * 1.8, u), lerp(v.y + 0.2, b[1] - LBR + 0.45 + 0.4 * slembi(i, 307), u), lerp(0.7, 0.35, u)); o.scale.setScalar(Math.min(1, u0 * 6, (1 - u0) * 6)) }} />
    <Agnir n={64} litur="#ff5a4a" ljos={0.7} r={0.065} f={(i, t, o) => {
      const b = LBP[i % 2], h = b[1] + H.current * LBR, u = (slembi(i, 310) + t * 0.12) % 1, x = b[0] + (slembi(i, 311) - 0.5) * 2.1, y0 = b[1] + 0.35 + slembi(i, 312) * 1; const bl = L.current > 0.6, fer = bl ? i % 3 !== 0 : i % 9 === 0
      if (!fer) { o.position.set(x + 0.15 * Math.sin(t + i), Math.max(y0, h + 0.15) + 0.12 * Math.cos(t * 1.2 + i), 0.3 * slembi(i, 313)); return }
      const k = mjuk(0, 1, u); o.position.set(x, lerp(Math.max(y0, h + 0.15), -1.75, k), lerp(0.2, 0.75, k)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6))
    }} />
    <Merki position={[LBP[0][0] + 1.25, LBP[0][1] + 1.25, 0.2]} hlid={35} texti="Lungnablaðra" flokkur="lina" />
    <Merki position={[LBP[0][0], LBP[0][1] - 0.55, 0.9]} texti={lyf ? 'Vökvinn fer aftur í blóðið' : 'Vökvi í blöðrunni'} flokkur="fremst" />
    <Merki position={[4.4, -2.6, 0.4]} texti="Háræð" flokkur="daufur" />
  </group>
}
