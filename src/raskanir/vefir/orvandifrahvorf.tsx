import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, Ferill, Grunnlina, Heili, lysa, stada, Svid, useSima } from './sameiginlegt/Heilanet'

/** forði: dópamín í blöðrum, lo: losun, vid: sýnilegir D2-viðtakar af átta, st: 0 stendur, 1 liggur, 2 situr í rúminu, grár: litleysi, dagar: dægrahraði, sól: hæð sólar, simi: kveikjan, sv: svar heilans, u: staður á tímalínu. */
const STIG = [
  { fo: 1, lo: 0.35, vid: 8, st: 0, gr: 0, dagar: 0, sol: 0.8, simi: 0, sv: 0.3, u: -1, m: 'Hófleg losun', p: 'Úthvíld manneskja' },
  { fo: 0.5, lo: 1, vid: 7, st: 0, gr: 0, dagar: 1, sol: 0.8, simi: 0, sv: 1, u: -1, m: 'Dópamínflóð', p: 'Vakað dögum saman' },
  { fo: 0.15, lo: 0.06, vid: 5, st: 1, gr: 0.75, dagar: 0, sol: -0.6, simi: 0, sv: 0.04, u: 0, m: 'Lítið dópamín', p: 'Djúpur svefn' },
  { fo: 0.4, lo: 0.14, vid: 5, st: 2, gr: 0.9, dagar: 0, sol: 0.45, simi: 0, sv: 0.12, u: 0.25, m: 'Fáir viðtakar', p: 'Fátt gleður' },
  { fo: 0.75, lo: 0.75, vid: 6, st: 0, gr: 0.35, dagar: 0, sol: -0.3, simi: 1, sv: 0.95, u: 0.6, m: 'Dópamín losnar', p: 'Síminn lýsir' },
  { fo: 0.95, lo: 0.3, vid: 7, st: 0, gr: 0, dagar: 0, sol: 0.85, simi: 1, sv: 0.25, u: 1, m: 'Hófleg losun', p: 'Síminn er bara sími' },
]
const lina = (v: number[]) => (u: number) => { const q = Math.min(3.9999, Math.max(0, u * 4)), i = Math.floor(q), w = (1 - Math.cos((q - i) * Math.PI)) / 2; return v[i] + (v[i + 1] - v[i]) * w }
/** Meðaltöl úr Parvaz 2016: 2 dagar, 1 vika, 1, 6 og 12 mánuðir. Kvarðað svo hæsta gildið sé nálægt 1. */
const FINN = lina([26.05, 18.7, 10.87, 6.92, 3].map((v) => v / 28)), SVAR = lina([0.17, 0.36, 1.26, 1.17, -0.27].map((v) => (v + 0.4) / 1.75))
const HB = 0.62, GOLF = -3.5, KX: [number, number] = [1.05, 4.3], KY = -3.05, KH = 1.55, TX = 2.6, HIM = -0.5

/** Herbergið, taugaendinn og tvær línur: löngunin sem fólk finnur dofnar en svar heilans við kveikju vex fyrst. */
export function Kveikjan(e: Senueigindi) {
  const a = stada(STIG, e, 4), sima = useSima(), G = useMjukt(a.gr, 0.8), L = useMjukt(a.lo, 0.9), Fo = useMjukt(a.fo, 0.8), Si = useMjukt(a.simi, 1), T = useRef(0), sol = useRef(0.8), fasi = useRef(0)
  const man = useRef<THREE.Group>(null), sun = useRef<THREE.Group>(null), tung = useRef<THREE.Mesh>(null), vis = useRef<THREE.Group>(null), hr = useRef<THREE.Group>(null), d2 = useRef<(THREE.Group | null)[]>([]), vd = useRef(Array(8).fill(1))
  const m = useMemo(() => ({ v: lysa('#6a4a78', 0.1), g: lysa('#4a3a58', 0.05), r: lysa('#8a5a3e', 0.05), d: lysa('#d9d2e6', 0.06), sg: lysa('#4f86c8', 0.1), h: lysa('#7fb8ea', 0.45), s: lysa('#ffd45a', 0.9), t: lysa('#e6e9ff', 0.7), sk: lysa('#1c1a26', 0.02), sl: lysa('#7fd6ff', 0), ta: new THREE.MeshPhysicalMaterial({ color: '#d79ab8', transparent: true, opacity: 0.22, roughness: 0.3, clearcoat: 0.6, depthWrite: false, side: THREE.DoubleSide }), vi: lysa('#6fb0ff', 0.12), hi: lysa('#8a78a8', 0.06), bl: lysa('#ffd0e4', 0.1), kl: lysa('#f2eefa', 0.08) }), [])
  const lit = useMemo(() => ({ v: [new THREE.Color('#6a4a78'), new THREE.Color('#4a484f')], sg: [new THREE.Color('#4f86c8'), new THREE.Color('#62646c')], h: [new THREE.Color('#0c1230'), new THREE.Color('#7fb8ea'), new THREE.Color('#8a8f98')] }), [])
  const endi = useMemo(() => new THREE.LatheGeometry([[0.2, 2.1], [0.21, 1.6], [0.3, 1.25], [0.75, 0.95], [1.12, 0.55], [1.2, 0.2], [1.1, 0.03], [0.9, 0], [0, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 72), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const t = T.current
    if (a.dagar) { fasi.current += dt * 0.9; sol.current = Math.sin(fasi.current) } else sol.current += (a.sol - sol.current) * Math.min(1, dt * 1.6)
    const b = THREE.MathUtils.smoothstep(sol.current, -0.35, 0.4)
    m.h.color.copy(lit.h[0]).lerp(lit.h[1], b).lerp(lit.h[2], G.current * b * 0.8); m.h.emissive.copy(m.h.color)
    m.v.color.copy(lit.v[0]).lerp(lit.v[1], G.current).multiplyScalar(0.55 + 0.45 * b); m.v.emissive.copy(m.v.color); m.sg.color.copy(lit.sg[0]).lerp(lit.sg[1], G.current); m.sg.emissive.copy(m.sg.color)
    if (sun.current) { sun.current.position.y = -0.42 + 0.62 * sol.current; sun.current.visible = sol.current > -0.02 } if (tung.current) { tung.current.position.y = -0.42 - 0.75 * sol.current; tung.current.visible = sol.current < -0.08 }
    if (man.current) { const q = man.current, w = a.st === 1 ? [-1.75, GOLF + 0.82, 0.2, -Math.PI / 2, Math.PI / 2] : a.st === 2 ? [-3.35, GOLF + 0.66 - 0.86 * 0.95, 0.2, 0, Math.PI / 2] : [-1.05, GOLF + 0.06, 0.75, 0, a.simi ? 0.75 : 0.1]; const k = Math.min(1, dt * 3); q.position.x += (w[0] - q.position.x) * k; q.position.y += (w[1] - q.position.y) * k; q.position.z += (w[2] - q.position.z) * k; q.rotation.y += (w[4] - q.rotation.y) * k; const i = q.children[0]; i.rotation.x += (w[3] - i.rotation.x) * k }
    m.sl.emissiveIntensity = Si.current * (0.75 + 0.25 * Math.sin(t * 5)); hr.current?.children.forEach((c, i) => { const u = (t * 0.45 + i / 3) % 1; c.visible = Si.current > 0.3; c.scale.setScalar(0.2 + u * (a.sv > 0.6 ? 1.1 : 0.45)); (c as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>).material.opacity = 0.55 * (1 - u) * Si.current })
    d2.current.forEach((q, i) => { const v = vd.current, til = [0, 5, 2, 7, 4, 1, 6, 3].indexOf(i) < a.vid ? 1 : 0; v[i] += (til - v[i]) * Math.min(1, dt * 1.5); if (q) { q.position.y = HIM - 0.03 - 0.4 * (1 - v[i]); q.scale.setScalar(Math.max(0.001, v[i])) } })
    if (vis.current) { vis.current.visible = a.u >= 0; vis.current.position.x += (KX[0] + (KX[1] - KX[0]) * Math.max(0, a.u) - vis.current.position.x) * Math.min(1, dt * 3) }
  })
  return <Svid>
    <Heili p={[-2.2, 1.75, 0]} s={1.75} blik={0.4} ljos={{ djupkjarnar: ['#ffb347', a.sv], midheili: ['#ffb347', a.sv * 0.6], ennisblad: ['#ffb347', a.simi ? a.sv * 0.55 : 0.05], hnakkablad: ['#7fd6ff', a.simi * 0.7] }}
      leidir={[{ k: [[0.04, 6.7, -0.08], [0.1, 6.9, 0.08], [0.15, 7.03, 0.2]], litur: '#ff9ad0', magn: a.sv }, { k: [[0.1, 7.1, -0.75], [0.25, 7.25, -0.35], [0.22, 7.15, 0], [0.15, 7.03, 0.2]], litur: '#7fd6ff', magn: a.simi * a.sv }]}
      merki={[{ p: [0.15, 7.03, 0.2], t: a.sv > 0.8 ? 'Sterkt svar' : a.sv < 0.13 ? 'Dauf umbun' : 'Umbun', hlid: -95, f: a.sv > 0.8 ? 'fremst' : 'daufur' }]} />
    {/* Taugaendi með blöðrum að ofan og himna með D2-viðtökum að neðan. */}
    <group position={[TX, 0, 0]}>
      <mesh geometry={endi} material={m.ta} position={[0, 0.35, 0]} raycast={ekki} renderOrder={4} />
      <Agnir n={26} litur="#ff9ad0" ljos={0.3} r={0.125} f={(i, t, o) => { const v = THREE.MathUtils.clamp(Fo.current * 26 - i, 0, 1); if (v <= 0) return false; const w = i * 2.4, r = 0.88 * Math.sqrt(((i * 7) % 26 + 0.5) / 26), h = 0.55 + 0.62 * slembi(i, 2) * (1 - 0.55 * r); o.position.set(r * Math.cos(w), h + 0.02 * Math.sin(t + i), r * Math.sin(w) * 0.75); o.scale.setScalar(v) }} />
      <Agnir n={90} litur="#ff9ad0" ljos={0.45} r={0.036} f={(i, t, o) => { if (slembi(i, 1) > L.current) return false; const u = (slembi(i, 2) + t * (0.16 + 0.1 * slembi(i, 6))) % 1; o.position.set((slembi(i, 3) - 0.5) * (1.2 + 1.1 * u), 0.32 - 0.72 * u + 0.04 * Math.sin(t * 3 + i), (slembi(i, 4) - 0.5) * 0.9); o.scale.setScalar(Math.min(1, 7 * Math.min(u, 1 - u))) }} />
      <mesh material={m.hi} position={[0, HIM - 0.13, 0]} raycast={ekki}><boxGeometry args={[3.2, 0.16, 1.1]} /></mesh>
      {Array.from({ length: 8 }, (_, i) => <group key={i} ref={(q) => { d2.current[i] = q }} position={[-1.33 + i * 0.38, HIM, 0.3]}>{[-0.06, 0.06].map((x) => <mesh key={x} material={m.vi} position={[x, 0, 0]} rotation={[0, 0, -x * 4]} raycast={ekki}><capsuleGeometry args={[0.055, 0.26, 10, 20]} /></mesh>)}</group>)}
      <Merki position={[0, 2.35, 0.2]} texti={a.m} flokkur={a.lo > 0.7 ? 'fremst' : ''} />
    </group>
    {/* Herbergið */}
    <group>
      <mesh material={m.v} position={[-1.85, GOLF + 1.25, -0.75]} raycast={ekki}><boxGeometry args={[4.7, 2.5, 0.1]} /></mesh><mesh material={m.g} position={[-1.85, GOLF - 0.03, 0.2]} raycast={ekki}><boxGeometry args={[4.7, 0.1, 1.95]} /></mesh>
      <group position={[-2.05, GOLF + 1.62, -0.68]}><mesh material={m.h} raycast={ekki}><planeGeometry args={[1.3, 1.1]} /></mesh>
        <group ref={sun} position={[0.2, 0, 0.03]}><mesh material={m.s} raycast={ekki}><circleGeometry args={[0.13, 40]} /></mesh></group><mesh ref={tung} material={m.t} position={[-0.25, 0, 0.03]} raycast={ekki}><circleGeometry args={[0.1, 40]} /></mesh>
        <mesh material={m.v} position={[0, -0.8, 0.02]} raycast={ekki}><planeGeometry args={[1.5, 0.5]} /></mesh>{[[0, 0.55, 1.4, 0.07], [0, -0.55, 1.5, 0.09], [-0.67, 0, 0.07, 1.1], [0.67, 0, 0.07, 1.1], [0, 0, 0.045, 1.1]].map(([x, y, b, h], i) => <mesh key={i} material={m.d} position={[x, y, 0.06]} raycast={ekki}><boxGeometry args={[b, h, 0.07]} /></mesh>)}</group>
      <group position={[-2.75, GOLF, 0.2]}><mesh material={m.r} position={[0, 0.25, 0]} raycast={ekki}><boxGeometry args={[2.2, 0.2, 1]} /></mesh><mesh material={m.r} position={[-1.1, 0.55, 0]} raycast={ekki}><boxGeometry args={[0.1, 1.1, 1]} /></mesh>{[[-1, -0.42], [-1, 0.42], [1, -0.42], [1, 0.42]].map(([x, z]) => <mesh key={`${x}${z}`} material={m.r} position={[x, 0.08, z]} raycast={ekki}><cylinderGeometry args={[0.05, 0.05, 0.2, 20]} /></mesh>)}
        <mesh material={m.d} position={[0.02, 0.45, 0]} raycast={ekki}><boxGeometry args={[2.1, 0.22, 0.94]} /></mesh><mesh material={m.kl} position={[-0.8, 0.62, 0]} scale={[1, 0.45, 1.5]} raycast={ekki}><sphereGeometry args={[0.25, 36, 24]} /></mesh>
        <mesh material={m.sg} position={[a.st ? 0.42 : 0.55, a.st ? 0.68 : 0.59, 0]} scale={a.st ? [1, 1.15, 1] : [0.4, 1, 1.4]} rotation={[0, 0, Math.PI / 2]} raycast={ekki}><capsuleGeometry args={[0.3, a.st ? 0.75 : 0.5, 12, 36]} /></mesh></group>
      <group position={[0.05, GOLF, 0.1]}><mesh material={m.r} position={[0, 0.62, 0]} raycast={ekki}><cylinderGeometry args={[0.36, 0.36, 0.06, 48]} /></mesh><mesh material={m.r} position={[0, 0.3, 0]} raycast={ekki}><cylinderGeometry args={[0.05, 0.16, 0.6, 28]} /></mesh>
        <group position={[0, 0.88, 0.05]} rotation={[-0.25, -0.35, 0]}><mesh material={m.sk} raycast={ekki}><boxGeometry args={[0.26, 0.46, 0.04]} /></mesh><mesh material={m.sl} position={[0, 0, 0.023]} raycast={ekki}><planeGeometry args={[0.22, 0.4]} /></mesh>
          <group ref={hr}>{[0, 1, 2].map((i) => <mesh key={i} position={[0, 0, 0.05]} raycast={ekki}><torusGeometry args={[0.5, 0.012, 10, 60]} /><meshBasicMaterial color="#7fd6ff" transparent opacity={0} depthWrite={false} /></mesh>)}</group></group></group>
      <group ref={man} position={[-1.05, GOLF + 0.06, 0.75]}><group><Barn fullord sofandi={a.st === 1} s={0.95} bolur="#d8905a" buxur="#4a5a8a" har="#4a3428" stelling={(t) => (a.st === 2 ? { vinstri: -1.5, haegri: -1.5, hofud: 0.42 + 0.03 * Math.sin(t), armarF: 0.5 } : a.st === 1 ? { armarF: 0.05 } : a.dagar ? { hofud: 0.12 * Math.sin(t * 4), armarF: 0.5 + 0.35 * Math.sin(t * 6), vinstri: 0.1 * Math.sin(t * 6), haegri: -0.1 * Math.sin(t * 6) } : { hofud: a.simi && a.sv > 0.6 ? 0.3 : 0.03 * Math.sin(t), armarF: 0.04 })} /></group></group>
      <Merki position={[-3.3, GOLF + 2.75, 0.1]} texti={a.p} flokkur="daufur" />
    </group>
    {/* Tímalínan */}
    <Grunnlina x={KX} y={KY - 0.06} /><Ferill x={KX} y={KY} h={KH} lit="#8fd0ff" f={FINN} fylling={0} r={0.04} /><Ferill x={KX} y={KY} h={KH} lit="#ffb347" f={SVAR} fylling={0} r={0.04} z={0.05} />
    <group ref={vis} position={[KX[0], KY, 0.1]}>{[[SVAR, m.s], [FINN, m.sl]].map(([f], i) => <mesh key={i} material={i ? m.t : m.s} position={[0, (f as (u: number) => number)(Math.max(0, a.u)) * KH, 0.05]} raycast={ekki}><sphereGeometry args={[HB * 0.17, 28, 20]} /></mesh>)}</group>
    {!sima && <><Merki position={[KX[0] + 0.2, KY - 0.35, 0]} texti="2 dagar" flokkur="daufur" /><Merki position={[(KX[0] + KX[1]) / 2, KY - 0.35, 0]} texti="1 mánuður" flokkur="daufur" /><Merki position={[KX[1] - 0.05, KY - 0.35, 0]} texti="1 ár" flokkur="daufur" /></>}
  </Svid>
}
