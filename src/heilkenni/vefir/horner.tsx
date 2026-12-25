import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js'
import { Framauga } from '../../auga/Framauga'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { useSima } from '../Litningar'
import { K, Mott, Rammi, S, slanga, type P3 } from '../Rammi'

const LIT = ['#d0a040', '#4aa884', '#5a80d0']
/** Hornermegin er alltaf hægra megin á skjánum. */
const X = 2.0

/* ---------- Augun ---------- */
/** Tvö augu hlið við hlið. p er geisli sjáaldurs í mm: [hitt augað, Horner]. */
function Augnapar({ p, sig, merki, lykill }: { p: () => [number, number]; sig: () => number; merki: string; lykill: number }) {
  return <Rammi y={0.35} snu={[0, 0, 0]}>
    <group position={[-X, 0, 0]} scale={0.62}><Framauga p={() => p()[0]} /></group>
    <group position={[X, 0, 0]} scale={0.62}><Framauga p={() => p()[1]} sig={sig} /></group>
    <Merki position={[-X, 2.1, 0]} texti="Hitt augað" flokkur="daufur" /><Merki position={[X, 2.1, 0]} texti="Horner" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.7, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
/** v = 0: bjart. v = 1: ljósið slokknar og kviknar aftur í lotum. */
export function Augun({ v }: Senueigindi) {
  const t0 = useTimi(v), pera = useRef<THREE.MeshBasicMaterial>(null), sima = useSima(), l = useMemo(() => [new THREE.Color('#5a4a38'), new THREE.Color('#ffe8a8')], [])
  const lota = () => t0.current % 15, dimmt = () => v === 1 && lota() > 1.2 && lota() < 12.5
  useFrame(() => pera.current?.color.lerp(l[dimmt() ? 0 : 1], 0.12))
  const vik = (h: number) => { if (!v) return 0; const q = lota() - 1.2; return q < 0 ? 0 : q < 11.3 ? 1 - Math.exp(-q / h) : (1 - Math.exp(-11.3 / h)) * Math.exp(-(q - 11.3) / 0.35) }
  return <group>
    <Augnapar p={() => [1.35 + 2.05 * vik(1.1), 1.1 + 1.0 * vik(5)]} sig={() => 0.36} lykill={v} merki={v ? 'Hægra sjáaldrið er lengi að stækka' : 'Lítill munur í birtu'} />
    <group position={sima ? [0.1, 2.55, 0] : [1.05, 2.95, 0]} scale={sima ? 0.5 : 0.9}><mesh raycast={() => null}><sphereGeometry args={[0.24, 32, 24]} /><meshBasicMaterial ref={pera} color="#ffe8a8" /></mesh><mesh position={[0, 0.3, 0]} raycast={() => null}><cylinderGeometry args={[0.1, 0.15, 0.22, 24]} /><Mott c="#6a6478" /></mesh></group>
  </group>
}
/** v = 1: dropar falla í bæði augun og munurinn snýst við. */
export function Dropar({ v }: Senueigindi) {
  const t0 = useTimi(v), k = () => (v ? S(t0.current, 2.2, 5.5) : 0)
  return <group>
    <Augnapar p={() => [2.0 - 0.35 * k(), 1.25 + 1.45 * k()]} sig={() => 0.36 * (1 - k())} lykill={v} merki={v ? 'Nú er Horner-sjáaldrið stærra' : 'Horner-sjáaldrið er minna'} />
    {v === 1 && <Rammi y={0.35} snu={[0, 0, 0]}><Agnir n={4} litur="#6ab0e8" ljos={0.2} f={(i, _t, o) => { const u = t0.current - 0.3 - Math.floor(i / 2) * 0.8; if (u < 0 || u > 1) return false; o.position.set(i % 2 ? X : -X, 2.6 - 2.5 * u * u, 1.9); o.scale.set(0.8, 1.15, 0.8) }}><sphereGeometry args={[0.16, 24, 18]} /></Agnir></Rammi>}
  </group>
}

/* ---------- Leiðin ---------- */
const TAUG: P3[][] = [
  [[0.03, 6.92, 0.08], [0.05, 6.75, -0.08], [0.06, 6.45, -0.2], [0.06, 6.0, -0.3], [0.06, 5.5, -0.42], [0.08, 4.95, -0.48]],
  [[0.08, 4.95, -0.48], [0.3, 4.98, -0.3], [0.5, 5.14, -0.02], [0.42, 5.4, 0.08], [0.33, 5.65, 0.08], [0.31, 5.92, 0.08]],
  [[0.31, 5.92, 0.08], [0.31, 6.2, 0.12], [0.27, 6.45, 0.25], [0.24, 6.62, 0.45], [0.27, 6.76, 0.72]],
]
export function Leidin({ v }: Senueigindi) {
  const sima = useSima(), likami = useNet('likami'), h = useNet('heili'), l = useNet('ondun'), snu = useRef<THREE.Group>(null), t = useRef(0)
  const gler = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 n,v;varying float y;void main(){y=position.y;vec4 e=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}',
    fragmentShader: 'varying vec3 n,v;varying float y;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.);gl_FragColor=vec4(vec3(.72,.58,.86),(.05+.6*f)*smoothstep(3.7,4.6,y));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
  }), [])
  const ferlar = useMemo(() => TAUG.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))), []), net = useMemo(() => TAUG.map((p) => slanga(p, 0.035)), []), rof = useMemo(() => ferlar.map((f) => f.getPoint(0.5)), [ferlar])
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); if (snu.current) snu.current.rotation.y = -0.45 + 0.3 * Math.sin(t.current * 0.35) })
  const lungu = useMemo(() => Object.keys(l).filter((n) => n.startsWith('lunga')), [l])
  return <group position={sima ? [0.1, 1.0, 0] : [1.05, 0.2, 0]} scale={sima ? 0.72 : 1.5}><group ref={snu}><group position={[0, -6.0, 0]}>
    <mesh geometry={likami.hud} material={gler} renderOrder={6} raycast={() => null} />
    {['midheili', 'bru', 'maenukylfa', 'undirstuka', 'litliheili'].map((n) => <mesh key={n} geometry={h[n]} raycast={() => null} renderOrder={3}><meshPhysicalMaterial color="#b890b0" transparent opacity={0.28} depthWrite={false} roughness={0.7} /></mesh>)}
    {lungu.map((n) => <mesh key={n} geometry={l[n]} raycast={() => null} renderOrder={3}><meshPhysicalMaterial color="#c07a80" transparent opacity={0.22} depthWrite={false} roughness={0.7} /></mesh>)}
    {net.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><Mott c={v && i > v - 1 ? '#5a5264' : LIT[i]} /></mesh>)}
    {[TAUG[0][5], TAUG[1][5]].map((p, i) => <mesh key={i} position={p} raycast={() => null}><sphereGeometry args={[0.075, 24, 18]} /><Mott c={LIT[i + 1]} /></mesh>)}
    <mesh position={TAUG[2][4]} raycast={() => null}><sphereGeometry args={[0.12, 32, 24]} /><Mott c="#e0d8d0" /></mesh><mesh position={[0.27, 6.76, 0.8]} raycast={() => null}><sphereGeometry args={[0.055, 24, 18]} /><Mott c="#2a4a60" /></mesh>
    <Agnir n={9} litur="#fff0b0" ljos={0.5} r={0.055} f={(i, tt, o) => { const u = ((i / 9 + tt * 0.11) % 1) * 3, j = Math.min(2, Math.floor(u)), w = u - j; if (v && (j > v - 1 || (j === v - 1 && w > 0.48))) return false; ferlar[j].getPoint(w, o.position) }} />
    {v > 0 && <Agnir n={3} litur="#d04038" ljos={0.35} f={(i, tt, o) => { o.position.copy(rof[v - 1]); o.rotation.set(0, 0, i * 1.05); o.scale.setScalar(1 + 0.12 * Math.sin(tt * 4)) }}><capsuleGeometry args={[0.022, 0.24, 6, 12]} /></Agnir>}
  </group></group>
    <Merki key={v} position={[0, sima ? -1.95 : -1.75, 0]} texti={['Frá heila til auga', 'Rofið í heila eða mænu', 'Rofið við lungnatoppinn', 'Rofið við hálsslagæðina'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Andlitið ---------- */
const AUGU: P3[] = [[-3.1, 1.05, 7.05], [3.1, 1.05, 7.05]]
export function Merkin({ v }: Senueigindi) {
  const sima = useSima(), g = useNet('hofud'), hud = useVef({ a: '#a88074', b: '#8a5f58', tid: 0.12, hryf: 0, gljai: 0.3 }), rodi = useMjukt(v === 3 ? 1 : 0, 1.2), nalaegt = useMjukt(v < 2 ? 1 : 0, 1.4), lok = useRef<(THREE.Mesh | null)[]>([]), sj = useRef<(THREE.Mesh | null)[]>([]), rot = useRef<THREE.Group>(null), t = useRef(0)
  const kupa = useMemo(() => new THREE.SphereGeometry(1.36, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), [])
  const flekkur = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { k: { value: 0 } },
    vertexShader: 'varying vec3 q,n;void main(){q=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float k;varying vec3 q,n;void main(){float a=smoothstep(.1,1.6,q.x)*smoothstep(-1.,4.,q.z)*smoothstep(-10.,-6.,q.y)*k;gl_FragColor=vec4(vec3(.62,.1,.07)*(.45+.6*max(0.,n.z)),a*.62);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
  }), [])
  const dropar = useMemo(() => { const m = new THREE.Mesh(g.hud.index ? g.hud.toNonIndexed() : g.hud), s = new MeshSurfaceSampler(m); s.build(); const u: THREE.Vector3[] = [], p = new THREE.Vector3(); for (let i = 0; i < 9000 && u.length < 70; i++) { s.sample(p); if (p.x < -0.8 && p.z > 4 && p.y > -7 && p.y < 9.5 && !(Math.abs(p.x + 3.1) < 2 && Math.abs(p.y - 1.05) < 1.6)) u.push(p.clone()) } return u }, [g])
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); flekkur.uniforms.k.value = rodi.current; const b = Math.max(0, 1 - Math.abs((t.current % 4.6) - 0.15) / 0.13)
    lok.current.forEach((m, i) => { if (m) { const s = i >= 2 ? (v ? 0.36 : 0.2) : 0, k = Math.max(s, b); m.rotation.x = i % 2 ? 3.54 - 0.12 * k : -0.35 + 0.88 * k } })
    sj.current.forEach((m, i) => m?.scale.set(i ? 0.6 : 1.45, 1, i ? 0.6 : 1.45))
    if (rot.current) { const s = 0.2 + 0.05 * nalaegt.current; rot.current.scale.setScalar(s); rot.current.position.y = -0.1 * nalaegt.current; rot.current.rotation.y = 0.13 * Math.sin(t.current * 0.5) }
  })
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.25, 0]} scale={sima ? 0.46 : 0.95}><group ref={rot}>
    <mesh geometry={g.hud} material={hud} raycast={() => null} /><mesh geometry={g.eyru} material={hud} raycast={() => null} /><mesh geometry={g.hud} material={flekkur} renderOrder={5} raycast={() => null} />
    {AUGU.map((p, i) => <group key={i} position={p}>
      <mesh raycast={() => null}><sphereGeometry args={[1.22, 40, 32]} /><meshPhysicalMaterial color="#e6dcd6" roughness={0.35} clearcoat={0.6} envMapIntensity={0.3} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[1.235, 40, 12, 0, Math.PI * 2, 0, 0.5]} /><meshPhysicalMaterial color="#3a8a90" roughness={0.25} clearcoat={1} envMapIntensity={0.3} /></mesh>
      <mesh ref={(m) => { sj.current[i] = m }} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[1.25, 40, 12, 0, Math.PI * 2, 0, 0.23]} /><meshPhysicalMaterial color="#0a060a" roughness={0.25} clearcoat={1} envMapIntensity={0.3} /></mesh>
      {[0, 1].map((j) => <mesh key={j} ref={(m) => { lok.current[i * 2 + j] = m }} geometry={kupa} material={hud} raycast={() => null} />)}
    </group>)}
    <Agnir n={dropar.length} litur="#7ab8e0" ljos={0.12} r={0.19} f={(i, tt, o) => { if (v !== 2) return false; const u = (slembi(i, 71) + tt * 0.16) % 1; o.position.copy(dropar[i]); o.position.z += 0.08; o.position.y -= 0.5 * S(u, 0.6, 1); o.scale.setScalar(S(u, 0, 0.5) * (1 - S(u, 0.85, 1))) }} />
  </group>
    <Merki key={v} position={[0, -2.95, 0]} texti={['Minna sjáaldur hægra megin', 'Hægra lokið sígur', 'Enginn sviti hægra megin', 'Víðar æðar hægra megin'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Hálsslagæðin ---------- */
const VEGG = 1.0
/** Æðin í hálfu sniði. bunga er þrýstingur blóðs í veggnum þar sem rifan er. */
function vegg(g: THREE.BufferGeometry, k: number, r: number, inn: boolean) {
  const p = g.attributes.position; for (let i = 0; i <= 60; i++) for (let j = 0; j <= 64; j++) { const y = (i / 60 - 0.5) * 5, a = (j / 64) * Math.PI * 2, b = Math.exp(-((y / 0.85) ** 2)) * Math.max(0, Math.cos(a)) ** 1.5 * k, R = r + (inn ? -0.72 : 0.5) * b; p.setXYZ(i * 65 + j, Math.cos(a) * R, y, Math.sin(a) * R) } p.needsUpdate = true; g.computeVertexNormals()
}
export function Aedin({ v }: Senueigindi) {
  const k = useMjukt(v, 0.8), G = useMemo(() => [new THREE.PlaneGeometry(1, 1, 64, 60), new THREE.PlaneGeometry(1, 1, 64, 60)], []), fyrr = useRef(-1)
  const taug = useMemo(() => new THREE.PlaneGeometry(1, 1), []), tr = useRef<THREE.Mesh>(null), braut = (y: number) => 1.16 + 0.5 * Math.exp(-((y / 0.85) ** 2)) * k.current
  useFrame(() => { if (Math.abs(fyrr.current - k.current) < 0.002) return; fyrr.current = k.current; vegg(G[0], k.current, VEGG, false); vegg(G[1], k.current, 0.8, true); if (tr.current) { tr.current.geometry.dispose(); tr.current.geometry = slanga(Array.from({ length: 24 }, (_, i) => { const y = (i / 23 - 0.5) * 5; return [braut(y), y, 0] as P3 }), 0.085) } })
  return <Rammi y={0.35} snu={[0.08, -0.35, 0]}><group position={[-0.7, 0, 0]}>
    <mesh geometry={G[0]} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color="#c8606a" transparent opacity={0.3} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} envMapIntensity={0.3} /></mesh>
    <mesh geometry={G[1]} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#b04a54" transparent opacity={0.3} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} envMapIntensity={0.3} /></mesh>
    <mesh ref={tr} geometry={taug} raycast={() => null}><Mott c={LIT[0]} /></mesh>
    <Agnir n={60} litur="#a82a34" ljos={0.06} r={0.15} f={(i, t, o) => { const u = (slembi(i, 81) + t * 0.16) % 1, y = -2.5 + u * 5, w = slembi(i, 82) * 6.283, r = 0.62 * Math.sqrt(slembi(i, 83)), b = Math.exp(-((y / 0.85) ** 2)) * k.current; let x = Math.cos(w) * r; x = x > 0.05 ? 0.05 + (x - 0.05) * (1 - 0.95 * b) : x; o.position.set(x, y, Math.sin(w) * r); o.rotation.set(t * 0.6 + i, i, 0); o.scale.set(1, 1, 0.4) }} />
    {/* Blóð sem treðst inn í vegginn */}
    <Agnir n={46} litur="#7a1420" ljos={0.05} r={0.17} f={(i, t, o) => { const s = S(k.current, 0.2 + 0.5 * slembi(i, 84), 0.5 + 0.5 * slembi(i, 84)); if (s < 0.03) return false; const y = (slembi(i, 85) - 0.5) * 1.7, b = Math.exp(-((y / 0.85) ** 2)), a = (slembi(i, 86) - 0.5) * 1.5, R = 0.55 + (0.35 + 0.42 * slembi(i, 87)) * b; o.position.set(Math.cos(a) * R, y + 0.02 * Math.sin(t * 2 + i), Math.sin(a) * R); o.scale.setScalar(s * b) }} />
    <Agnir n={5} litur="#ffe8a0" ljos={0.5} r={0.13} f={(i, t, o) => { const u = (i / 5 + t * 0.2) % 1, y = -2.5 + u * 5; if (y > -0.7 && k.current > 0.4) return false; o.position.set(braut(y), y, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    {/* Augað í endanum */}
    <group position={[3.0, 1.35, 0.3]} rotation={[0, 0.3, 0]} scale={0.37}><Framauga p={() => 2.6 - 1.4 * K(k.current, 0, 1)} sig={() => 0.36 * k.current} /></group>
    <Merki position={[-0.2, 2.85, 0]} texti="Hálsslagæð" flokkur="daufur" /><Merki position={[1.75, -1.9, 0]} texti="Driftaug" flokkur="daufur" />
    <Merki key={v} position={[0.7, -2.95, 0]} texti={v ? 'Boðin komast ekki upp' : 'Boðin komast upp að auganu'} flokkur="fremst" /></group>
  </Rammi>
}
