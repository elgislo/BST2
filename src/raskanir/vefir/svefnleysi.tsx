import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'

/** vaka: kaflar næturinnar sem fólk er vakandi. or: hve vökukerfin eru virk þótt fólk liggi í rúminu. */
const STIG: { vaka: [number, number][]; or: number; merki: string }[] = [
  { vaka: [], or: 0.05, merki: 'Vökukerfið þagnar' },
  { vaka: [[0, 0.13]], or: 0.35, merki: 'Lengur að sofna' },
  { vaka: [[0, 0.17], [0.4, 0.48], [0.7, 0.74]], or: 0.6, merki: 'Vökuboð um nótt' },
  { vaka: [[0, 0.24], [0.37, 0.47], [0.6, 0.67], [0.86, 1]], or: 1, merki: 'Vökukerfið þagnar ekki' },
  { vaka: [[0, 0.05]], or: 0.15, merki: 'Vökukerfið róast' },
]
const NS = 80, X0 = -5.3, X1 = 5.3, BOTN = -3.05, STEF = 14
/** Hæð svefnstigs: 0 vaka, 1 draumsvefn, 2 léttur svefn, 3 djúpsvefn. */
const HAED = [1.95, 1.45, 0.95, 0.4], LITIR = ['#ffb45a', '#ff7ad0', '#6fb7ff', '#5a5cf0'].map((c) => new THREE.Color(c))
/** Fimm hringir á átta tímum. Djúpsvefninn er fyrst og draumarnir lengjast undir morgun. */
const NOTT = STIG.map(({ vaka }) => Array.from({ length: NS }, (_, i) => { const u = (i + 0.5) / NS; if (u < 0.02 || vaka.some(([a, b]) => u >= a && u < b)) return 0; const c = u * 5.33, h = Math.floor(c), f = c - h; if (f > 1 - [0.12, 0.2, 0.28, 0.34, 0.38, 0.6][h]) return 1; return f > 0.14 && f < [0.72, 0.58, 0.32, 0, 0, 0][h] ? 3 : 2 }))
const kurva = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))
/** Vökubrautir úr heilastofni og undirstúku upp í börk. */
const S: P3 = [0.02, 6.68, -0.14], U: P3 = [0.05, 6.9, 0.14], K: P3 = [0, 6.95, -0.25]
const VOKU: P3[][] = [[S, [0.05, 6.95, 0], [0.12, 7.25, 0.4], [0.22, 7.45, 0.62]], [S, [0.06, 7, -0.06], [0.16, 7.4, 0.1], [0.24, 7.68, 0.1]], [S, [0.05, 6.98, -0.12], [0.18, 7.3, -0.3], [0.3, 7.58, -0.4]], [S, [0.04, 6.9, -0.3], [0.14, 7, -0.6], [0.2, 7.02, -0.85]], [U, [0.1, 7.05, 0.35], [0.2, 7.2, 0.6]], [U, [0.02, 6.85, 0], S]]
const SVEFN: P3[][] = [[K, [0.06, 7.02, -0.05], U], [K, [0.1, 7.1, -0.2], [0.2, 7.35, -0.1]], [U, [0.03, 6.82, 0], S]]
/** Heilinn yfir nótt. Súlurnar eru svefnstigin og tunglið gengur eftir þeim. */
export function Svefnrofi({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), O = useMjukt(a.or, 0.6), T = useRef(0), nu = useRef<Float32Array>(Float32Array.from(NOTT[n], (k) => HAED[k])), lit = useMemo(() => NOTT[n].map((k) => LITIR[k].clone()), []), tungl = useRef<THREE.Group>(null), W = useRef(1)
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 }), und = useVef({ a: '#e8a0c8', b: '#8a4a78', tid: 9, hryf: 0.004, gljai: 0.5 })
  const e = useMemo(() => ({ gler: new THREE.MeshPhysicalMaterial({ color: '#b8a0d8', emissive: '#ffb060', emissiveIntensity: 0, transparent: true, opacity: 0.075, roughness: 0.4, clearcoat: 0.5, depthWrite: false }), kong: new THREE.MeshPhysicalMaterial({ color: '#8fe0ff', emissive: '#5fc0ff', emissiveIntensity: 0.6 }), braut: new THREE.MeshStandardMaterial({ color: '#7a5030', roughness: 0.6 }), tungl: new THREE.MeshStandardMaterial({ color: '#fff4d0', emissive: '#ffe8a0', emissiveIntensity: 0.9 }) }), [])
  const f = useMemo(() => { const v = VOKU.map(kurva); return { v, s: SVEFN.map(kurva), g: v.map((c) => new THREE.TubeGeometry(c, 50, 0.009, 8)) } }, []), kubbur = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 3, 0.06).translate(0, 0.5, 0), [])
  const x = (i: number) => lerp(X0, X1, (i + 0.5) / NS)
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), m = NOTT[n]; T.current += d; for (let i = 0; i < NS; i++) { nu.current[i] += (HAED[m[i]] - nu.current[i]) * Math.min(1, d * 2.2); lit[i].lerp(LITIR[m[i]], Math.min(1, d * 2.2)) }
    const u = (T.current % STEF) / STEF, i = Math.min(NS - 1, Math.floor(u * NS)); W.current += ((m[i] === 0 ? 1 : m[i] === 1 ? 0.4 : 0.05) - W.current) * Math.min(1, d * 3)
    const q = tungl.current; if (q) { const y = BOTN + nu.current[i] + 0.36; q.position.set(lerp(X0, X1, u), q.position.y + (y - q.position.y) * Math.min(1, d * 7), 0.35); q.scale.setScalar(Math.min(1, u * 20, (1 - u) * 20)) }
    e.gler.emissiveIntensity = 0.32 * Math.max(W.current, O.current * 0.5); e.kong.emissiveIntensity = 1.2 * (1 - W.current * 0.8)
  })
  return <group position={sima ? [0.1, 0.95, 0] : [0.85, 0.2, 0]} scale={sima ? 0.52 : 0.93}>
    <group position={[-0.1, 1.6, 0]} rotation={[0.05, -1.15, 0]} scale={2.5}><group position={[0, -7.02, 0.05]}>
      {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((k) => <mesh key={k} geometry={h[k]} material={e.gler} raycast={() => null} renderOrder={3} />)}
      {['bru', 'midheili', 'maenukylfa'].map((k) => <mesh key={k} geometry={h[k]} material={stofn} raycast={() => null} />)}<mesh geometry={h.undirstuka} material={und} raycast={() => null} /><mesh geometry={h.heilakongull} material={e.kong} raycast={() => null} />
      {f.g.map((g, i) => <mesh key={i} geometry={g} material={e.braut} raycast={() => null} />)}
      <Agnir n={170} litur="#ff9a3c" ljos={1} r={0.021} f={(i, t, o) => { if (slembi(i, 1) > Math.max(W.current, O.current * 0.55)) return false; const u = (slembi(i, 2) + t * 0.2) % 1; f.v[i % 6].getPointAt(u, o.position); o.position.x += (slembi(i, 3) - 0.5) * 0.04; o.position.y += (slembi(i, 4) - 0.5) * 0.04; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
      <Agnir n={80} litur="#8fe0ff" ljos={0.9} r={0.019} f={(i, t, o) => { if (slembi(i, 5) > (1 - W.current) * (1 - 0.6 * O.current)) return false; const u = (slembi(i, 6) + t * 0.1) % 1; f.s[i % 3].getPointAt(u, o.position); o.position.x += (slembi(i, 7) - 0.5) * 0.06; o.position.y += (slembi(i, 8) - 0.5) * 0.06; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
      <Merki position={[0.05, 6.62, -0.12]} hlid={sima ? -60 : -90} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} />{!sima && <><Merki position={[0, 6.95, -0.25]} hlid={110} texti="Heilaköngull" flokkur="lina daufur" /><Merki position={[0.06, 6.9, 0.16]} hlid={-150} texti="Undirstúka" flokkur="lina daufur" /></>}
    </group></group>
    <Agnir n={NS} litur="#fff" ljos={0.16} lita={(i, c) => { c.copy(lit[i]) }} f={(i, _t, o) => { o.position.set(x(i), BOTN, 0); o.scale.set(((X1 - X0) / NS) * 0.92, nu.current[i], 0.75) }}><primitive object={kubbur} attach="geometry" /></Agnir>
    <group ref={tungl} position={[X0, 0, 0.35]}><mesh material={e.tungl} raycast={() => null}><sphereGeometry args={[0.19, 32, 24]} /></mesh></group>
    {!sima && <><Merki position={[X0 + 0.2, BOTN + 2.35, 0.4]} texti="Kvöld" flokkur="daufur" /><Merki position={[4.4, BOTN + 2.35, 0.4]} texti="Morgunn" flokkur="daufur" /></>}<Merki position={[lerp(X0, X1, 0.3), BOTN + 0.62, 0.55]} texti={mjuk(0.5, 1, a.or) > 0.5 ? 'Lítill djúpsvefn' : 'Djúpsvefn'} flokkur="daufur" />
  </group>
}
