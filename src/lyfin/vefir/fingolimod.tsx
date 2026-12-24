import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, lerp } from './sameiginlegt/grunnur'

const TB = '#6fc4f0', VIDT = '#7dffb0'
/** Kringlótt fruma með ögn óreglulegu yfirborði. */
const kornotta = (r: number) => { const g = new THREE.SphereGeometry(r, 40, 28), a = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.035 * Math.sin((v.x / r) * 4) * Math.sin((v.y / r) * 5) * Math.sin((v.z / r) * 4 + 1); a.setXYZ(i, v.x * k, v.y * k, v.z * k) } g.computeVertexNormals(); return g }

/* ---------- Eitill í skurði: eitilfrumur á leið út ---------- */
/** Útlína eitilsins, nýrnalaga með útgang hægra megin. */
const nyra = (k: number) => { const s = new THREE.Shape(), n = 90; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, d = 1 - 0.3 * Math.exp(-((Math.atan2(Math.sin(a), Math.cos(a)) / 0.5) ** 2)), x = Math.cos(a) * 3.3 * d * k, y = Math.sin(a) * 2.55 * k; if (i) s.lineTo(x, y); else s.moveTo(x, y) } return s }
const NF = 64, UTG: P3[] = [[1.6, 0, 0.2], [2.5, 0, 0.2], [3.6, -0.1, 0.1], [4.6, -0.55, 0.05], [5.7, -0.9, 0], [7, -1, 0]]
/** Frumur sem raðast þétt í eitilinn. */
const SAETI = (() => { const u: [number, number, number][] = []; for (let i = 0; u.length < NF && i < 6000; i++) { const x = (slembi(i, 610) - 0.5) * 6, y = (slembi(i, 611) - 0.5) * 4.6; if ((x / 2.75) ** 2 + (y / 2.05) ** 2 > 1 || (x > 1.5 && Math.abs(y) < 0.7)) continue; if (u.every((q) => Math.hypot(q[0] - x, q[1] - y) > 0.42)) u.push([x, y, 0.1 + slembi(i, 612) * 0.3]) } return u })()
export function Eitill({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.5), ut = useMemo(() => new THREE.CatmullRomCurve3(UTG.map((p) => new THREE.Vector3(...p))), []), fr = useMemo(() => kornotta(0.21), []), hjalp = useMemo(() => new THREE.Object3D(), []), q = useMemo(() => new THREE.Vector3(), [])
  const vefur = useVef({ a: '#7a4a6a', b: '#3a1f38', tid: 1.6, hryf: 0.03, gljai: 0.2 }), hylki = useVef({ a: '#eab6c4', b: '#a86a82', tid: 3, hryf: 0.015, gljai: 0.5 }), gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e8d8a0', transparent: true, opacity: 0.25, roughness: 0.15, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), [])
  const g = useMemo(() => { const b = new THREE.ExtrudeGeometry(nyra(1), { depth: 0.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, curveSegments: 60 }), s = nyra(1.05); s.holes.push(nyra(0.97)); return { b, r: new THREE.ExtrudeGeometry(s, { depth: 1.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 4 }), ut: new THREE.TubeGeometry(ut, 90, 0.5, 32), inn: [2.3, 0.4, -1.5].map((y, i) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(([[-6.6, y * 1.5 + 0.2 * i, 0], [-4.8, y * 1.25, 0], [-3.2 + 0.25 * Math.abs(y), y * 0.75, 0.1]] as P3[]).map((p) => new THREE.Vector3(...p))), 50, 0.27, 24)) } }, [ut])
  /** Staða frumu. Án lyfs fer hver fruma í röð út um útganginn og ný kemur í hennar stað. */
  const stada = (i: number, t: number, o: THREE.Object3D): boolean => {
    const s = SAETI[i]; if (!s) return false; const u = (slembi(i, 613) + t * 0.045) % 1, fast = L.current > slembi(i, 614) * 0.8 + 0.1, idar = 0.05
    o.position.set(s[0] + idar * Math.sin(t * 0.9 + i), s[1] + idar * Math.cos(t * 0.8 + i * 2), s[2]); o.rotation.set(i + t * 0.1, i * 2, 0)
    if (fast) return true
    if (i % 4 === 3) return false
    if (u < 0.1) o.scale.setScalar(mjuk(0, 0.1, u)); if (u > 0.55) { const k = (u - 0.55) / 0.45; if (k < 0.3) { ut.getPoint(0, q); const w = mjuk(0, 0.3, k); o.position.lerp(q, w) } else { ut.getPoint((k - 0.3) / 0.7, o.position); o.position.y += (slembi(i, 615) - 0.5) * 0.35 } if (k > 0.94) o.scale.setScalar((1 - k) / 0.06) }
    return true
  }
  return <group position={sima ? [-0.1, 1.02, 0] : [0.45, 0.1, 0]} scale={sima ? 0.56 : 0.95}>
    <mesh geometry={g.b} material={vefur} position={[0, 0, -0.75]} raycast={() => null} /><mesh geometry={g.r} material={hylki} position={[0, 0, -0.8]} raycast={() => null} />
    <mesh geometry={g.ut} material={gler} raycast={() => null} renderOrder={4} />{g.inn.map((x, i) => <mesh key={i} geometry={x} material={gler} raycast={() => null} renderOrder={4} />)}
    <Agnir n={NF} litur={TB} ljos={0.1} f={stada}><primitive object={fr} attach="geometry" /></Agnir>
    {/* Viðtakar á yfirborðinu. Með lyfinu hverfa þeir inn. */}
    <Agnir n={NF * 7} litur={VIDT} ljos={0.6} r={0.042} f={(i, t, o) => { const j = Math.floor(i / 7), a = (i % 7) * 0.9 + j, k = L.current; hjalp.scale.setScalar(1); if (!stada(j, t, hjalp)) return false; const inn = mjuk(0.1, 0.7, k - slembi(j, 616) * 0.25), r = lerp(0.23, 0.05, inn); o.position.set(hjalp.position.x + Math.cos(a) * r, hjalp.position.y + Math.sin(a) * r, hjalp.position.z + 0.1); o.scale.setScalar(hjalp.scale.x * (1 - inn)) }} />
    {lyf && <Agnir n={60} litur="#ffa05a" ljos={0.6} f={(i, t, o) => { const u = (slembi(i, 617) + t * 0.07) % 1, a = slembi(i, 618) * 6.283, r = Math.sqrt(slembi(i, 619)); o.position.set(lerp(-3, Math.cos(a) * r * 2.6, mjuk(0, 0.4, u)), Math.sin(a) * r * 1.9, 0.6); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7) * L.current) }}><octahedronGeometry args={[0.075, 0]} /></Agnir>}
    <Merki position={[-1.1, 2.95, 0.2]} texti="Eitill" flokkur="daufur" />
    <Merki position={[4.0, 0.62, 0.3]} texti={lyf ? 'Fáar eitilfrumur í blóðið' : 'Út í vessa og blóð'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[-0.3, -2.95, 0.4]} texti={lyf ? 'Frumurnar bíða í eitlinum' : 'Frumurnar elta S1P út'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Taugasími með mýli ---------- */
const NM = 5, MB = 1.95, MX = (i: number) => (i - 2) * 2.15, SKEMMD = 2
export function Myli({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.45), simi = useVef({ a: '#d9a6d8', b: '#7a4c86', tid: 2, hryf: 0.02, gljai: 0.4 }), my = useVef({ a: '#b8903f', b: '#6e4a18', tid: 2.4, hryf: 0.015, gljai: 0.35 }), fr = useMemo(() => kornotta(0.34), [])
  const aed = useVef({ a: '#9a3a44', b: '#4e141e', tid: 2, hryf: 0.03, gljai: 0.4, tvihlida: true }), sk = useRef<THREE.Mesh>(null), heil = useRef<THREE.Mesh>(null)
  /** Slíður með vafningum. rof skilur eftir göt þar sem mýlið er horfið. */
  const g = useMemo(() => { const slidur = (rof: boolean) => { const p: THREE.Vector2[] = [], n = 60; for (let i = 0; i <= n; i++) { const u = i / n, e = Math.min(1, Math.sin(Math.PI * u) * 4), r = 0.3 + 0.42 * Math.sqrt(e); p.push(new THREE.Vector2(r, (u - 0.5) * MB)) } const q = new THREE.LatheGeometry(p, 60).rotateZ(Math.PI / 2); if (rof) { const a = q.attributes.position, ix = Array.from(q.index!.array), ut: number[] = []; for (let i = 0; i < ix.length; i += 3) { const x = a.getX(ix[i]), y = a.getY(ix[i]), z = a.getZ(ix[i]), h = Math.atan2(z, y); if (Math.sin(x * 5.2 + 1.2) + Math.sin(h * 3 + x * 2) + 0.6 * Math.sin(h * 7 - x * 9) > 0.15 || Math.abs(x) > 0.8) ut.push(ix[i], ix[i + 1], ix[i + 2]) } q.setIndex(ut) } return q }; return { heilt: slidur(false), rof: slidur(true) } }, [])
  useFrame(() => { const k = L.current; if (heil.current) { heil.current.visible = k > 0.5 } if (sk.current) sk.current.visible = k <= 0.5 })
  // Boðið stekkur milli hnúta þar sem mýlið er heilt en silast þar sem það vantar.
  const LEN = 11.6, X0 = -5.8, bod = (t: number) => { const T = 3.4, u = (t % T) / T, sein = 1 - L.current; const a = (MX(SKEMMD) - MB / 2 - X0) / LEN, x1 = u * (2.1 + 0) ; if (x1 < a) return { x: x1, k: 1 }; const v = (x1 - a) * lerp(1, 0.3, sein); return { x: a + v, k: 1 - sein * mjuk(0.02, 0.2, v) } }
  return <group position={sima ? [0.2, 1.4, 0] : [0.85, 0.35, 0]} scale={sima ? 0.5 : 0.86}>
    <mesh rotation={[0, 0, Math.PI / 2]} material={simi} raycast={() => null}><cylinderGeometry args={[0.27, 0.27, 13.5, 40]} /></mesh>
    {Array.from({ length: NM }, (_, i) => i === SKEMMD ? <group key={i} position={[MX(i), 0, 0]}><mesh ref={heil} geometry={g.heilt} material={my} raycast={() => null} /><mesh ref={sk} geometry={g.rof} material={my} raycast={() => null} /></group> : <mesh key={i} geometry={g.heilt} material={my} position={[MX(i), 0, 0]} raycast={() => null} />)}
    {/* Taugaboðið */}
    <Agnir n={36} litur="#ffe27a" ljos={1.2} r={0.06} f={(i, t, o) => { const b = bod(t + 0.02), a = (i / 12) * Math.PI * 2, r = Math.floor(i / 12), x = X0 + b.x * LEN - r * 0.13; if (b.x > 1.02 || b.k < 0.05) return false; const j = Math.round((x - MX(0)) / 2.15), inni = Math.abs(x - MX(Math.min(4, Math.max(0, j)))) < MB / 2 - 0.05, ra = inni && !(j === SKEMMD && L.current < 0.5) ? 0.82 : 0.36; o.position.set(x, Math.cos(a) * ra, Math.sin(a) * ra); o.scale.setScalar(b.k * (1 - r * 0.25)) }} />
    {/* Æð þaðan sem frumurnar koma */}
    <group position={[0, -2.75, -0.5]}><mesh rotation={[0, 0, Math.PI / 2]} material={aed} raycast={() => null}><cylinderGeometry args={[0.72, 0.72, 13.5, 48, 1, true, Math.PI / 2, Math.PI]} /></mesh>
      <Agnir n={24} litur="#c8262c" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 620) + t * 0.05) % 1; o.position.set(lerp(-6.4, 6.4, u), (slembi(i, 621) - 0.5) * 0.9, 0.1); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }}><torusGeometry args={[0.14, 0.085, 12, 24]} /></Agnir></group>
    {/* Eitilfrumur úr blóðinu að mýlinu */}
    <Agnir n={13} litur={TB} ljos={0.1} f={(i, t, o) => { const hv = i === 0 ? 1 : 1 - mjuk(0.1 + 0.06 * i, 0.3 + 0.05 * i, L.current); if (hv < 0.03) return false; if (i < 5 && i > 0) { const a = 0.5 + i * 0.95, w = 0.06 * Math.sin(t * 2.4 + i * 2); o.position.set(MX(SKEMMD) + (i - 2.5) * 0.52, Math.sin(a * 2.2) > 0 ? 0.92 + w : -0.92 - w, 0.45); o.rotation.set(i, t * 0.3, 0); o.scale.setScalar(hv); return }
      if (i >= 9 || i === 0) { const u = (i / 5 + t * 0.045) % 1; o.position.set(lerp(-6, 6, u), -2.75 + 0.15 * Math.sin(t + i), 0.15); o.scale.setScalar(hv * 0.85 * Math.min(1, u * 10, (1 - u) * 10)); return }
      const u = (slembi(i, 622) + t * 0.09) % 1, x = MX(SKEMMD) + (slembi(i, 623) - 0.5) * 1.6; o.position.set(x + (1 - u) * (slembi(i, 624) - 0.5) * 3, lerp(-2.5, -0.95, mjuk(0, 0.9, u)), 0.4); o.rotation.set(t * 0.4, i, 0); o.scale.setScalar(hv * Math.min(1, u * 8, (1 - u) * 8)) }}><primitive object={fr} attach="geometry" /></Agnir>
    {/* Mýlisbrot */}
    <Agnir n={26} litur="#f2cf80" ljos={0.15} f={(i, t, o) => { if (L.current > 0.45) return false; const u = (slembi(i, 625) + t * 0.08) % 1, a = slembi(i, 626) * 6.283; o.position.set(MX(SKEMMD) + (slembi(i, 627) - 0.5) * 1.7, Math.cos(a) * (0.75 + u * 1.3), Math.sin(a) * (0.75 + u * 0.8) + 0.2); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><tetrahedronGeometry args={[0.11, 1]} /></Agnir>
    <Merki position={[MX(1), 1.05, 0.3]} texti="Mýli" flokkur="daufur" />
    <Merki position={[MX(SKEMMD) + 0.2, 1.75, 0.3]} texti={lyf ? 'Mýlið helst oftar heilt' : 'Ónæmisfrumur skemma mýlið'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[MX(4) - 0.3, 1.1, 0.3]} texti={lyf ? 'Boðið kemst alla leið' : 'Boðið dofnar'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[-3.4, -3.75, 0.3]} texti="Æð" flokkur="daufur" />
  </group>
}
