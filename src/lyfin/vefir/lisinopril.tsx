import { useMemo } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P3, lerp, Skurdur } from './sameiginlegt/grunnur'

/* ---------- Háræð í lungum: ACE klippir angíótensín I ---------- */
const HAR = 2.15, HAO = Math.PI * 0.29
const ACEP: { p: P3; r: number }[] = [[-2.9, -1], [-1.35, 1], [0.35, -1], [1.95, 1], [3.6, -1]].map(([x, s]) => ({ p: [x, s * 1.42, -0.15], r: s > 0 ? Math.PI : 0 }))
/** Perlufesti úr amínósýrum. Perla númer fra til og með til í keðju af lengdinni n. */
const festi = (n: number, fra: number, til: number) => mergeGeometries(Array.from({ length: til - fra + 1 }, (_, k) => new THREE.SphereGeometry(0.088, 12, 9).translate((fra + k - (n + 1) / 2) * 0.135, 0.055 * Math.sin((fra + k) * 1.25), 0.04 * Math.cos((fra + k) * 1.25))))
export function Acelungu({ lyf }: { lyf: boolean }) {
  const ga = useNet('mark-lisinopril'), L = useMjukt(lyf ? 1 : 0, 0.9), ev = useVef({ a: '#8fb8d8', b: '#34587c', tid: 2.4, hryf: 0.03 }), vg = useVef({ a: '#dd8d86', b: '#8a3f44', tid: 2, hryf: 0.02, gljai: 0.5, tvihlida: true }), lo = useVef({ a: '#e9b3ab', b: '#9a5a5c', tid: 1.6, hryf: 0.02, gljai: 0.3, tvihlida: true })
  const V = useMemo(() => ACEP.map(({ p, r }) => { const s = r ? -1 : 1; return new THREE.Vector3(p[0] - 0.154 * 0.3 * s, p[1] - 0.168 * 0.3 * s, p[2] + 0.42) }), [])
  const h = useMemo(() => { const s = new THREE.Shape(); s.absarc(0, 0, HAR + 0.16, HAO, 2 * Math.PI - HAO, false); s.absarc(0, 0, HAR, 2 * Math.PI - HAO, HAO, true); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 17, bevelEnabled: false, curveSegments: 60, steps: 50 }); g.translate(0, 0, -8.5); g.rotateY(-Math.PI / 2); return g }, [])
  const f = useMemo(() => ({ bol: festi(10, 1, 8), hali: festi(10, 9, 10), bra: festi(9, 1, 7), brh: festi(9, 8, 9) }), []), a = useMemo(() => new THREE.Vector3(), [])
  /** Leið inn um háræðina, að ensíminu og út hinum megin. Skilar hvort keðjan var klippt. */
  const leid = (i: number, t: number, o: THREE.Object3D, fr: number) => {
    const u = (slembi(i, fr) + t * 0.062) % 1, v = V[(i * 3 + fr) % V.length], laus = slembi(i, fr + 6) < L.current * 0.93, k1 = mjuk(0.02, 0.46, u), k2 = mjuk(0.55, 1, u), y0 = (slembi(i, fr + 1) - 0.5) * 2.4, y1 = (slembi(i, fr + 2) - 0.5) * 2.6
    a.copy(v); if (laus) { a.y *= 0.25 + 0.25 * slembi(i, fr + 3); a.z += 0.25 }
    o.position.set(lerp(lerp(-8.4, a.x, k1), 8.4, k2), lerp(lerp(y0, a.y, k1), y1, k2) + 0.07 * Math.sin(t * 1.6 + i), lerp(lerp(0.5, a.z, k1), 0.7, k2))
    o.rotation.set(0.4 * Math.sin(t + i), 0, lerp(0.6 * Math.sin(i * 2 + t * 0.5), 0.15, k1 * (1 - k2))); return { u, klippt: !laus && u > 0.5, w: mjuk(0.5, 0.78, u) }
  }
  return <group position={[0.7, 0, 0]}>
    <mesh geometry={h} material={vg} raycast={() => null} />
    {[[-3.4, 4.9, -1.4], [1.3, 5.1, -1.7], [5.6, 4.8, -1.3], [-1.3, -5, -1.6], [3.6, -4.9, -1.3]].map((p, i) => <mesh key={i} position={p as P3} material={lo} raycast={() => null}><sphereGeometry args={[2.42, 48, 32]} /></mesh>)}
    <Agnir n={16} litur="#8d5a9c" ljos={0.12} f={(i, _t, o) => { const e = i % 2 ? 1 : -1, x = -7 + i * 0.95; o.position.set(x, e * Math.sin(HAO) * (HAR + 0.02), Math.cos(HAO) * (HAR + 0.02)); o.rotation.set(e * -(Math.PI / 2 - HAO), 0, 0); o.scale.set(0.42, 0.15, 0.2) }}><sphereGeometry args={[1, 24, 16]} /></Agnir>
    <Agnir n={26} litur="#c92a32" ljos={0.12} f={(i, t, o) => { const u = (slembi(i) + t * (0.035 + 0.02 * slembi(i, 4))) % 1; o.position.set((u - 0.5) * 16, (slembi(i, 1) - 0.5) * 2.2, -0.75 - slembi(i, 2) * 0.7); o.rotation.set(t * 0.5 + i, i * 2, 0); o.scale.set(0.42, 0.16, 0.42) }}><sphereGeometry args={[1, 22, 14]} /></Agnir>
    {ACEP.map(({ p, r }, i) => <group key={i} position={p} rotation={[0, 0, r]} scale={0.3}><mesh geometry={ga.mark} material={ev} raycast={() => null} /><Skurdur g={ga.mark_flotur} litur="#b4cce0" /></group>)}
    <Agnir n={46} litur="#b9a7ff" ljos={0.55} f={(i, t, o) => { const s = leid(i, t, o, 1); if (s.klippt) return false }}><primitive object={f.bol} attach="geometry" /></Agnir>
    <Agnir n={46} litur="#ff5f92" ljos={0.7} f={(i, t, o) => { const s = leid(i, t, o, 1); if (!s.klippt) return false }}><primitive object={f.bol} attach="geometry" /></Agnir>
    <Agnir n={46} litur="#b9a7ff" ljos={0.55} f={(i, t, o) => { const s = leid(i, t, o, 1); if (s.klippt) { o.position.x += 0.5 * s.w; o.position.y -= Math.sign(o.position.y) * 0.8 * s.w; o.position.z += 0.5 * s.w; o.rotation.z += 2 * s.w; o.scale.setScalar(1 - mjuk(0.6, 1, s.w)) } }}><primitive object={f.hali} attach="geometry" /></Agnir>
    <Agnir n={22} litur="#ffb14a" ljos={0.6} f={(i, t, o) => { const s = leid(i, t, o, 11); if (s.klippt) o.scale.setScalar(1 - mjuk(0.35, 1, s.w)) }}><primitive object={f.bra} attach="geometry" /></Agnir>
    <Agnir n={22} litur="#ffb14a" ljos={0.6} f={(i, t, o) => { const s = leid(i, t, o, 11); if (s.klippt) { o.position.x += 0.6 * s.w; o.position.z += 0.4 * s.w; o.rotation.z -= 2 * s.w; o.scale.setScalar(1 - mjuk(0.35, 1, s.w)) } }}><primitive object={f.brh} attach="geometry" /></Agnir>
    <Agnir n={V.length + 16} litur="#58d0ff" ljos={0.9} f={(i, t, o) => { const k = L.current; if (k < 0.03) return false
      if (i < V.length) { const v = V[i]; o.position.set(lerp(v.x - 2.5, v.x, mjuk(0, 1, k)), lerp(0, v.y, mjuk(0.2, 1, k)), lerp(1.4, v.z + 0.02, k)); o.rotation.set(0, 0, 0.9 + i); o.scale.setScalar(Math.min(1, k * 4)); return }
      const u = (slembi(i) + t * 0.05) % 1; o.position.set((u - 0.5) * 16, (slembi(i, 1) - 0.5) * 2.4, 0.9); o.rotation.set(0, 0, i + t * 0.6); o.scale.setScalar(k * 0.85) }}><capsuleGeometry args={[0.085, 0.2, 8, 14]} /></Agnir>
    <Merki position={[-1.35, 1.2, 0.5]} hlid={-60} texti={lyf ? 'Lyfið situr í ACE' : 'ACE klippir'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[3.4, 0.35, 1.3]} texti={lyf ? 'Lítið angíótensín II verður til' : 'Angíótensín II'} flokkur="fremst" />
    <Merki position={[1.3, 3.5, 0.4]} texti="Lungnablaðra" flokkur="daufur" /><Merki position={[4.1, -Math.sin(HAO) * HAR, Math.cos(HAO) * HAR]} hlid={150} texti="Æðaþel" flokkur="lina daufur" />
  </group>
}
