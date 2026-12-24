import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { lerp, OpinFruma, Kjarni } from './sameiginlegt/grunnur'

/* ---------- Insúlín undir húð: sexlingar losna sundur og fara í háræð ---------- */
const FITA: [number, number, number, number][] = [[-3.7, 1.75, -1.1, 1.25], [-1.6, 2.35, -1.6, 1.2], [0.9, 2.5, -1.7, 1.15], [3.1, 2, -1.3, 1.25], [5.1, 1.2, -1.2, 1.15], [-4.9, -0.1, -1.2, 1.1], [-2.7, -0.15, -1.9, 1.1], [2.7, 0.1, -2, 1.1], [4.7, -0.6, -1.7, 0.95], [0.2, 0.4, -2.4, 1.2], [-3.6, 3.7, -1.4, 0.95], [3.9, 3.8, -1.6, 0.95], [0, 4.2, -1.8, 0.9]]
const SEXL = 11, SEXP = Array.from({ length: SEXL }, (_, i) => { const a = i * 2.4, r = 0.42 * Math.sqrt(i); return new THREE.Vector3(0.35 + Math.cos(a) * r * 1.25, 1.15 + Math.sin(a) * r * 0.85, 0.35 + 0.35 * Math.sin(i * 1.7)) })
export function Undirhud({ lyf: langt }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-insulin'), b = useNet('blodfrumur'), T = useRef(0), sl = useRef(langt), nal = useRef<THREE.Group>(null)
  const fi = useVef({ a: '#c99a3e', b: '#8a5e1e', tid: 1.2, hryf: 0.02, gljai: 0.7 }), hg = useMemo(() => { const m = 48, k = new THREE.CylinderGeometry(0.95, 0.95, 14, 48, m, true, Math.PI * 0.5 + 0.5, Math.PI * 2 - 1.9), p = k.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), w = 1 + 0.045 * Math.sin(y * 1.9) + 0.03 * Math.sin(y * 4.3 + 1); p.setXYZ(i, p.getX(i) * w, y, p.getZ(i) * w) } k.rotateZ(Math.PI / 2); k.rotateX(0.35); k.computeVertexNormals(); return k }, []), hm = useVef({ a: '#c85a5e', b: '#7a2430', tid: 2.4, hryf: 0.03, gljai: 0.5, tvihlida: true })
  const tima = (i: number) => (sl.current ? 3 + i * 4.6 : 1.8 + i * 0.75), lota = () => (sl.current ? 58 : 17)
  useFrame((_, dt) => { if (sl.current !== langt) { sl.current = langt; T.current = 0 } T.current += Math.min(dt, 0.05); if (T.current > lota()) T.current = 0; const u = mjuk(0.9, 1.9, T.current); nal.current?.position.set(0.35 - u * 2.6, 1.3 + u * 3.6, 0.35) })
  return <group position={sima ? [0.1, 0.85, 0] : [0.7, 0, 0]} rotation={[0.12, -0.14, 0]} scale={sima ? 0.56 : 0.86}>
    {FITA.map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]} material={fi} scale={[1, 0.93, 0.9]} raycast={() => null}><sphereGeometry args={[r, 40, 30]} /></mesh>)}
    <group ref={nal}><group rotation={[0, 0, 0.62]}><mesh position={[0, 3, 0]} raycast={() => null}><cylinderGeometry args={[0.085, 0.085, 6, 24]} /><meshStandardMaterial color="#8b93a0" metalness={0.85} roughness={0.28} /></mesh><mesh position={[0, -0.09, 0]} rotation={[Math.PI, 0, 0]} raycast={() => null}><coneGeometry args={[0.085, 0.24, 24]} /><meshStandardMaterial color="#8b93a0" metalness={0.85} roughness={0.28} /></mesh></group></group>
    <Agnir n={SEXL} litur="#e0962a" ljos={0.04} f={(i, t, o) => { const a = mjuk(0.25 + i * 0.07, 0.8 + i * 0.07, T.current), k = 1 - mjuk(tima(i), tima(i) + 0.5, T.current); if (a * k < 0.01) return false; o.position.copy(SEXP[i]).multiplyScalar(1).lerp(SEXP[0], 1 - a); o.position.y += 0.05 * Math.sin(t * 0.8 + i); o.rotation.set(i + t * 0.12, i * 2, t * 0.1); o.scale.setScalar(0.105 * a * k) }}><primitive object={g.sexlingur} attach="geometry" /></Agnir>
    <Agnir n={SEXL * 6} litur="#ffc23a" ljos={0.06} f={(i, t, o) => {
      const k = Math.floor(i / 6), j = i % 6, s = T.current - tima(k) - 0.1; if (s < 0) return false; const p = SEXP[k], a = j * 1.047 + k, d = slembi(i, 400) * 1.2, nidur = mjuk(0.3 + d, 2.6 + d, s), ut = Math.max(0, s - 2.4 - d), x0 = p.x + Math.cos(a) * (0.42 + 0.7 * nidur) * 1.2
      o.position.set(x0 + ut * 1.5, lerp(p.y + Math.sin(a) * 0.4, -2.05 + (slembi(i, 401) - 0.5) * 0.8, nidur), lerp(p.z + 0.2, 0.25 + 0.3 * slembi(i, 402), nidur)); if (o.position.x > 6.5) return false; o.rotation.set(t * 0.5 + i, i * 2, t * 0.4); o.scale.setScalar(0.125 * Math.min(1, s * 4) * Math.min(1, (6.5 - o.position.x) * 2))
    }}><primitive object={g.einlida} attach="geometry" /></Agnir>
    <mesh geometry={hg} material={hm} position={[0, -2.05, 0]} raycast={() => null} />
    <Agnir n={26} litur="#b81a26" ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 403) + t * 0.11) % 1, a = slembi(i, 404) * 6.283, q = 0.45 * Math.sqrt(slembi(i, 405)); o.position.set(-6.6 + u * 13.2, -2.05 + Math.sin(a) * q, -0.15 + Math.cos(a) * q * 0.6); o.rotation.set(t * 0.5 + i, i, i * 2); o.scale.setScalar(0.27 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={b.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki position={[1.15, 1.75, 0.8]} hlid={50} texti={langt ? 'Sexlingar losna hægt sundur' : 'Sexlingar losna fljótt sundur'} flokkur="lina fremst" /><Merki position={[-3.9, 1.7, 0.2]} texti="Fituvefur undir húð" flokkur="daufur" /><Merki position={[-3.2, -1.15, 0.9]} texti="Háræð" flokkur="daufur" />
  </group>
}
/* ---------- Sykur inn í vöðvafrumu með GLUT4 ---------- */
const GLBL = Array.from({ length: 7 }, (_, i) => ({ x: -2.75 + i * 0.95, y: -1.3 - (i % 3) * 0.72, d: i * 0.32 })), INSV = [-2.1, 0.55, 2.6], sexhyrna = () => { const g = new THREE.CylinderGeometry(0.105, 0.105, 0.06, 6); g.rotateX(Math.PI / 2.4); return g }
export function Sykurhlid({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-insulin'), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 1), glu = useMemo(sexhyrna, []), v = useMemo(() => new THREE.Vector3(), [])
  const vi = useVef({ a: '#a88ae0', b: '#54408c', tid: 2.4, hryf: 0.02 }), hj = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c0708a', transparent: true, opacity: 0.5, roughness: 0.35, clearcoat: 0.7, depthWrite: false }), []), blr = useRef<(THREE.Mesh | null)[]>([])
  const upp = (i: number) => (lyf ? mjuk(2 + GLBL[i].d, 4.2 + GLBL[i].d, T.current) : 1 - mjuk(GLBL[i].d, 1.8 + GLBL[i].d, T.current))
  const hlidin = useMemo(() => { const k = [0, 1, 2, 3, 4, 5].map((j) => { const c = new THREE.CapsuleGeometry(0.055, 0.42, 8, 12); c.translate(0.105 * Math.cos(j * 1.047), 0, 0.105 * Math.sin(j * 1.047)); return c }); return mergeGeometries(k) }, [])
  const flstad = (i: number, j: number, o: THREE.Object3D) => { const q = GLBL[i], u = upp(i), a = j * 2.094 + i, y = lerp(q.y, 0.52, u), r = lerp(0.3, 0.02, mjuk(0.8, 1, u)), br = mjuk(0.8, 1, u); o.position.set(q.x + Math.cos(a) * r + (j - 1) * 0.27 * br, y + Math.sin(a) * r, 0.05 + 0.18 * (1 - br) + (j % 2) * 0.25 * br); o.rotation.set(0, 0, (1 - br) * (a - Math.PI / 2)) }
  useFrame(() => blr.current.forEach((o, i) => { if (!o) return; const u = upp(i), br = mjuk(0.8, 1, u); o.position.set(GLBL[i].x, lerp(GLBL[i].y, 0.42, u), 0); o.scale.set(1 + br * 0.9, Math.max(0.001, 1 - br), 1); o.visible = br < 0.97 }))
  return <group position={sima ? [0.2, 1, 0] : [0.75, 0.3, 0]} rotation={[0.1, -0.1, 0]} scale={sima ? 0.55 : 0.84}>
    <OpinFruma x={0} y={-1.75} w={8} h={4.6} a="#8a4a58" b="#4c2432" himna="#d0808e" />
    <Kjarni p={[-2.2, -3.15, -0.9]} r={0.6} />
    {/* Samdráttarþræðir */}
    <Agnir n={9} litur="#a5384a" f={(i, _t, o) => { o.position.set(1.1, -2.35 - (i % 3) * 0.42, -1.1 - Math.floor(i / 3) * 0.25); o.rotation.set(0, 0, Math.PI / 2) }}><capsuleGeometry args={[0.13, 4.6, 8, 18]} /></Agnir>
    {INSV.map((x, i) => <group key={x} position={[x, 0.3, 0.1]} scale={0.3}><mesh geometry={g.mark} material={vi} raycast={() => null} /><mesh geometry={g.helft} material={vi} raycast={() => null} /><mesh geometry={g.kinasi} material={vi} position={[0, -1.8, 0]} raycast={() => null} /><Insulinid g={g} L={L} T={T} i={i} /></group>)}
    {GLBL.map((_, i) => <mesh key={i} ref={(o) => { blr.current[i] = o }} material={hj} raycast={() => null} renderOrder={3}><sphereGeometry args={[0.32, 28, 20]} /></mesh>)}
    <Agnir n={GLBL.length * 3} litur="#4fc8b0" f={(i, _t, o) => { flstad(Math.floor(i / 3), i % 3, o); o.scale.setScalar(0.8) }}><primitive object={hlidin} attach="geometry" /></Agnir>
    {/* Glúkósi úti, þéttur án lyfs */}
    <Agnir n={120} litur="#ffe6a0" ljos={0.12} f={(i, t, o) => { if (slembi(i, 410) < L.current * mjuk(4, 7, T.current) * 0.6) return false; o.position.set((slembi(i, 411) - 0.5) * 8.4 + 0.25 * Math.sin(t * 0.5 + i), 1.05 + slembi(i, 412) * 2.5 + 0.15 * Math.cos(t * 0.7 + i), 0.5 - slembi(i, 413) * 1.6); o.rotation.set(t * 0.4 + i, i, t * 0.3) }}><primitive object={glu} attach="geometry" /></Agnir>
    <Agnir n={63} litur="#ffe6a0" ljos={0.12} f={(i, t, o) => { const k = i % 7, u = (slembi(i, 414) + t * 0.16) % 1; if (upp(k) < 0.98) return false; const x = GLBL[k].x + ((i % 3) - 1) * 0.27; v.set(x + (slembi(i, 415) - 0.5) * 1.3, 2.1, 0.3); const a = mjuk(0, 0.4, u), b = mjuk(0.55, 1, u); o.position.set(lerp(lerp(v.x, x, a), x + (slembi(i, 416) - 0.5) * 1.4, b), u < 0.5 ? lerp(v.y, 0.5, mjuk(0, 0.5, u)) : lerp(0.5, -1.5 - slembi(i, 417) * 1.8, mjuk(0.5, 1, u)), 0.35); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }}><primitive object={glu} attach="geometry" /></Agnir>
    <Merki position={[-2.6, 3.75, 0.2]} texti={lyf ? 'Minni sykur í blóði' : 'Sykur safnast fyrir í blóði'} flokkur={lyf ? 'fremst' : ''} /><Merki position={lyf ? [GLBL[5].x, 0.6, 0.3] : [GLBL[5].x, GLBL[5].y, 0.3]} hlid={lyf ? 55 : 60} texti={lyf ? 'GLUT4 í himnunni' : 'GLUT4 í blöðru'} flokkur="lina fremst" /><Merki position={[INSV[0], 1.5, 0.5]} hlid={-60} texti="Insúlínviðtaki" flokkur="lina" />
  </group>
}
function Insulinid({ g, L, T, i }: { g: Record<string, THREE.BufferGeometry>; L: React.RefObject<number>; T: React.RefObject<number>; i: number }) {
  const r = useRef<THREE.Group>(null), e = useVef({ a: '#ffc23a', b: '#a8690c', tid: 2.4, hryf: 0.02 })
  useFrame(() => { const u = L.current * mjuk(0.2 + i * 0.25, 1.5 + i * 0.25, T.current); if (r.current) { r.current.visible = u > 0.02; r.current.position.set(0, (1 - u) * 5, (1 - u) * 2) } })
  return <group ref={r}><mesh geometry={g.ins_mark} material={e} raycast={() => null} /><mesh geometry={g.ins_helft} material={e} raycast={() => null} /></group>
}
