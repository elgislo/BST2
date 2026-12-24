import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { lerp, Glas } from './sameiginlegt/grunnur'

/* ---------- Púrínleiðin: hýpóxantín, xantín og þvagsýra ---------- */
const PURATOM: [string, number, number][] = [['C', 0, 0.5], ['N', -0.433, 0.25], ['C', -0.433, -0.25], ['N', 0, -0.5], ['C', 0.433, -0.25], ['C', 0.433, 0.25], ['N', 0.908, 0.404], ['C', 1.202, 0], ['N', 0.908, -0.404], ['O', 0, 1.02]], PURTENGI = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [5, 6], [6, 7], [7, 8], [8, 4], [0, 9]], ATOMLITIR: Record<string, string> = { C: '#6b7488', N: '#5b82f0', O: '#ff5546' }
function sameind(a: [string, number, number][], t: number[][]) {
  const u: THREE.BufferGeometry[] = [], c = new THREE.Color(), lita = (g: THREE.BufferGeometry, l: string) => { c.set(l); const n = g.attributes.position.count, f = new Float32Array(n * 3); for (let i = 0; i < n; i++) f.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(f, 3)); u.push(g) }
  for (const [e, x, y] of a) lita(new THREE.SphereGeometry(e === 'O' ? 0.2 : 0.165, 22, 16).translate(x - 0.35, y, 0), ATOMLITIR[e])
  for (const [p, q] of t) { const A = new THREE.Vector3(a[p][1] - 0.35, a[p][2], 0), B = new THREE.Vector3(a[q][1] - 0.35, a[q][2], 0), d = B.clone().sub(A), g = new THREE.CylinderGeometry(0.06, 0.06, d.length(), 10); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, 0); lita(g, '#aab2c4') }
  return mergeGeometries(u)!
}
const PURN = 13, HLID: [number, number] = [-1.35, 1.75]
function ensimhringur() { const g = new THREE.TorusGeometry(1.12, 0.46, 40, 90), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(y, x), cx = Math.cos(a) * 1.12, cy = Math.sin(a) * 1.12, k = 1 + 0.16 * Math.sin(a * 7 + z * 5) + 0.12 * Math.sin(a * 13 - z * 8 + 1) + 0.1 * Math.sin((x + y) * 9 + z * 4); p.setXYZ(i, cx + (x - cx) * k, cy + (y - cy) * k, z * k) } g.computeVertexNormals(); return g }
export function Purinleid({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), T = useRef(0), H = useRef<(THREE.Group | null)[]>([]), S = useRef<(THREE.Group | null)[]>([]), ens = useVef({ a: '#8a86c8', b: '#3c3878', tid: 2.2, hryf: 0.04, gljai: 0.45 }), ror = useVef({ a: '#b99a52', b: '#6a5222', tid: 2, hryf: 0.02, gljai: 0.4, tvihlida: true })
  const g = useMemo(() => ({ grunn: sameind(PURATOM, PURTENGI), o2: sameind([['C', -0.433, -0.25], ['O', -0.88, -0.51]], [[0, 1]]), o8: sameind([['C', 1.202, 0], ['O', 1.72, 0]], [[0, 1]]), hringur: ensimhringur(), renna: new THREE.CylinderGeometry(0.75, 0.75, 9.4, 60, 1, true, Math.PI * 0.62, Math.PI * 0.98).rotateZ(Math.PI / 2).rotateX(-0.35) }), []), litir = useMemo(() => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 0.7, envMapIntensity: 0.6 }), []), gult = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd24a', emissive: '#ffb020', emissiveIntensity: 0.28, roughness: 0.3, clearcoat: 0.7, envMapIntensity: 0.5 }), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current, l = L.current
    H.current.forEach((o, i) => {
      if (!o) return; const v = i / PURN + t * 0.042, u = v % 1, c = Math.floor(v), r = slembi(i * 7 + c, 481), w = r < 0.9 ? mjuk(r * 0.5, 0.5 + r * 0.5, l) : 0, fyrri = r < 0.48
      const x = lerp(-4.9, 5, u), y = 0.75 + 0.16 * Math.sin(t * 0.9 + i), X0 = fyrri ? -2.75 : 0.35, uS = (X0 + 4.9) / 9.9, x2 = u < uS ? x : X0 + (u - uS) * 3.2, y2 = y - 2.95 * mjuk(uS - 0.02, uS + 0.17, u), hv = Math.min(1, u * 12)
      o.position.set(lerp(x, x2, w), lerp(y, y2, w), 0.15 * Math.sin(i * 2 + t * 0.7)); o.rotation.set(0.35 * Math.sin(t * 0.6 + i), 0.5 * Math.sin(t * 0.5 + i * 1.7), 0.25 * Math.sin(t * 0.4 + i))
      o.scale.setScalar(Math.max(0.001, 0.6 * lerp(Math.min(hv, (1 - u) * 12), Math.min(hv, Math.max(0, (uS + 0.33 - u) * 9), 1), w)))
      const a = mjuk((HLID[0] + 4.9) / 9.9 - 0.012, (HLID[0] + 4.9) / 9.9 + 0.03, u) * (fyrri ? 1 - w : 1), b = mjuk((HLID[1] + 4.9) / 9.9 - 0.012, (HLID[1] + 4.9) / 9.9 + 0.03, u) * (1 - w); o.children[1].scale.setScalar(Math.max(0.001, a)); o.children[2].scale.setScalar(Math.max(0.001, b)); o.children[1].visible = a > 0.02; o.children[2].visible = b > 0.02
    })
    S.current.forEach((o, i) => { if (!o) return; o.visible = l > 0.03; o.scale.setScalar(Math.max(0.001, 0.78 * l)); o.position.set(HLID[i] + 0.12, 0.75 + (1 - l) * 2.2, 0.35 + 0.05 * Math.sin(t * 2 + i)); o.rotation.set(0, 0.35, 0.3 * i + 0.08 * Math.sin(t)) })
  })
  return <group position={sima ? [-0.05, 1.35, 0] : [0.6, 0.35, 0]} scale={sima ? 0.4 : 0.82}>
    {HLID.map((x, i) => <mesh key={i} geometry={g.hringur} material={ens} position={[x, 0.75, 0]} rotation={[0, 0.95, 0]} raycast={() => null} />)}
    {Array.from({ length: PURN }, (_, i) => <group key={i} ref={(o) => { H.current[i] = o }}><mesh geometry={g.grunn} material={litir} raycast={() => null} /><mesh geometry={g.o2} material={litir} raycast={() => null} /><mesh geometry={g.o8} material={litir} raycast={() => null} /></group>)}
    {HLID.map((x, i) => <group key={x} ref={(o) => { S.current[i] = o }}><mesh geometry={g.grunn} material={gult} raycast={() => null} /><mesh geometry={g.o2} material={gult} raycast={() => null} /></group>)}
    <mesh geometry={g.renna} material={ror} position={[0.2, -2.35, -0.1]} raycast={() => null} />
    <Agnir n={70} litur="#ffe27a" ljos={0.2} r={0.05} f={(i, t, o) => { const u = (slembi(i, 482) + t * 0.09) % 1, a = -2.6 + 2.1 * slembi(i, 483); o.position.set(-4.4 + u * 9.2, -2.35 + Math.sin(a) * 0.55, Math.cos(a) * 0.55); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Merki position={[-3.75, 1.75, 0]} texti="Hýpóxantín" flokkur="daufur" /><Merki position={[0.2, 1.95, 0]} texti="Xantín" flokkur="daufur" /><Merki position={[3.9, 1.75, 0]} texti="Þvagsýra" flokkur={lyf ? 'daufur' : 'fremst'} />
    <Merki position={[HLID[1] + 0.5, -0.45, 0.6]} hlid={50} texti="Xantínoxídasi" flokkur="lina" />
    {lyf && <Merki position={[HLID[0], 1.1, 0.6]} hlid={-60} texti="Oxýpúrínól" flokkur="lina fremst" />}
    <Merki position={[2.9, -2.4, 0.6]} hlid={50} texti="Út með þvagi" flokkur="lina daufur" />
  </group>
}
/* ---------- Þvagsýrukristallar á brjóski, stækkað ---------- */
const BRJ = (x: number, z: number) => -1.05 - 0.055 * x * x - 0.05 * z * z + 0.05 * Math.sin(x * 2.1 + z)
function brjoskkubbur(nedra: (x: number, z: number) => number, efra: (x: number, z: number) => number) { const g = new THREE.BoxGeometry(7.4, 2, 2.8, 90, 16, 34), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), k = (p.getY(i) + 1) / 2; p.setY(i, lerp(nedra(x, z), efra(x, z), k)) } g.computeVertexNormals(); return g }
function storfruma() { const g = new THREE.SphereGeometry(1, 128, 96), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.09 * Math.sin(v.x * 5 + v.y * 3) + 0.08 * Math.sin(v.y * 7 - v.z * 4 + 1) + 0.26 * Math.pow(Math.max(0, -v.y * 0.7 + 0.5 * Math.sin(Math.atan2(v.z, v.x) * 4)), 2); v.multiplyScalar(k); p.setXYZ(i, v.x, v.y * 0.85, v.z) } g.computeVertexNormals(); return g }
export function Kristallar({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useRef({ a: 0, m: 1, b: 0.7, c: 0.9, s: 0 }), [st, setSt] = useState(0), be = useVef({ a: '#b39d74', b: '#7c663f', tid: 2.6, hryf: 0.05, gljai: 0.2 }), brj = useVef({ a: '#8fb4c2', b: '#56808f', tid: 1.6, hryf: 0.012, gljai: 0.6 }), fr = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b58ad8', transparent: true, opacity: 0.62, roughness: 0.35, clearcoat: 0.5, envMapIntensity: 0.4 }), []), kj = useVef({ a: '#6a4aa8', b: '#38246a', tid: 3, hryf: 0.05, gljai: 0.3 })
  const g = useMemo(() => ({ brj: brjoskkubbur((x, z) => BRJ(x, z) - 0.62, BRJ), be: brjoskkubbur(() => -3.5, (x, z) => BRJ(x, z) - 0.62), fr: storfruma(), nal: new THREE.CylinderGeometry(0.012, 0.03, 1, 6).translate(0, 0.5, 0) }), []), F = useRef<THREE.Group>(null)
  useEffect(() => { const t = T.current; t.a = 0; t.m = lyf ? 1 : 0.45; setSt(0) }, [lyf])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05), t = T.current; t.s += d; t.a += d / 15; if (t.a > 1.25) t.a = 0; const u = Math.min(1, t.a), mm = lyf ? 1 - mjuk(0.12, 1, u) : 0.45 + 0.55 * u, bb = lyf ? 0.95 * (1 - mjuk(0.3, 0.85, u)) : 0.45 + 0.5 * u; t.m += (mm - t.m) * Math.min(1, d * 2.5); t.b += (bb - t.b) * Math.min(1, d * 2.5); t.c += ((lyf ? 0.36 : 0.86) - t.c) * Math.min(1, d * 0.9); const n = u < 0.3 ? 0 : u < 0.8 ? 1 : 2; if (n !== st) setSt(n); if (F.current) { F.current.position.y = 0.72 + 0.07 * Math.sin(t.s * 0.8); F.current.rotation.z = 0.05 * Math.sin(t.s * 0.6) } })
  return <group position={sima ? [-0.12, 1.35, 0] : [0.35, 0.35, 0]} rotation={[0.16, -0.14, 0]} scale={sima ? 0.4 : 0.78}>
    <mesh geometry={g.brj} material={brj} raycast={() => null} /><mesh geometry={g.be} material={be} raycast={() => null} />
    {/* Nálarnar liggja í flekkjum ofan á brjóskinu. */}
    <Agnir n={260} litur="#f0e2b4" ljos={0.12} f={(i, _t, o) => { const k = i % 7, x = -3 + k * 0.95 + (slembi(i, 484) - 0.5) * 0.85, z = (slembi(k, 485) - 0.3) * 1.3 + (slembi(i, 486) - 0.5) * 1.1, s = Math.min(1, Math.max(0, T.current.m * 1.35 - slembi(i, 487) * 0.55)); if (s < 0.04) return false; const zz = Math.max(-1.3, Math.min(1.3, z)); o.position.set(x, BRJ(x, zz) - 0.02, zz); o.rotation.set((slembi(i, 488) - 0.5) * 2.5, slembi(i, 489) * 6.28, (slembi(i, 490) - 0.5) * 2.5); o.scale.set(0.6 + s, s * (0.35 + 0.45 * slembi(i, 491)), 0.6 + s) }}><primitive object={g.nal} attach="geometry" /></Agnir>
    {/* Uppleyst þvagsýra í liðvökvanum sest á nálarnar eða losnar af þeim. */}
    <Agnir n={170} litur="#ffcf70" ljos={0.35} r={0.045} f={(i, t, o) => { if (slembi(i, 492) > T.current.c * 0.95 + 0.05) return false; const v = (slembi(i, 493) + t * 0.05) % 1, u = lyf ? v : 1 - v, x = -3.5 + 7 * slembi(i, 494), z = -1.2 + 2.6 * slembi(i, 495); o.position.set(x + 0.2 * Math.sin(t * 0.8 + i), lerp(BRJ(x, z) + 0.15, 2.9, u) , z); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <group ref={F} position={[-1.1, 0.72, 0.35]} scale={0.92}><mesh geometry={g.fr} material={fr} renderOrder={4} raycast={() => null} /><mesh material={kj} position={[-0.32, 0.18, -0.1]} scale={[0.4, 0.32, 0.36]} raycast={() => null}><sphereGeometry args={[1, 40, 28]} /></mesh>
      <Agnir n={9} litur="#fff0c0" ljos={0.2} f={(i, _t, o) => { const s = Math.min(1, T.current.b * 1.5 - slembi(i, 496) * 0.4); if (s < 0.05) return false; o.position.set(0.3 + (slembi(i, 497) - 0.5) * 0.5, -0.4 + 0.25 * slembi(i, 498), 0.3 + (slembi(i, 499) - 0.5) * 0.4); o.rotation.set(slembi(i, 500) * 3, i, slembi(i, 501) * 3); o.scale.set(1.3, 0.6 * s, 1.3) }}><primitive object={g.nal} attach="geometry" /></Agnir></group>
    <Agnir n={70} litur="#ff7a4a" ljos={0.7} r={0.05} f={(i, t, o) => { if (slembi(i, 502) > T.current.b) return false; const u = (slembi(i, 503) + t * 0.16) % 1, a = slembi(i, 504) * 6.283, b = (slembi(i, 505) - 0.35) * 1.9, r = 0.95 + 2 * u; o.position.set(-1.1 + Math.cos(a) * Math.cos(b) * r, 0.75 + Math.sin(b) * r * 0.75, 0.35 + Math.sin(a) * Math.cos(b) * r * 0.6); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {/* Daufkyrningar streyma að þegar bólguboðin berast. */}
    <Agnir n={16} litur="#9d92d6" ljos={0.05} f={(i, t, o) => { if (slembi(i, 506) > T.current.b * 1.05) return false; const u = (slembi(i, 507) + t * 0.06) % 1, x = lerp(4.2, -0.2 + 2.4 * slembi(i, 508), mjuk(0, 0.8, u)), z = -0.9 + 1.9 * slembi(i, 509); o.position.set(x, lerp(2.4 * slembi(i, 510), BRJ(x, z) + 0.5, mjuk(0.1, 0.9, u)), z); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }}><icosahedronGeometry args={[0.24, 4]} /></Agnir>
    <group position={[4.75, 0.1, 0]} scale={0.8}><Glas c="#ffcf70" magn={() => T.current.c} ljos={0.2} /><mesh position={[0, 0.4, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[0.66, 0.035, 10, 60]} /><meshPhysicalMaterial color="#ff5a4a" emissive="#ff3a2a" emissiveIntensity={0.5} /></mesh><Merki position={[0.6, 0.4, 0]} hlid={sima ? -40 : 30} texti="360 µmól/l" flokkur="lina" /><Merki position={[0, 2.45, 0]} texti="Þvagsýra í blóði" flokkur="daufur" /></group>
    <Merki position={[1.7, BRJ(1.7, 0.8) + 0.2, 0.9]} hlid={70} texti={lyf && st === 2 ? 'Nálarnar leystust upp' : 'Þvagsýrunálar'} flokkur="lina fremst" />
    <Merki position={[-1.7, 1.2, 0.6]} hlid={-50} texti="Stórfruma" flokkur="lina" /><Merki position={[-2.9, -2, 1.4]} texti="Brjósk" flokkur="daufur" /><Merki position={[-2.9, -3, 1.4]} texti="Bein" flokkur="daufur" />
    <Merki position={[0.6, 3.05, 0]} texti={['Byrjunin', 'Mánuðum síðar', 'Árum síðar'][st]} flokkur="fremst" />
  </group>
}
