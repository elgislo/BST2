import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import KOLK from '../../data/mork/kolkisin.json'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { lerp, type P3 } from './sameiginlegt/grunnur'
import { Kurfa } from './sameiginlegt/kurfa'
import { Alfa, ALFA, Beta, BETA, Orpipla } from './sameiginlegt/orpipla'

const LYF = '#ff7ab8', VASI = KOLK.vasi as P3

/** Alfa neðan við lyfjavasann og beta ofan við hann, hvort í sínum lit. */
const lita = (g: THREE.BufferGeometry, a: string, b: string) => { const q = g.clone(), p = q.attributes.position, c = new Float32Array(p.count * 3), A = new THREE.Color(a), B = new THREE.Color(b), C = new THREE.Color(); for (let i = 0; i < p.count; i++) { C.lerpColors(A, B, mjuk(VASI[1] - 0.18, VASI[1] + 0.12, p.getY(i))); C.toArray(c, i * 3) } q.setAttribute('color', new THREE.BufferAttribute(c, 3)); return q }

/* ---------- Túbúlínkubbur með lyfið á mótunum ---------- */
export function Kubbur({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-kolkisin'), lit = useMemo(() => [lita(g.mark, ALFA, BETA), lita(g.mark_flotur, '#2c6a62', '#5c9468')], [g]), T = useTimi(lyf), n = useRef<THREE.Group>(null), l = useRef<THREE.Group>(null)
  const leid = useMemo(() => new THREE.CatmullRomCurve3(([[-3.4, 1.8, 3], [-1.4, 1, 1.6], [0, 0, 0]] as P3[]).map((p) => new THREE.Vector3(...p))), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, u = lyf ? mjuk(0.2, 2, T.current) : 1 - mjuk(0, 1, T.current)
    if (l.current) { l.current.visible = u > 0.02; leid.getPoint(u, l.current.position); l.current.scale.setScalar(Math.min(1, u * 5)) }
    // Næsti kubbur sest ofan á. Með lyfinu passar hann ekki lengur og hrekkur frá.
    const c = (T.current % 6.5) / 6.5, inn = lyf ? 0.62 * mjuk(0.25, 0.5, c) * (1 - mjuk(0.55, 0.8, c)) : mjuk(0.04, 0.4, c), ut = lyf ? 0 : mjuk(0.93, 1, c)
    if (n.current) { n.current.position.set(lerp(2.2, 0, inn) + 0.03 * Math.sin(t), 4.94 + lerp(1.3, 0, inn), 0); n.current.rotation.z = lerp(-0.42, 0, inn) + (lyf ? 0.12 * Math.sin(t * 9) * mjuk(0.45, 0.5, c) * (1 - mjuk(0.56, 0.62, c)) : 0); n.current.scale.setScalar(Math.max(0.001, Math.min(1, c * 14) * (1 - ut))) }
  })
  return <group position={sima ? [0, 0.15, 0] : [0.6, -1.2, 0]} scale={sima ? 0.33 : 0.5}>
    <mesh geometry={lit[0]} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.55} clearcoat={0.35} envMapIntensity={0.4} side={THREE.DoubleSide} /></mesh><mesh geometry={lit[1]} raycast={() => null}><meshStandardMaterial vertexColors roughness={0.8} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>
    <group ref={l}><Lyfjasameind m={KOLK.lyf as unknown as Sameind} r={0.12} kol={LYF} /></group>
    <group ref={n}><group rotation={[0, 0.6, 0]}><mesh geometry={g.pipa_a} raycast={() => null}><Alfa /></mesh><mesh geometry={g.pipa_b} raycast={() => null}><Beta /></mesh></group></group>
    <Merki position={[1.6, -1.6, 0.8]} hlid={sima ? 14 : 60} texti="Alfa" flokkur="lina daufur" /><Merki position={[1.6, 1.7, 0.8]} hlid={sima ? 14 : 60} texti="Beta" flokkur="lina daufur" />
    {lyf && <Merki position={[VASI[0], VASI[1], VASI[2] + 0.2]} hlid={sima ? -16 : -90} texti="Kolkisín" flokkur="lina fremst" />}
    <Merki position={sima ? [-3.6, 4.4, 0] : [-4, 4.9, 0]} texti={lyf ? 'Næsti kubbur passar ekki' : 'Næsti kubbur sest ofan á'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Örpíplan vex og styttist ---------- */
export function Pipan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height)
  return <group position={sima ? [-0.1, 1.05, 0] : [0.5, 0.35, 0]} scale={sima ? 0.4 : 0.76}>
    <group rotation={[0.1, 0.42, 0]}><Orpipla lyf={lyf} lyflitur="#f0408f" /></group>
    <Merki position={[-3.6, 2.3, 0]} texti="Fasti endinn" flokkur="daufur" />
    <Merki position={[3.2, 2.75, 0]} texti={lyf ? 'Hættir að vaxa og styttist' : 'Vaxtarendinn'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[3.4, -2.75, 0.5]} texti={lyf ? 'Kubbar með lyfi' : 'Lausir túbúlínkubbar'} flokkur="daufur" />
  </group>
}

/* ---------- Daufkyrningar fara úr æð í liðinn ---------- */
const NF = 12, VY = -0.75, GOT = [-2.9, 0.1, 3], KR: P3[] = [[-2.1, 1.7, 0], [0.4, 2.05, -0.1], [2.5, 1.55, 0], [-0.9, 1.25, 0.1], [3.7, 2.1, -0.1]], R = 0.46, HR = 0.055
/** Æðaþelsfruma: flöt með þykkari miðju þar sem kjarninn er. */
export const thel = () => { const g = new THREE.SphereGeometry(1, 40, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z); p.setY(i, p.getY(i) * (0.1 + 0.16 * Math.exp(-((d / 0.4) ** 2)))) } g.computeVertexNormals(); return g }
const THEL = Array.from({ length: 24 }, (_, i): P3 => { const x = -7 + (i % 8) * 2, z = -0.2 - Math.floor(i / 8) * 0.85; return [x + (i >> 3) * 0.7 - 0.45, 0, z] })
/** Stórfruma með ójöfnu yfirborði. */
const stor = () => { const g = new THREE.SphereGeometry(1, 64, 44), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.07 * Math.sin(v.x * 5 + 1) * Math.cos(v.y * 6) + 0.06 * Math.sin(v.z * 7 + v.y * 4)); p.setXYZ(i, v.x, v.y, v.z) } g.computeVertexNormals(); return g }
export function Aedin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), b = useNet('blodfrumur'), T = useRef(0), vog = useMemo(() => new Float32Array(NF), []), latur = useMemo(() => new Float32Array(NF), []), st = useMemo(() => Array.from({ length: NF }, () => ({ p: new THREE.Vector3(), sx: 1, sy: 1, k: 0, sn: 0 })), [])
  const th = useVef({ a: '#e09a94', b: '#94404c', tid: 3, hryf: 0.012, gljai: 0.6 }), bak = useVef({ a: '#8a3440', b: '#4a141e', tid: 1.4, hryf: 0.02, gljai: 0.35, tvihlida: true }), kj = useVef({ a: '#6a48b0', b: '#3a2470', tid: 3, hryf: 0.03, gljai: 0.4 }), sf = useVef({ a: '#e8a04a', b: '#8a5018', tid: 3, hryf: 0.05, gljai: 0.4 })
  const um = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c4b4f8', transparent: true, opacity: 0.42, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), []), g = useMemo(() => ({ thel: thel(), stor: stor(), bak: new THREE.CylinderGeometry(1.75, 1.75, 15, 60, 1, true, Math.PI * 1.0, Math.PI * 0.62).rotateZ(Math.PI / 2), nal: new THREE.CylinderGeometry(0.012, 0.035, 0.75, 7) }), [])
  const kjr = useRef<THREE.InstancedMesh>(null), ytr = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const t = T.current
    for (let i = 0; i < NF; i++) {
      const u = (i / NF + t * 0.036) % 1, s = st[i], gx = GOT[i % 3], mk = KR[i % 5]
      // Hver fruma ákveður á meðan hún er enn í æðinni hvort hún festist.
      if (u < 0.3) latur[i] = slembi(i, 1168) < lerp(0.86, 0.12, L.current) ? 1 : 0
      vog[i] += (latur[i] - vog[i]) * Math.min(1, dt * 2.5)
      const v = (slembi(i, 1169) + t * 0.1) % 1, fx = lerp(-7.6, 7.6, v), fy = VY - 1.02 - 0.5 * slembi(i, 1170)
      const velt = mjuk(0.05, 0.32, u), gegn = mjuk(0.34, 0.5, u), upp = mjuk(0.5, 0.78, u), tx = mk[0] + (slembi(i, 1171) - 0.5) * 1.3, ty = mk[1] + (slembi(i, 1172) - 0.5) * 0.7
      const sx = lerp(lerp(-7.4, gx - 0.05, velt), tx, upp), sy = lerp(lerp(lerp(fy, VY - R * 0.98, mjuk(0, 0.12, u)), VY + R * 1.05, gegn), ty, upp) + 0.05 * Math.sin(t * 1.4 + i) * upp, kr = Math.sin(Math.PI * gegn), w = vog[i]
      s.p.set(lerp(fx, sx, w), lerp(fy, sy, w), 0.12 - 0.2 * (1 - w)); s.sx = 1 - 0.5 * kr * w; s.sy = 1 + 0.55 * kr * w; s.sn = -(sx * 1.7) * (1 - gegn) * w - fx * (1 - w) * 0.5
      s.k = lerp(Math.min(1, v * 9, (1 - v) * 9), Math.min(1, u * 9, (1 - u) * 9), w)
    }
    for (const [m, r, z] of [[ytr.current, R, 0], [kjr.current, 0.44, 0]] as const) { if (!m) continue; for (let i = 0; i < NF; i++) { const s = st[i]; o.position.copy(s.p); o.position.z += z; o.rotation.set(0, 0, s.sn); if (s.sy > 1.02) o.rotation.z = 0; o.scale.set(r * s.sx * s.k, r * s.sy * s.k, r * s.k); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true }
  })
  const HT = 9
  return <group position={sima ? [0, 0.95, 0] : [1.05, 0.15, 0]} scale={sima ? 0.47 : 0.88}>
    <mesh geometry={g.bak} material={bak} position={[0, VY - 0.35, -0.55]} raycast={() => null} />
    <instancedMesh args={[g.thel, th, 24]} ref={(m) => { if (!m) return; THEL.forEach((p, i) => { o.position.set(p[0], VY, p[2]); o.rotation.set(0, 0, 0); o.scale.set(0.93, 1, 0.56); o.updateMatrix(); m.setMatrixAt(i, o.matrix) }); m.instanceMatrix.needsUpdate = true }} raycast={() => null} />
    {/* E-selektín á æðaþelinu grípur í daufkyrningana. */}
    <Agnir n={54} litur="#7ee0a0" ljos={0.45} f={(i, _t, q) => { const x = -6.6 + i * 0.25; if (GOT.some((h) => Math.abs(h - x) < 0.22) || slembi(i, 1173) < L.current * 0.82) return false; q.position.set(x, VY - 0.2, 0.28) }}><coneGeometry args={[0.045, 0.2, 10]} /></Agnir>
    <Agnir n={46} litur="#c8242e" ljos={0.1} f={(i, t, q) => { const u = (slembi(i, 1174) + t * (0.09 + 0.04 * slembi(i, 1175))) % 1; q.position.set((u - 0.5) * 15, VY - 0.75 - 1.25 * slembi(i, 1176), -0.55 - 0.7 * slembi(i, 1177)); q.rotation.set(t + i, i * 2, t * 0.6); q.scale.setScalar(0.22 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={b.raudkorn_ein} attach="geometry" /></Agnir>
    <instancedMesh ref={kjr} args={[b.neutrofill, kj, NF]} frustumCulled={false} raycast={() => null} />
    <instancedMesh ref={ytr} args={[undefined, um, NF]} frustumCulled={false} renderOrder={4} raycast={() => null}><sphereGeometry args={[1, 34, 24]} /></instancedMesh>
    {/* Örpíplur geisla út frá miðju frumunnar. Lyfið leysir þær upp. */}
    <Agnir n={NF * HT} litur="#7fe0cc" ljos={0.5} f={(i, _t, q) => { const s = st[Math.floor(i / HT)], j = i % HT, a = (j / HT) * 6.283 + 0.3, l = 0.4 * (1 - L.current * (0.7 + 0.3 * slembi(i, 1178))); if (l < 0.05 || s.k < 0.1) return false; q.position.set(s.p.x + Math.cos(a) * l * 0.5 * s.sx, s.p.y + Math.sin(a) * l * 0.5 * s.sy, s.p.z + 0.3); q.rotation.z = a - Math.PI / 2; q.scale.set(s.k, l * s.k, s.k) }}><cylinderGeometry args={[0.014, 0.014, 1, 6]} /></Agnir>
    {/* Kristallar, stórfruma og bólguboð */}
    <Agnir n={70} litur="#b89a58" ljos={0.04} f={(i, t, q) => { const c = KR[i % 5]; q.position.set(c[0] + (slembi(i, 1179) - 0.5) * 1.2, c[1] + (slembi(i, 1180) - 0.5) * 0.9 + 0.03 * Math.sin(t + i), c[2] - 0.1 + (slembi(i, 1181) - 0.5) * 0.5); q.rotation.set(slembi(i, 1182) * 0.9, 0, slembi(i, 1183) * 6.283) }}><primitive object={g.nal} attach="geometry" /></Agnir>
    <mesh position={[-4.35, 1.5, -0.1]} scale={[0.8, 0.7, 0.6]} geometry={g.stor} material={sf} raycast={() => null} />
    {[[-4.0, 1.7, 0.42, 0.5], [-4.3, 1.35, 0.5, -0.9]].map(([x, y, z, s]) => <mesh key={x} position={[x, y, z]} rotation={[0, 0, s]} geometry={g.nal} raycast={() => null}><meshStandardMaterial color="#b89a58" roughness={0.4} /></mesh>)}
    <Agnir n={70} litur="#ff7a4a" ljos={0.8} r={HR} f={(i, t, q) => { if (slembi(i, 1184) < L.current * 0.5) return false; const u = (slembi(i, 1185) + t * 0.09) % 1; q.position.set(-4.2 + (slembi(i, 1186) * 8.5 + 0.3) * u, lerp(1.4, VY + 0.25, Math.pow(u, 0.8)) + 0.25 * Math.sin(i + u * 6) * (1 - u), 0.3); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Merki position={[-4.35, 2.45, 0]} texti="Stórfruma" flokkur="daufur" /><Merki position={[2.5, 2.7, 0]} texti="Þvagsýrukristallar" flokkur="daufur" />
    <Merki position={sima ? [3.2, VY - 0.2, 0.4] : [4.9, VY, 0.4]} hlid={sima ? 12 : 40} texti="Æðaveggur" flokkur="lina daufur" />
    <Merki position={[0, VY - 2.2, 0.5]} texti={lyf ? 'Fáir daufkyrningar festast' : 'Daufkyrningar rúlla og smeygja sér út'} flokkur="fremst" />
  </group>
}

/* Blóðstyrkur eftir eina töflu kl. 8: hámark eftir um klukkustund, hröð dreifing (1,2 klst.) og hægt brotthvarf (30 klst.). */
const MAGN = (h: number) => { const t = h - 0.23; if (t <= 0) return 0; if (t < 0.8) return Math.sin((t / 0.8) * Math.PI / 2); const s = t - 0.8; return 0.8 * Math.exp((-Math.LN2 / 1.2) * s) + 0.2 * Math.exp((-Math.LN2 / 30) * s) }
export const Blodmagn = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={15.5} linur={[{ f: MAGN, litur: LYF, nafn: 'Kolkisín í blóði' }]} lysing="Styrkurinn nær hámarki eftir um klukkustund, fellur svo hratt og verður lágur en stöðugur" vinstri="8:00" haegri="23:30" />
