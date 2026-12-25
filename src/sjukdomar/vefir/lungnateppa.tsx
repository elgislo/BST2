import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Lag } from './sameiginlegt/pipa'

/** v: hlutfall veggja sem standa. slim: slím. bolga: bólgufrumur. fall: hve mikið loftvegurinn fellur saman við útöndun. */
const STIG = [
  { v: 1, slim: 0, bolga: 0.04, fall: 0, merki: 'Þéttir veggir' },
  { v: 1, slim: 0.6, bolga: 0.35, fall: 0.1, merki: 'Slím í loftveginum' },
  { v: 0.82, slim: 0.75, bolga: 1, fall: 0.35, merki: 'Bólgufrumur losa ensím' },
  { v: 0.42, slim: 0.85, bolga: 0.7, fall: 0.75, merki: 'Veggir horfnir' },
  { v: 0.16, slim: 1, bolga: 0.5, fall: 1, merki: 'Ein stór blaðra' },
]
const X0 = -6.4, X1 = 6.4, Y0 = -3.1, Y1 = 1.35, NX = 300, NY = 124, DYPT = 1.15
/** Lungnablöðrur í óreglulegu neti. Veggur á milli tveggja hverfur þegar hlutfall veggja fer undir mörk hans. */
const M = (() => { const u: [number, number][] = []; for (let j = -1; j < 7; j++) for (let i = -1; i < 14; i++) u.push([X0 + (i + (j % 2 ? 0.5 : 0)) * 1.02 + (slembi(i + j * 17, 1) - 0.5) * 0.42, Y0 + j * 0.9 + (slembi(i + j * 17, 2) - 0.5) * 0.36]); return u })()
/** Veggir næst loftveginum hverfa fyrst. */
const mork = (a: number, b: number) => { const p = M[a], q = M[b], x = (p[0] + q[0]) / 2, y = (p[1] + q[1]) / 2; return Math.min(0.97, 0.15 + 0.62 * mjuk(Y0, Y1, y + 0.7 * Math.sin(x * 0.9 + 1)) + 0.3 * (slembi(Math.min(a, b) * 131 + Math.max(a, b), 3) - 0.3)) }
interface Horn { k1: number; m1: number; k2: number; m2: number }
const naest = (x: number, y: number) => { let a = 0, b = 0, c = 0, da = 1e9, db = 1e9, dc = 1e9; for (let i = 0; i < M.length; i++) { const d = Math.hypot(M[i][0] - x, M[i][1] - y); if (d < da) { c = b; dc = db; b = a; db = da; a = i; da = d } else if (d < db) { c = b; dc = db; b = i; db = d } else if (d < dc) { c = i; dc = d } } return { a, b, c, da, db, dc } }
const NET: Horn[] = [], VEGGUR: { x: number; y: number; m: number; a: number }[] = []
for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
  const x = X0 + ((X1 - X0) * i) / NX, y = Y0 + ((Y1 - Y0) * j) / NY, n = naest(x, y), w = (d: number) => mjuk(0.24, 0.09, d)
  NET.push({ k1: w(n.db - n.da), m1: mork(n.a, n.b), k2: w(n.dc - n.da), m2: mork(n.a, n.c) })
  if (n.db - n.da < 0.035 && slembi(i * 7 + j * 311, 4) < 0.42) VEGGUR.push({ x, y, m: mork(n.a, n.b), a: n.a })
}
const NV = Math.min(420, VEGGUR.length), HV = (i: number) => VEGGUR[Math.floor((i * VEGGUR.length) / NV)]
const stendur = (m: number, v: number) => mjuk(m - 0.05, m + 0.03, v)
export function Lungnavefurinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), V = useMjukt(a.v, 0.5), S = useMjukt(a.slim, 0.7), I = useMjukt(a.bolga, 0.7), F = useMjukt(a.fall, 0.7), ond = useRef(0), sidast = useRef(NaN), vf = useRef<THREE.Group>(null)
  const vef = useBodefni({ a: '#d8807c', b: '#96404c', tid: 3, hryf: 0.02, gljai: 0.4, tvihlida: true }, 'lungnanet', 'diffuseColor.rgb*=mix(vec3(.2,.1,.15),vec3(1.),smoothstep(-1.1,-.05,vO.z));', { ekki: 0 }).e, thekja = useVef({ a: '#c8877a', b: '#8e4e48', tid: 5, hryf: 0.035, gljai: 0.6, tvihlida: true }), veggur = useVef({ a: '#c8625a', b: '#7a2a32', tid: 4, hryf: 0.03, gljai: 0.4, tvihlida: true }), hv = useVef({ a: '#e8dcb0', b: '#a08a4a', tid: 6, hryf: 0.06, gljai: 0.4 })
  const slim = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c9d06a', roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.88 }), []), mett = useMemo(() => [new THREE.Color('#e02a30'), new THREE.Color('#7a3a86')], [])
  const net = useMemo(() => {
    const g = new THREE.BufferGeometry(), W = NX + 1, ix: number[] = [], P = new Float32Array(W * (NY + 1) * 3)
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) { const q = (j * W + i) * 3; P[q] = X0 + ((X1 - X0) * i) / NX; P[q + 1] = Y0 + ((Y1 - Y0) * j) / NY }
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * W + i; ix.push(a, a + 1, a + W, a + 1, a + W + 1, a + W) }
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(ix); return g
  }, [])
  useFrame(({ clock }) => {
    ond.current = 0.5 + 0.5 * Math.sin(clock.elapsedTime * 1.15)
    const p = lerp(1, 0.35, F.current); vf.current?.scale.set(1, 1 + 0.035 * F.current + 0.03 * p * ond.current, 1)
    if (Math.abs(V.current - sidast.current) < 0.002) return; sidast.current = V.current
    const P = net.attributes.position.array as Float32Array
    for (let i = 0; i < NET.length; i++) { const n = NET[i]; P[i * 3 + 2] = -DYPT + DYPT * Math.max(n.k1 * stendur(n.m1, V.current), n.k2 * stendur(n.m2, V.current)) }
    net.attributes.position.needsUpdate = true; net.computeVertexNormals()
  })
  /** Loftvegurinn þrengist við útöndun þegar veggirnir toga ekki lengur í hann. */
  const thr = (u: number) => F.current * (1 - ond.current) * (0.55 + 0.45 * Math.sin(u * 13)), R = (u: number) => 0.78 * (1 - 0.62 * Math.max(0, thr(u))) - 0.1 * S.current, l = () => ond.current * F.current * 3 + S.current * 5 + F.current * 7
  return <group position={sima ? [0.1, 1.05, 0] : [0.7, 0.35, 0]} rotation={[0.06, -0.1, 0]} scale={sima ? 0.52 : 0.92}>
    <group position={[0, 1.75, 0]}><Lag x0={X0} x1={X1} n={90} inn={R} ut={(u) => R(u) + 0.12} efni={thekja} lykill={l} /><Lag x0={X0} x1={X1} n={90} inn={(u) => R(u) + 0.12} ut={(u) => R(u) + 0.24 + 0.1 * S.current} efni={veggur} lykill={l} /></group>
    <group position={[0, -0.62, 0]}>
      <group ref={vf}>
        <mesh geometry={net} material={vef} frustumCulled={false} raycast={() => null} />
        {/* Háræðar í veggjunum hverfa með þeim */}
        <Agnir n={NV} litur="#fff" lita={(i, c) => { c.copy(mett[1]).lerp(mett[0], Math.min(1, 0.25 + V.current * (0.6 + 0.4 * slembi(i, 5)))) }} f={(i, t, o) => { const h = HV(i), k = stendur(h.m, V.current); if (k < 0.3) return false; o.position.set(h.x + 0.035 * Math.sin(t * 1.4 + i), h.y + 0.035 * Math.cos(t * 1.2 + i), 0.03); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(0.072 * k) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
        {/* Loft í blöðrunum. Súrefni fer í vegginn ef hann stendur. */}
        <Agnir n={330} litur="#bfe8ff" ljos={0.8} r={0.036} f={(i, t, o) => { const h = HV((i * 37) % NV), c = M[h.a], k = stendur(h.m, V.current), u = (slembi(i, 6) + t * 0.16) % 1, w = slembi(i, 7) * 6.283, r = 0.3 * Math.sqrt(slembi(i, 8)), x = c[0] + Math.cos(w) * r, y = c[1] + Math.sin(w) * r; if (x < X0 || x > X1 || y < Y0 || y > Y1) return false; const q = k > 0.5 ? mjuk(0.35, 0.95, u) : 0; o.position.set(lerp(x, h.x, q) + 0.08 * Math.sin(t * 0.8 + i), lerp(y, h.y, q) + 0.08 * Math.cos(t * 0.7 + i), -0.25 + 0.25 * q); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
        {/* Bólgufrumur og ensím */}
        <Blodrur n={30} e={hv} f={(i, t, o) => { const h = HV((i * 53 + 11) % NV), k = mjuk(slembi(i, 9) * 0.8, slembi(i, 9) * 0.8 + 0.2, I.current), c = M[h.a]; o.position.set(lerp(c[0], h.x, 0.45) + 0.08 * Math.sin(t * 0.6 + i), lerp(c[1], h.y, 0.45) + 0.08 * Math.cos(t * 0.5 + i), -0.12); o.rotation.set(i, i, 0); o.scale.setScalar(Math.max(0.001, 0.78 * k)) }} />
        <Agnir n={150} litur="#ff9a4a" ljos={0.9} r={0.026} f={(i, t, o) => { const j = i % 30, h = HV((j * 53 + 11) % NV), c = M[h.a]; if (slembi(j, 9) * 0.8 + 0.1 > I.current || a.bolga < 0.4) return false; const u = (slembi(i, 10) + t * 0.4) % 1, w = slembi(i, 11) * 6.283; o.position.set(lerp(c[0], h.x, 0.45) + Math.cos(w) * (0.15 + u * 0.45), lerp(c[1], h.y, 0.45) + Math.sin(w) * (0.15 + u * 0.45), 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
      </group>
    </group>
    <group position={[0, 1.75, 0]}>
      {/* Slím */}
      <Blodrur n={64} e={slim} f={(i, t, o) => { const k = mjuk(slembi(i, 12) * 0.8, slembi(i, 12) * 0.8 + 0.2, S.current), u = slembi(i, 13), nid = i % 3 > 0, r = Math.max(0.05, R(u) - 0.1); o.position.set(lerp(X0, X1, u) + 0.05 * Math.sin(t * 0.5 + i), (nid ? -1 : 1) * r * (0.72 + 0.25 * slembi(i, 14)), -0.25 * slembi(i, 15)); o.scale.set(Math.max(0.001, 1.25 * k), Math.max(0.001, 0.62 * k), Math.max(0.001, 0.8 * k)) }} />
      {/* Loftið í loftveginum */}
      <Agnir n={90} litur="#bfe8ff" ljos={0.8} r={0.042} f={(i, t, o) => { const op = 1 - 0.72 * F.current; if (slembi(i, 16) > 0.2 + 0.8 * op) return false; const w = Math.sin(t * 1.15 - 1.57) * 0.34 * op, u = (((slembi(i, 17) + w) % 1) + 1) % 1, q = Math.max(0.05, R(u) - 0.24) * (slembi(i, 18) * 2 - 1); o.position.set(lerp(X0, X1, u), q, 0.12); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }} />
    </group>
    <Merki position={[0.4, stig === 1 && s < 1 ? 1.4 : -1.9, 0.5]} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} /><Merki position={[3.4, 1.9, 0.5]} texti={a.fall > 0.6 ? 'Loftvegur fellur saman' : 'Lítill loftvegur'} flokkur={a.fall > 0.6 ? '' : 'daufur'} /><Merki position={[-2.3, -3.45, 0.3]} texti="Lungnablöðrur" flokkur="daufur" />
  </group>
}
