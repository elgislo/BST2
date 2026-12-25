import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { ror } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import { glerefni, slembi } from '../svid/Leiksvid'
import { vefjaefni } from '../svid/vefur'
import { GERD, glas, lithimnumynd } from './Auga'
import { AUGA, hornhimnaP, hvitaP, litaP, MM, Snid } from './form'

const HUD = { a: '#d79a80', b: '#b8705c', tid: 3, hryf: 0.01, gljai: 0.25, tvihlida: true }
const RL = 13.55 * MM
/** Augnlok sem kúluhetta með augnhárum á brúninni. */
function lok(th: number, upp: boolean) {
  const g = new THREE.SphereGeometry(RL, 72, 26, 0, Math.PI * 2, 0.52, th - 0.52), p = g.attributes.position
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / RL, b = 1 + 0.035 * THREE.MathUtils.smoothstep(Math.acos(Math.min(1, y)) / th, 0.86, 0.98); p.setXYZ(i, p.getX(i) * b, p.getY(i) * b, p.getZ(i) * b) }
  g.computeVertexNormals()
  const h: THREE.BufferGeometry[] = [], n = upp ? 58 : 34
  for (let i = 0; i < n; i++) { const a = (i / (n - 1) - 0.5) * 2.0 + (slembi(i, 3) - 0.5) * 0.03, r = RL * 1.03 * Math.sin(th), y = RL * 1.03 * Math.cos(th), l = (upp ? 0.62 : 0.3) * (0.75 + 0.35 * slembi(i, 1)) * (1 - 0.35 * Math.abs(a)), d = (u: number): P3 => [Math.sin(a) * (r + l * u), y + l * (-0.32 * u + 0.75 * u * u), Math.cos(a) * (r + l * u)]
    const t = ror([d(0), d(0.35), d(0.7), d(1)], 0.02, 8, 5), q = t.attributes.position; for (let k = 0; k <= 8; k++) for (let m = 0; m <= 5; m++) { const j = k * 6 + m, c = d(k / 8), s = 1 - (k / 8) * 0.9; q.setXYZ(j, c[0] + (q.getX(j) - c[0]) * s, c[1] + (q.getY(j) - c[1]) * s, c[2] + (q.getZ(j) - c[2]) * s) } h.push(t) }
  return { g, har: mergeGeometries(h) }
}
/** Augað séð framan frá. p er geisli sjáaldurs í mm og sig er hve mikið efra lokið sígur, 0 til 1. */
export function Framauga({ p, sig, vodvar, drif, sef, lok: medLok = true, snu }: { p: () => number; sig?: () => number; vodvar?: () => number; drif?: () => number; sef?: () => number; lok?: boolean; snu?: () => [number, number] }) {
  const G = useMemo(() => ({ hvita: new Snid(94, 96, true).set(hvitaP()), hh: new Snid(54, 96, true).set(hornhimnaP()), lita: new Snid(38, 240, true) }), [])
  const E = useMemo(() => ({ hvita: vefjaefni({ ...GERD.hvita, a: '#d8cec4', b: '#c0a89c' }), hh: glas('#000', 0.05), brun: glerefni('#bfe4ff', 0.22), lita: new THREE.MeshPhysicalMaterial({ map: lithimnumynd(), bumpMap: lithimnumynd(), bumpScale: 1.6, roughness: 0.55, transparent: true, side: THREE.DoubleSide }), svart: new THREE.MeshBasicMaterial({ color: '#050307' }), hud: vefjaefni(HUD), har: new THREE.MeshStandardMaterial({ color: '#20130f', roughness: 0.6 }), hring: vefjaefni({ a: '#ff8a5a', b: '#c0442c', tid: 14, hryf: 0.02 }), geisl: vefjaefni({ a: '#7fb4ff', b: '#3c62c0', tid: 14, hryf: 0.02 }) }), [])
  const L = useMemo(() => ({ e: lok(1.13, true), n: lok(0.98, false) }), []), er = useRef<THREE.Group>(null), kr = useRef<THREE.Group>(null), nr = useRef<THREE.Group>(null), t = useRef(slembi(3) * 3), ring = useRef<THREE.InstancedMesh>(null), gl = useRef<THREE.InstancedMesh>(null), fyrri = useRef(-1), o = useMemo(() => new THREE.Object3D(), []), hr = useMemo(() => new THREE.TorusGeometry(1, 0.055, 8, 90), []), sy = useMemo(() => new THREE.CapsuleGeometry(1, 1, 4, 8), [])
  useMemo(() => { const u = G.lita.geo.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) { const k = i % 38, v = k < 19 ? k / 18 : 1 - (k - 19) / 18; u.setY(i, 1 - v) } }, [])
  useFrame((_, dt) => {
    const r = p(), v = vodvar?.() ?? 0; t.current += Math.min(dt, 0.05)
    if (kr.current && snu) { const [ab, el] = snu(); kr.current.rotation.set(-el, -ab, 0, 'YXZ') }
    if (Math.abs(r - fyrri.current) > 0.004) { fyrri.current = r; G.lita.set(litaP(r)) }
    E.lita.opacity = 1 - 0.86 * v; E.lita.depthWrite = v < 0.5
    const b = Math.max(0, 1 - Math.abs(((t.current % 5.2) - 0.16) / 0.14)), s = sig?.() ?? 0
    if (er.current) er.current.rotation.x = 0.1 + b * 0.62 + s * 0.42; if (nr.current) nr.current.rotation.x = Math.PI - 0.02 - b * 0.12
    const m = ring.current, q = gl.current; if (!m || !q) return; m.visible = q.visible = v > 0.02
    if (v > 0.02) {
      const sp = sef?.() ?? 0, dr = drif?.() ?? 0, xz = (10.15 * MM)
      for (let i = 0; i < 6; i++) { o.position.set(0, 0, xz + 0.02); o.rotation.set(0, 0, 0); const R = (r + 0.16 + i * (0.2 - 0.05 * sp)) * MM; o.scale.set(R, R, 1 + sp * 0.9); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true
      for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2, r0 = (r + 1.35) * MM, r1 = 5.95 * MM, l = Math.max(0.05, r1 - r0), d = 0.02 + 0.02 * dr; o.position.set(Math.cos(a) * (r0 + r1) / 2, Math.sin(a) * (r0 + r1) / 2, xz - 0.03); o.rotation.set(0, 0, a - Math.PI / 2); o.scale.set(d, l / 2.2, d); o.updateMatrix(); q.setMatrixAt(i, o.matrix) } q.instanceMatrix.needsUpdate = true
      E.hring.emissive.set('#ff6a3a'); E.hring.emissiveIntensity = 0.05 + 0.75 * sp; E.geisl.emissive.set('#5a94ff'); E.geisl.emissiveIntensity = 0.05 + 0.75 * dr
    }
  })
  return <group>
    <group ref={kr}><group rotation={[0, Math.PI / 2, 0]}><mesh geometry={G.hvita.geo} material={E.hvita} /><mesh geometry={G.lita.geo} material={E.lita} renderOrder={2} /><mesh geometry={G.hh.geo} material={E.hh} renderOrder={5} /><mesh geometry={G.hh.geo} material={E.brun} renderOrder={6} /></group>
    <mesh position={[0, 0, 8.9 * MM]} material={E.svart}><circleGeometry args={[6 * MM, 48]} /></mesh>
    <instancedMesh ref={ring} args={[hr, E.hring, 6]} frustumCulled={false} raycast={() => null} /><instancedMesh ref={gl} args={[sy, E.geisl, 64]} frustumCulled={false} raycast={() => null} /></group>
    {medLok && <><group ref={er}><mesh geometry={L.e.g} material={E.hud} /><mesh geometry={L.e.har} material={E.har} /></group><group ref={nr}><mesh geometry={L.n.g} material={E.hud} /><mesh geometry={L.n.har} material={E.har} /></group></>}
  </group>
}
export const AUGR = AUGA.R * MM
