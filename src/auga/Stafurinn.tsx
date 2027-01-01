import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { MJO } from './Auga'
import './auga.css'
import { tala } from './ljosfraedi'

type Syn = 'ljos' | 'myrkur'
/* ---------- Stafurinn ---------- */
const S = { virkt: 0, cg: 1, vm: -40, skot: 0, t: 0, sidast: -9 }
const R = 1.05, YT = -1.35, YB = -5.6, ND = 46, NG = 84
/** Göngin í frumuhimnunni raðast í gorm um ytri liðinn. */
const gong = (i: number) => { const u = (i + 0.5) / NG, a = i * 2.39996; return { x: Math.cos(a) * (R + 0.12), y: YB + 0.35 + (YT - YB - 0.7) * u, z: Math.sin(a) * (R + 0.12), a } }
/** Gildi á bilinu 0 til 1 segir hve stór hluti ganganna er opinn. */
const opin = () => mjuk(0.05, 0.95, S.cg)
function Frumubolur() {
  const E = useMemo(() => ({ himna: glerefni('#cfa8ff', 0.85), diskur: vefjaefni({ a: '#b478e0', b: '#7a3cb0', tid: 5, hryf: 0.01 }), kjarni: vefjaefni({ a: '#6a78d0', b: '#3c4490', tid: 3, hryf: 0.02 }), hvat: vefjaefni({ a: '#ff9a5a', b: '#c0502c', tid: 5, hryf: 0.03 }), lok: vefjaefni({ a: '#5ad0b8', b: '#2c8a7c', tid: 5, hryf: 0.02 }) }), [])
  const g = useMemo(() => { const p = [[0, YB - 0.1], [0.7, YB], [R + 0.1, YB + 0.35], [R + 0.12, YT - 0.25], [0.95, YT], [0.34, YT + 0.18], [0.32, YT + 0.42], [1.0, YT + 0.75], [1.16, YT + 1.5], [1.1, YT + 2.7], [0.5, YT + 3.15], [0.42, YT + 3.45], [1.05, YT + 3.95], [1.18, YT + 4.55], [0.98, YT + 5.2], [0.35, YT + 5.6], [0.24, YT + 6.1], [0.62, YT + 6.6], [0.95, YT + 7.0], [0.7, YT + 7.3], [0, YT + 7.35]].map(([x, y]) => new THREE.Vector2(x, y)); return new THREE.LatheGeometry(new THREE.SplineCurve(p).getPoints(150), 72) }, [])
  const d = useRef<THREE.InstancedMesh>(null), dg = useMemo(() => { const t = new THREE.CapsuleGeometry(0.5, 0.0, 6, 40); t.scale(1.8, 0.06, 1.8); return t }, []), o = useMemo(() => new THREE.Object3D(), []), hv = useMemo(() => new THREE.CapsuleGeometry(0.15, 0.6, 8, 16), []), c = useMemo(() => [new THREE.Color('#ffffff'), new THREE.Color('#ffd98a')], []), l = useMemo(() => new THREE.Color(), [])
  useFrame(() => { const m = d.current; if (!m) return; for (let i = 0; i < ND; i++) { o.position.set(0, YB + 0.3 + (YT - YB - 0.5) * (i / (ND - 1)), 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); l.copy(c[0]).lerp(c[1], S.virkt * (0.4 + 0.6 * slembi(i, 2))); m.setColorAt(i, l) } m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; E.diskur.emissive.set('#ffb040'); E.diskur.emissiveIntensity = 0.75 * S.virkt })
  return <group><instancedMesh ref={d} args={[dg, E.diskur, ND]} frustumCulled={false} raycast={() => null} /><mesh geometry={g} material={E.himna} renderOrder={6} />
    <mesh position={[0, YT + 4.55, 0]} material={E.kjarni}><sphereGeometry args={[0.72, 40, 28]} /></mesh>
    {Array.from({ length: 13 }, (_, i) => <mesh key={i} geometry={hv} material={E.hvat} position={[Math.cos(i * 2.4) * (0.32 + 0.4 * slembi(i, 1)), YT + 0.98 + 1.55 * (i / 13), Math.sin(i * 2.4) * (0.32 + 0.4 * slembi(i, 1))]} rotation={[(slembi(i, 2) - 0.5) * 0.5, 0, (slembi(i, 3) - 0.5) * 0.6]} />)}</group>
}
function Gongin() {
  const m = useRef<THREE.InstancedMesh>(null), t = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), g = useMemo(() => ({ h: new THREE.CapsuleGeometry(0.07, 0.17, 6, 12), t: new THREE.SphereGeometry(0.075, 14, 10) }), []), E = useMemo(() => [vefjaefni({ a: '#58c8f0', b: '#2c7cb0', tid: 7, hryf: 0.02 }), new THREE.MeshPhysicalMaterial({ color: '#ff5a5a', emissive: '#ff3a3a', emissiveIntensity: 0.4 })], [])
  useFrame(() => { const a = m.current, b = t.current; if (!a || !b) return; const op = opin(); for (let i = 0; i < NG; i++) { const q = gong(i), opid = slembi(i, 4) < op, e = opid ? 0.095 : 0.052; for (const s of [-1, 1]) { o.position.set(q.x - Math.sin(q.a) * e * s, q.y, q.z + Math.cos(q.a) * e * s); o.rotation.set(0, -q.a, Math.PI / 2); o.scale.setScalar(1); o.updateMatrix(); a.setMatrixAt(i * 2 + (s + 1) / 2, o.matrix) } o.position.set(q.x * 1.12, q.y, q.z * 1.12); o.scale.setScalar(opid ? 0 : 1); o.updateMatrix(); b.setMatrixAt(i, o.matrix) } a.instanceMatrix.needsUpdate = b.instanceMatrix.needsUpdate = true })
  return <><instancedMesh ref={m} args={[g.h, E[0], NG * 2]} frustumCulled={false} raycast={() => null} /><instancedMesh ref={t} args={[g.t, E[1], NG]} frustumCulled={false} raycast={() => null} /></>
}
/** Natríum rennur inn um opin göng, upp frumuna og er dælt út í innri liðnum. */
function Natrium() {
  const N = 240, u = useMemo(() => Float32Array.from({ length: N }, (_, i) => slembi(i, 1)), []), k = useMemo(() => Int16Array.from({ length: N }, (_, i) => Math.floor(slembi(i, 2) * NG)), [])
  return <Agnir n={N} litur="#ffe066" r={0.055} ljos={0.75} f={(i, t, o, dt) => {
    u[i] += dt * 0.2 * (0.8 + 0.5 * slembi(i, 5)); if (u[i] >= 1) { u[i] = 0; k[i] = Math.floor(slembi(i, t) * NG) }
    const q = gong(k[i]), v = u[i], opid = slembi(k[i], 4) < opin(), c = Math.cos(q.a), s = Math.sin(q.a)
    if (!opid && v < 0.24) { const r = R + 0.75 + 0.1 * Math.sin(t * 2 + i); o.position.set(c * r, q.y + 0.15 * Math.sin(t + i), s * r); return true }
    if (v < 0.24) { const r = R + 1.1 - (v / 0.24) * 1.35; o.position.set(c * r, q.y, s * r); return true }
    const yu = YT + 1.6 + slembi(i, 6) * 0.9
    if (v < 0.75) { const w = (v - 0.24) / 0.51, y = q.y + (yu - q.y) * w, r = (R - 0.24) * (1 - 0.72 * Math.exp(-(((y - YT - 0.25) / 0.3) ** 2))); o.position.set(c * r, y, s * r); return true }
    const w = (v - 0.75) / 0.25; o.position.set(c * (0.8 + w * 1.5), yu, s * (0.8 + w * 1.5)); o.scale.setScalar(1 - w * 0.7)
  }} />
}
const Cgmp = () => <Agnir n={130} litur="#7dff9a" r={0.06} ljos={0.8} f={(i, t, o) => { if (slembi(i, 3) > S.cg) return false; const a = slembi(i, 1) * 6.28 + t * 0.15 * (i % 2 ? 1 : -1), r = R - 0.03 - 0.09 * slembi(i, 4); o.position.set(Math.cos(a) * r, YB + 0.4 + (YT - YB - 0.7) * slembi(i, 2) + 0.08 * Math.sin(t * 1.4 + i), Math.sin(a) * r); o.rotation.set(t, i, 0) }}><octahedronGeometry args={[0.075]} /></Agnir>
/** Glútamat úr taugaendanum efst. Mest í myrkri. */
const Glutamat = () => <Agnir n={60} litur="#ff8ab0" r={0.055} ljos={0.6} f={(i, t, o) => { if (slembi(i, 3) > 0.12 + 0.88 * opin()) return false; const u = (slembi(i, 1) + t * 0.35) % 1, a = slembi(i, 2) * 6.28, r = 0.55 * Math.sqrt(slembi(i, 5)); o.position.set(Math.cos(a) * r * (1 + u * 0.7), YT + 7.25 + u * 0.9, Math.sin(a) * r * (1 + u * 0.7)); o.scale.setScalar(Math.min(1, (1 - u) * 4)) }} />
function Ljoseindir({ birta }: { birta: number }) { return <Agnir n={60} litur="#fff3b0" r={0.045} ljos={1.3} f={(i, t, o) => { const ein = i === 0 && t - S.sidast < 1.2 && S.sidast > 0, u = ein ? (t - S.sidast) / 0.5 : (slembi(i, 1) + t * 0.9) % 1; if (i === 0) S.t = t; if (!ein && (i === 0 || slembi(i, 2) > birta)) return false; if (u > 1) return false; const e = YB + 0.6 + 3 * slembi(i, 4); o.position.set((slembi(i, 3) - 0.5) * 1.3, 7.4 + (e - 7.4) * u, (slembi(i, 5) - 0.5) * 1.3); o.scale.set(0.7, 3, 0.7) }} /> }
function Hermir({ birta, onM }: { birta: number; onM: (m: { vm: number; cg: number }) => void }) {
  const s = useRef(0)
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05), a = Math.max(birta, S.skot); S.skot = Math.max(0, S.skot - dt * 0.45); S.virkt += (a - S.virkt) * Math.min(1, dt * 5); S.cg += (1 - S.virkt * 0.98 - S.cg) * Math.min(1, dt * 2.6); S.vm = -40 - 35 * (1 - opin()); s.current += dt; if (s.current > 0.12) { s.current = 0; onM({ vm: S.vm, cg: S.cg }) } })
  return null
}
/* ---------- Myrkrið ---------- */
/** Aukning næmis eftir mínútur í myrkri: 10-föld eftir 1, um 6000-föld eftir 20 og 25.000-föld eftir 40. */
const FERILL: [number, number][] = [[0, 0], [1, 1], [5, 1.9], [8, 2.15], [12, 2.9], [20, 3.78], [30, 4.2], [40, 4.4]]
const naemi = (m: number) => { for (let i = 1; i < FERILL.length; i++) if (m <= FERILL[i][0]) { const [a, x] = FERILL[i - 1], [b, y] = FERILL[i]; return x + ((y - x) * (m - a)) / (b - a) } return 4.4 }
/** Hvert atriði á sér ljósstyrk í lógaritma og sést þegar næmið er orðið nógu mikið. */
const sest = (min: number, tharf: number) => mjuk(tharf - 0.55, tharf + 0.35, naemi(min))
type P2 = [number, number]
const flotur = (p: P2[], z = 0) => { const s = new THREE.Shape(); p.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ShapeGeometry(s); g.translate(0, 0, z); return g }
/** Tindar með snjó efst. Snjólínan er tennt svo hún líkist giljum. */
function fjallgardur(tindar: P2[], z: number, snjor: number, k: number) {
  const y = (x: number) => Math.max(...tindar.map(([tx, ty]) => ty - Math.abs(x - tx) * (0.62 + 0.2 * Math.sin(tx * 3)))) + 0.2 * (slembi(Math.round(x * 5), k) - 0.5), xs = Array.from({ length: 171 }, (_, i) => -17 + i * 0.2)
  const fjall = flotur([[-17, -9], ...xs.map((x): P2 => [x, y(x)]), [17, -9]], z), hl = flotur([[-17, -9], ...xs.flatMap((x): P2[] => { const t = tindar.reduce((a, b) => (b[1] - Math.abs(x - b[0]) * 0.6 > a[1] - Math.abs(x - a[0]) * 0.6 ? b : a)); return [[x, x > t[0] ? y(x) : y(x) - 0.35 - 1.5 * Math.min(1, t[0] - x)]] }), [17, -9]], z + 0.05)
  const p: number[] = []; for (let i = 0; i < xs.length - 1; i++) { const a = xs[i], b = xs[i + 1], ya = y(a), yb = y(b), l = (x: number, yy: number, n: number) => Math.min(yy, snjor + 0.55 * (n % 2) + 0.35 * slembi(n, k + 3)); const la = l(a, ya, i), lb = l(b, yb, i + 1); if (ya > la || yb > lb) p.push(a, la, z + 0.1, b, lb, z + 0.1, b, yb, z + 0.1, a, la, z + 0.1, b, yb, z + 0.1, a, ya, z + 0.1) }
  return { fjall, hl, snjor: new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)) }
}
const HAED = (y: number, h: number, k: number, z: number) => flotur([[-17, -9], ...Array.from({ length: 86 }, (_, i): P2 => { const x = -17 + i * 0.4; return [x, y + h * (Math.sin(x * 0.45 + k) + 0.35 * Math.sin(x * 1.1 + k * 2))] }), [17, -9]], z)
/** Litur í dagsbirtu, litur í myrkri og hve mikið næmi þarf til að greina flötinn. */
const FLETIR = { himinn: ['#8cc4ee', '#10131a', 2.2], fjarlaeg: ['#8296b4', '#1c2027', 3.0], fjall: ['#5f6f92', '#262a32', 3.1], hlid: ['#4a5878', '#1f232a', 3.3], snjor: ['#f6faff', '#7c828c', 2.75], tun: ['#7cb85a', '#23272d', 3.5], nes: ['#5a9f48', '#1b1f24', 3.6], hus: ['#f6eee2', '#6a707a', 3.0], thak: ['#d8413a', '#33373e', 3.3], dyr: ['#7a3a2c', '#2c3036', 3.5], gluggi: ['#46586e', '#ffca6a', 0.4], ull: ['#fffaf0', '#8a909a', 3.3], dokkt: ['#3a2c2c', '#15181c', 3.8], blom: ['#f0304a', '#34383f', 3.7], sol: ['#fff2b0', '#000000', 9] } as const
type Flotur = keyof typeof FLETIR
function Nott({ min, bjart }: { min: number; bjart: boolean }) {
  const m = useMjukt(min, 6), b = useMjukt(bjart ? 1 : 0, 3)
  const E = useMemo(() => { const f = Object.fromEntries(Object.keys(FLETIR).map((k) => [k, new THREE.MeshBasicMaterial({ color: '#000', toneMapped: false, side: THREE.DoubleSide })])) as Record<Flotur, THREE.MeshBasicMaterial>, s = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 }, k: { value: 0 }, l: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float t,k,l;varying vec2 u;float h(float x){return fract(sin(x*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}float band(float x,float y,float c,float p){float m=c+.13*sin(x*7.+t*.13+p)+.05*sin(x*17.-t*.21+p);float d=y-m;float r=n(x*150.+t*.5+p*9.);return d<0.?exp(-d*d*2600.):exp(-d*(5.+4.*r))*(.6+.4*r)*(.45+.55*n(x*13.-t*.16+p));}void main(){float a=(band(u.x,u.y,.24,0.)+.55*band(u.x,u.y,.4,2.4))*smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x);vec3 g=mix(vec3(.62),mix(vec3(.25,1.,.55),vec3(.55,.35,.95),smoothstep(.25,.85,u.y)),l);gl_FragColor=vec4(g*a*k*1.2,a*k);}' }); return { f, stjarna: new THREE.PointsMaterial({ color: '#fff', size: 0.07, transparent: true, sizeAttenuation: true, depthWrite: false }), dauf: new THREE.PointsMaterial({ color: '#fff', size: 0.045, transparent: true, sizeAttenuation: true, depthWrite: false }), ljos: s } }, [])
  const g = useMemo(() => { const st = (n: number, k: number) => { const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([(slembi(i, k) - 0.5) * 30, 0.3 + slembi(i, k + 1) * 11, -7.9], i * 3); return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3)) }, tj = new THREE.CylinderGeometry(13, 13, 8, 90, 1, true, Math.PI - 0.72, 1.44); tj.translate(0, 4.6, 5.4)
    return { bjartar: st(46, 11), daufar: st(420, 21), fjar: fjallgardur([[-9, 0.7], [-5, 1.3], [-1.6, 0.9], [2.4, 1.5], [6, 1], [10, 1.4]], -7.4, 0.6, 5), naer: fjallgardur([[-7, 1.5], [-3.6, 0.5], [4.6, 2.3], [7.6, 1.2], [12, 1.8]], -7, 0.95, 9), tun: HAED(-1.35, 0.16, 2, -6), nes: HAED(-2.25, 0.16, 4.4, -4.6), tj, burst: flotur([[-0.78, 0], [0.78, 0], [0, 0.85]]), thak: flotur([[-0.98, -0.12], [-0.8, -0.24], [0, 0.72], [0, 0.98]]), thak2: flotur([[0.98, -0.12], [0.8, -0.24], [0, 0.72], [0, 0.98]]) } }, [])
  useFrame((_, dt) => { const q = m.current, d = b.current
    for (const k in FLETIR) { const [dag, nott, tharf] = FLETIR[k as Flotur]; E.f[k as Flotur].color.set(nott).multiplyScalar(sest(q, tharf) * (1 - d)).add(v_d.set(dag).multiplyScalar(d)) }
    E.stjarna.opacity = sest(q, 1.5) * (1 - d); E.dauf.opacity = sest(q, 3.9) * 0.8 * (1 - d); E.ljos.uniforms.t.value += dt; E.ljos.uniforms.k.value = sest(q, 2.0) * (1 - d); E.ljos.uniforms.l.value = 0.75 * mjuk(1.8, 2.6, naemi(q)) })
  const F = E.f, kind = (x: number, y: number, s: number, v: number, k: number) => <group key={k} position={[x, y, -4.2 + k * 0.02]} scale={[s * v, s, 1]}>{[-0.5, -0.28, 0.3, 0.52].map((f) => <mesh key={f} position={[f, -0.72, 0]} material={F.dokkt}><planeGeometry args={[0.11, 0.6]} /></mesh>)}{[[0, 0, 0.6], [-0.52, 0.05, 0.42], [0.5, 0.06, 0.42], [-0.26, 0.28, 0.42], [0.26, 0.28, 0.42], [-0.3, -0.24, 0.4], [0.3, -0.24, 0.4]].map(([a, c, r], i) => <mesh key={i} position={[a, c, 0.004]} material={F.ull}><circleGeometry args={[r, 24]} /></mesh>)}<mesh position={[1, 0.28, 0.008]} rotation={[0, 0, -0.5]} scale={[0.34, 0.21, 1]} material={F.dokkt}><circleGeometry args={[1, 24]} /></mesh><mesh position={[0.78, 0.5, 0.008]} rotation={[0, 0, 0.6]} scale={[0.2, 0.08, 1]} material={F.dokkt}><circleGeometry args={[1, 16]} /></mesh><mesh position={[0.76, 0.42, 0.01]} material={F.ull}><circleGeometry args={[0.17, 20]} /></mesh></group>
  return <group position={[MJO ? 0 : 1.2, 0, 0]}><mesh position={[0, 3, -8.2]} material={F.himinn}><planeGeometry args={[44, 26]} /></mesh>{bjart && <mesh position={[MJO ? 1.6 : 5.6, 4, -7.8]} material={F.sol}><circleGeometry args={[0.6, 40]} /></mesh>}<points geometry={g.bjartar} material={E.stjarna} /><points geometry={g.daufar} material={E.dauf} /><mesh geometry={g.tj} material={E.ljos} renderOrder={3} />
    <mesh geometry={g.fjar.fjall} material={F.fjarlaeg} /><mesh geometry={g.fjar.snjor} material={F.snjor} /><mesh geometry={g.naer.fjall} material={F.fjall} /><mesh geometry={g.naer.hl} material={F.hlid} /><mesh geometry={g.naer.snjor} material={F.snjor} /><mesh geometry={g.tun} material={F.tun} /><mesh geometry={g.nes} material={F.nes} />
    <group position={[MJO ? 0 : -1.2, -1.75, -4.4]}><mesh position={[0, 0, 0]} material={F.hus}><planeGeometry args={[1.56, 1]} /></mesh><mesh geometry={g.burst} position={[0, 0.5, 0]} material={F.hus} /><mesh position={[0.42, 1.12, -0.02]} material={F.hus}><planeGeometry args={[0.2, 0.56]} /></mesh><mesh geometry={g.thak} position={[0, 0.5, 0.02]} material={F.thak} /><mesh geometry={g.thak2} position={[0, 0.5, 0.02]} material={F.thak} /><mesh position={[-0.36, -0.18, 0.02]} material={F.dyr}><planeGeometry args={[0.32, 0.64]} /></mesh><mesh position={[0.32, -0.02, 0.02]} material={F.gluggi}><planeGeometry args={[0.4, 0.38]} /></mesh><mesh position={[0.32, -0.02, 0.03]} material={F.hus}><planeGeometry args={[0.03, 0.38]} /></mesh><mesh position={[0.32, 0.03, 0.03]} material={F.hus}><planeGeometry args={[0.4, 0.03]} /></mesh></group>
    {(MJO ? [[-1.35, -2.25, 0.24, 1], [1.45, -2.3, 0.26, -1], [1.0, -2.75, 0.3, 1]] : [[1.5, -2.35, 0.3, 1], [2.7, -2.62, 0.36, -1], [3.9, -2.25, 0.27, -1], [-3.2, -2.6, 0.36, 1]]).map(([x, y, s, v], i) => kind(x, y, s, v, i))}
    {Array.from({ length: 34 }, (_, i) => { const x = (slembi(i, 31) - 0.5) * (MJO ? 4.6 : 11), y = -2.95 - slembi(i, 32) * 1.1, s = 0.6 + 0.5 * slembi(i, 33); return <group key={i} position={[x, y, -3.9]} scale={s}>{[0, 1, 2, 3, 4].map((f) => <mesh key={f} material={F.blom} position={[Math.cos(f * 1.2566) * 0.08, Math.sin(f * 1.2566) * 0.08, 0]}><circleGeometry args={[0.065, 12]} /></mesh>)}<mesh material={F.sol} position={[0, 0, 0.01]}><circleGeometry args={[0.045, 12]} /></mesh></group> })}</group>
}
const v_d = new THREE.Color()
function Ferill({ min }: { min: number }) {
  const X = (m: number) => 26 + (m / 40) * 220, Y = (n: number) => 88 - (n / 4.4) * 74, d = (f: (m: number) => number, a: number, b: number) => Array.from({ length: 41 }, (_, i) => { const m = a + ((b - a) * i) / 40; return `${i ? 'L' : 'M'}${X(m).toFixed(1)} ${Y(f(m)).toFixed(1)}` }).join('')
  return <svg className="ferill" viewBox="0 0 256 108" role="img" aria-label={`Eftir ${Math.round(min)} mínútur er næmið ${Math.round(10 ** naemi(min))} sinnum meira`}><path d={`M26 88H248M26 88V10`} stroke="#6a5a60" fill="none" /><path d={d(naemi, 0, 8)} stroke="#ffb45a" strokeWidth="2.5" fill="none" /><path d={d(naemi, 8, 40)} stroke="#c89af0" strokeWidth="2.5" fill="none" /><path d={d(() => 2.15, 8, 40)} stroke="#ffb45a" strokeWidth="1.5" strokeDasharray="3 4" fill="none" /><circle cx={X(min)} cy={Y(naemi(min))} r="5" fill="#fff" /><text x="246" y={Y(2.15) + 13} textAnchor="end" style={{ fill: '#ffb45a' }}>keilur</text><text x="200" y="38" style={{ fill: '#c89af0' }}>stafir</text><text x="26" y="103" style={{ fill: '#cdb4ae' }}>0</text><text x="136" y="103" textAnchor="middle" style={{ fill: '#cdb4ae' }}>20 mín.</text><text x="246" y="103" textAnchor="end" style={{ fill: '#cdb4ae' }}>40</text></svg>
}
const HORN: Record<Syn, Horn> = { ljos: { fra: MJO ? [0, 1, 31] : [7, 2.8, 24.5], a: MJO ? [0, -4, 0] : [0, -0.5, 0] }, myrkur: { fra: [0, 0.4, MJO ? 12.5 : 11], a: [0, MJO ? -1.7 : 0.6, 0] } }
export default function Stafurinn({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['ljos', 'myrkur'] as const, 'ljos')), [birta, setBirta] = useState(0), [m, setM] = useState({ vm: -40, cg: 1 }), [min, setMin] = useState(0), [bjart, setBjart] = useState(true)
  const x = 10 ** naemi(min), stig = m.vm > -44 ? 0 : m.vm > -62 ? 1 : 2
  const blad = <><Takkar merki="Sýn" kostir={[['ljos', 'Ljós verður að boði'], ['myrkur', 'Myrkrið']]} gildi={syn} velja={setSyn} />
    {syn === 'ljos' ? <><h2>{['Stafurinn vinnur mest í myrkri', 'Göngin lokast eitt af öðru', 'Ljósið slekkur á stafnum'][stig]}</h2>
      {stig === 0 && <Mal className="smatt">Heilinn skilur ekki ljós, aðeins taugaboð. Stafurinn breytir einu í annað. Kveiktu ljósið og fylgstu með spennunni. <H b="Gu 609, 612" /></Mal>}
      <div className="lifrarmaelar"><div><span>Spenna <b>{Math.round(m.vm)} mV</b></span><i><u style={{ left: `calc(${((-m.vm - 35) / 45) * 100}% - 5px)`, background: '#c89af0' }} /></i></div><div><span>cGMP <b>{Math.round(m.cg * 100)}%</b></span><i><u style={{ left: `calc(${m.cg * 100}% - 5px)`, background: '#7dff9a' }} /></i></div></div>
      <Mal>{['Í myrkri heldur cGMP natríumgöngunum opnum. Natríum streymir inn og spennan er um −40 mV. Losunin úr taugaendanum er þá mest.', 'Ródópsínið í diskunum gleypir ljósið og ræsir G-próteinið transdúsín. Það vekur ensím sem brýtur niður cGMP.', 'Án cGMP lokast göngin en dælan heldur áfram að moka natríum út. Spennan fellur niður undir −70 til −80 mV. Flestir aðrir skynnemar gera öfugt.'][stig]} <H b={['Gu 613', 'Gu 613', 'Gu 612, 613'][stig]} /></Mal>
      <Sledi n="Birta" v={birta} set={setBirta} gildi={birta < 0.03 ? 'myrkur' : birta > 0.8 ? 'dagsbirta' : 'rökkur'} />
      <div className="takkar"><button type="button" className="adal" onClick={() => { setBirta(0); S.skot = Math.min(0.62, S.skot + 0.42); S.sidast = S.t }}>Senda eina ljóseind</button></div>
      {stig > 0 && <Mal className="smatt">Ein ljóseind getur breytt spennunni um 1 mV, því keðjan magnar boðið um milljónfalt. Áhrifin eru ýkt hér svo þau sjáist. <H b="Gu 613" /></Mal>}
      <ul className="lykill i-rod"><li><i style={{ background: '#ffe066' }} />Natríum</li><li><i style={{ background: '#7dff9a' }} />cGMP</li><li><i style={{ background: '#ff8ab0' }} />Glútamat</li></ul></>
      : <><h2>{bjart ? 'Slökktu ljósið' : min < 1 ? 'Kolsvart' : `${Math.round(min)} ${Math.round(min) === 1 ? 'mínúta' : 'mínútur'} í myrkri`}</h2>
        <Mal>{bjart ? 'Í birtu eru keilurnar við stjórn. Ródópsínið í stöfunum er að mestu uppurið og þeir gera lítið gagn.' : min < 8 ? 'Sjáaldrið víkkar strax. Keilurnar aðlagast fyrst en komast ekki langt og hætta eftir nokkrar mínútur.' : min < 25 ? 'Stafirnir taka við. Þeir mynda ródópsín aftur úr A-vítamíni og opsíni, en það gengur hægt.' : 'Nú sérðu fjöll og kindur, en rauðu blómin eru grá. Stafirnir greina ljós en ekki liti.'} <H b={bjart ? 'Gu 614' : min < 8 ? 'Gu 614, 615' : min < 25 ? 'Gu 612, 614' : 'Gu 609, 614'} /></Mal>
        {bjart ? <div className="takkar"><button type="button" className="adal" onClick={() => { setBjart(false); setMin(0) }}>Slökkva</button></div> : <><Sledi n="Tími í myrkri" min={0} max={40} step={0.25} v={min} set={setMin} gildi={`${tala(min, min < 5 ? 1 : 0)} mín.`} /><Ferill min={min} /><Mal className="smatt">Næmið er {x < 1.05 ? 'óbreytt' : `um ${Math.round(x < 100 ? x : Math.round(x / 100) * 100).toString().replace(/\B(?=(\d{3})+$)/g, '.')} sinnum meira en í byrjun`}. <H b="Gu 614" /></Mal><div className="takkar"><button type="button" onClick={() => { setBjart(true); setMin(0) }}>Kveikja aftur</button></div></>}
        <Mal className="smatt">Langvarandi skortur á A-vítamíni veldur náttblindu. Lifrin geymir svo mikið af því að það tekur mánuði að koma fram. <H b="Gu 612" /></Mal></>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${stig}${bjart}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.13} min={4} max={50} ljomi={syn === 'myrkur' ? 0.2 : 0.25} lysing={syn === 'ljos' ? 'Stafur í sjónhimnunni' : 'Landslag að nóttu'}>
      {syn === 'ljos' ? <><Hermir birta={birta} onM={setM} /><group rotation={[0, 0, MJO ? -Math.PI / 2 : 0]}><Frumubolur /><Gongin /><Natrium /><Cgmp /><Glutamat /><Ljoseindir birta={birta} />{([['Diskar með ródópsíni', -3.4], ['Hvatberar og dælur', 0.4], ['Kjarni', 3.2], ['Taugaendi', 5.6]] as [string, number][]).map(([n, y], i) => MJO ? <Merki key={n} position={[i % 2 ? 3.3 : 2.2, y, 0]} texti={n} flokkur="daufur" /> : <Merki key={n} position={[i > 1 ? 0.8 : 1.1, y, 0]} hlid={i > 1 ? 70 : 60} texti={n} flokkur="lina" />)}</group></> : <Nott min={min} bjart={bjart} />}
    </Strigi>
  </Leiksvid>
}

/* Senurnar eru líka notaðar í símaútgáfunni, src/simi. */
/** Ein ljóseind fer í diskana. */
const sendaLjoseind = () => { S.skot = Math.min(0.62, S.skot + 0.42); S.sidast = S.t }
export { Cgmp, Ferill, Frumubolur, Glutamat, Gongin, Hermir, HORN as STAFHORN, Ljoseindir, naemi, Natrium, Nott, sendaLjoseind }
