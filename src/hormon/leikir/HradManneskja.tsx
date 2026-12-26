import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { vefjaefni, type Vefjagerd } from '../../svid/vefur'
import { beygja, ekki, hlaup, HITI, klemma, lerp, lidamot, mattur, slaki, SV, useNet } from './hrad-form'

type P3 = [number, number, number]
const HUD = '#d98b68', AXL: P3 = [0.6, 2.68, 0], MJ: P3 = [0.27, 1.36, 0], AR = 0.62, FRA = 0.6, LA = 0.62, LE = 0.6
/** Gólfhlutir sem manneskjan notar. */
export const SKAL: P3 = [-1.34, 1.5, 0.42]
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
/** Hringferli hálfur sem þenst út og dregst saman, fyrir hjarta. */
const slag = (u: number) => { const p = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2)); return p(u, 0.14, 0.06) + 0.45 * p(u, 0.36, 0.07) }

/** Frumur í hlaupinu. Hlutfallið sem lýsir er verkunin, og daufar grænar bíða með hormón sem er ekki farið að virka. */
const ljos = { kalt: new THREE.Color('#3a4668'), bid: new THREE.Color('#a9d43a'), heitt: new THREE.Color('#ff7a1c'), glod: new THREE.Color('#ffb648') }
function Frumur({ n, stadur, fra }: { n: number; fra: number; stadur: (i: number, o: THREE.Vector3) => void }) {
  const r = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => new THREE.Color(), []), k = useMemo(() => new Float32Array(n), [n]), b = useMemo(() => new Float32Array(n), [n])
  useFrame((_, dt) => {
    const m = r.current; if (!m) return
    for (let i = 0; i < n; i++) {
      const thr = slembi(i, fra) * 1.9, a = klemma((SV.X - thr) * 7 + 0.5), w = klemma((SV.X + SV.bid * 0.75 - thr) * 7 + 0.5)
      k[i] += (a - k[i]) * slaki(4, dt); b[i] += (w - b[i]) * slaki(4, dt)
      stadur(i, o.position); const pu = 0.5 + 0.5 * Math.sin(SV.T * 7 + i * 1.7); o.scale.setScalar(0.8 + 0.45 * k[i] + 0.16 * k[i] * pu); o.updateMatrix(); m.setMatrixAt(i, o.matrix)
      c.copy(ljos.kalt).lerp(ljos.bid, b[i] * (0.45 + 0.25 * Math.sin(SV.W * 3 + i)) * (1 - k[i])).lerp(ljos.heitt, k[i]).lerp(ljos.glod, k[i] * pu * 0.5); c.multiplyScalar(0.55 + k[i] * 0.5); m.setColorAt(i, c)
    }
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
  })
  return <instancedMesh ref={r} args={[undefined, undefined, n]} frustumCulled={false} raycast={ekki}><sphereGeometry args={[0.028, 12, 9]} /><meshBasicMaterial toneMapped={false} /></instancedMesh>
}
/** Frumur á víð og dreif í útlim sem beygist. */
const iUtlim = (l: number, r: number, y0: number, h: { value: number }, k: number) => (i: number, o: THREE.Vector3) => { const y = -0.12 - slembi(i, k) * l, a = slembi(i, k + 1) * 6.28, R = r * (0.35 + 0.4 * slembi(i, k + 2)); o.set(Math.cos(a) * R, y, Math.sin(a) * R); beygja(o, y0, h.value) }

const IDUR: Record<string, Vefjagerd> = {
  hjarta: { a: '#e0424a', b: '#7c1a22', tid: 7, hryf: 0.02 }, magi: { a: '#c9584e', b: '#7c2a2e', tid: 6, hryf: 0.02 }, smatharmar: { a: '#d97a66', b: '#93382f', tid: 8, hryf: 0.018 }, ristill: { a: '#a85a44', b: '#7c3a2c', tid: 7, hryf: 0.018 }, lunga: { a: '#c9707a', b: '#8a4450', tid: 6, hryf: 0.012 },
}
/** Líffæri sem iðar: bylgja gengur eftir yfirborðinu. */
function idandi(g: Vefjagerd, st: number, u: { value: number }) {
  const m = vefjaefni({ ...g, gljai: 0.6 }), f = m.onBeforeCompile
  m.emissiveIntensity = 0.1; m.customProgramCacheKey = () => `idandi${st}`
  m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.uniforms.uId = u; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uId;').replace('vO=position;', `vO=position;{float w=sin(position.y*5.+position.x*3.2+position.z*2.-uId);transformed+=normal*w*${st.toFixed(3)};}`) }
  return m
}
/** Leið matarins, í hnitum manneskjunnar. */
const LEID = new THREE.CatmullRomCurve3([[0, 3.36, 0.5], [0, 3.22, 0.2], [0, 2.95, 0.02], [0.02, 2.6, 0], [0.12, 2.4, 0.1], [0.22, 2.28, 0.18], [0.05, 2.18, 0.22], [-0.12, 2.12, 0.2], [0.2, 2.0, 0.26], [-0.16, 1.92, 0.28], [0.2, 1.83, 0.3], [-0.16, 1.75, 0.28], [0.12, 1.66, 0.26], [-0.32, 1.66, 0.2], [-0.36, 1.95, 0.2], [-0.2, 2.12, 0.26], [0.2, 2.14, 0.24], [0.36, 1.98, 0.18], [0.35, 1.7, 0.12], [0.08, 1.56, 0.0]].map((p) => V(...(p as P3))), false, 'centripetal')
const LEIDP = LEID.getSpacedPoints(240)
function Matur() {
  const r = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), n = 15, c = useMemo(() => new THREE.Color(), []), li = useMemo(() => ['#ffe2a0', '#ffb84a', '#a8642e'].map((x) => new THREE.Color(x)), [])
  useFrame(() => {
    const m = r.current; if (!m) return
    for (let i = 0; i < n; i++) {
      const u = (SV.T / 24 + i / n) % 1, k = u * 239, a = Math.floor(k); o.position.copy(LEIDP[a]).lerp(LEIDP[a + 1], k - a); o.scale.setScalar(klemma(Math.min((u - 0.075) * 40, (1 - u) * 14)) * lerp(1, 0.75, u)); o.updateMatrix(); m.setMatrixAt(i, o.matrix)
      c.copy(li[0]).lerp(li[1], klemma(u * 3)).lerp(li[2], klemma(u * 2 - 0.9)); m.setColorAt(i, c)
    }
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
  })
  return <instancedMesh ref={r} args={[undefined, undefined, n]} frustumCulled={false} raycast={ekki} renderOrder={3}><sphereGeometry args={[0.055, 16, 12]} /><meshBasicMaterial depthTest={false} transparent opacity={0.9} /></instancedMesh>
}
function Idur() {
  const l = useNet('liffaeri'), b = useNet('likami'), on = useNet('ondun'), u = useMemo(() => ({ value: 0 }), []), hj = useRef<THREE.Mesh>(null), lu = useRef<THREE.Group>(null), hf = useRef(0)
  const e = useMemo(() => ({ hjarta: idandi(IDUR.hjarta, 0, u), magi: idandi(IDUR.magi, 0.05, u), smatharmar: idandi(IDUR.smatharmar, 0.045, u), ristill: idandi(IDUR.ristill, 0.05, u), lunga: idandi(IDUR.lunga, 0, u) }), [u])
  const lunga = useMemo(() => ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'].map((n) => on[n]).filter(Boolean), [on])
  useFrame((_, dt) => {
    u.value = SV.T * 2.6; hf.current = (hf.current + dt * SV.r * 1.15) % 1; const h = slag(hf.current)
    hj.current?.scale.setScalar(1.35 * (1 - 0.13 * h)); e.hjarta.emissiveIntensity = 0.12 + 0.75 * h
    const a = Math.sin(SV.T * 1.75); lu.current?.scale.set(1 + 0.055 * a, 1 + 0.035 * a, 1 + 0.07 * a)
  })
  const mid: P3 = [0.17, 3.72, 0.42]
  return <group position={[0, 1.655, 0.02]} scale={[0.36, 0.255, 0.36]}>
    <group position={[0, 4, -0.15]}><group ref={lu}><group position={[0, -4, 0]}>{lunga.map((g, i) => <mesh key={i} geometry={g} material={e.lunga} raycast={ekki} />)}</group></group></group>
    <mesh ref={hj} position={mid} material={e.hjarta} raycast={ekki} geometry={useMemo(() => l.hjarta.clone().translate(-0.215, -3.765, -0.335), [l])} />
    <mesh geometry={b.magi} material={e.magi} raycast={ekki} /><mesh geometry={l.smatharmar} material={e.smatharmar} raycast={ekki} /><mesh geometry={l.ristill} material={e.ristill} raycast={ekki} />
  </group>
}

const LOKSKEL = new THREE.SphereGeometry(0.128, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2)
/** Andlitið. Augnlokin síga þegar hægist á og galopnast þegar allt æðir. */
function Hofud({ hud }: { hud: THREE.Material }) {
  const n = useNet('hradinn'), e = useMemo(() => ({ har: mattur('#54301f', 0.85), hvitt: mattur('#fffaf2', 0.25, 0.1), auga: mattur('#2a1a20', 0.15), munnur: mattur('#5c1c26', 0.6), tunga: mattur('#e2707a', 0.5), brun: mattur('#4e2c1c', 0.8), glampi: new THREE.MeshBasicMaterial({ color: '#fff' }) }), [])
  const efri = useRef<(THREE.Mesh | null)[]>([]), nedri = useRef<(THREE.Mesh | null)[]>([]), sj = useRef<(THREE.Group | null)[]>([]), br = useRef<(THREE.Mesh | null)[]>([]), op = useRef<THREE.Group>(null), bl = useRef(0), hufa = useRef<THREE.Group>(null), har = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    const r = SV.r, haegt = klemma((0.72 - r) / 0.5), hratt = klemma((r - 1.35) / 1.2); bl.current = (bl.current + dt * r / 3.4) % 1
    const blikk = Math.max(0, 1 - Math.abs(bl.current - 0.5) / 0.03), lok = Math.max(blikk, haegt * 0.62, SV.sofin, SV.orproem * 0.55)
    // 0 opið, 1 lokað
    for (const i of [0, 1]) {
      const a = efri.current[i], b = nedri.current[i], s = sj.current[i], q = br.current[i]
      if (a) a.rotation.x = lerp(-1.05 - 0.35 * hratt, 0.42, lok); if (b) b.rotation.x = lerp(1.15 + 0.2 * hratt, 0.12, lok * 0.75)
      if (s) { const la = Math.floor(SV.T / 1.7), x = (slembi(la, 3) - 0.5) * 0.5, y = (slembi(la, 4) - 0.5) * 0.3; s.rotation.y += (x + (i ? -0.05 : 0.05) - s.rotation.y) * slaki(12 * r, dt); s.rotation.x += (y - s.rotation.x) * slaki(12 * r, dt); s.scale.setScalar(1 + 0.12 * hratt) }
      if (q) { q.position.y = 0.255 + 0.07 * hratt - 0.03 * haegt; q.rotation.z = Math.PI / 2 + (i ? -1 : 1) * (0.1 + 0.22 * hratt - 0.3 * haegt) }
    }
    const m = tuggid(), o = op.current; if (o) { const g = Math.max(m, hratt * 0.45, SV.orproem * (0.5 + 0.3 * Math.sin(SV.T * 5)), SV.sofin * (0.35 + 0.2 * Math.sin(SV.T * 9))); o.scale.set(1 - 0.25 * g + 0.12 * hratt, 0.16 + 1.1 * g, 1) }
    if (hufa.current) { const k = klemma(SV.kuldi * 1.5), s = hufa.current.scale.x + (k - hufa.current.scale.x) * slaki(6, dt); hufa.current.scale.setScalar(Math.max(0.001, s)); hufa.current.visible = s > 0.02; hufa.current.position.y = (1 - s) * 1.4; har.current?.scale.set(1 - 0.06 * s, 1 - 0.16 * s, 1 - 0.06 * s) }
  })
  return <>
    <mesh geometry={n.haus} material={hud} raycast={ekki} /><mesh ref={har} geometry={n.har} material={e.har} raycast={ekki} />
    {[-1, 1].map((h, i) => <group key={h} position={[h * 0.205, 0.05, 0.455]}>
      <group ref={(q) => { sj.current[i] = q }}><mesh material={e.hvitt} raycast={ekki}><sphereGeometry args={[0.118, 28, 20]} /></mesh><mesh material={e.auga} position={[0, 0, 0.066]} raycast={ekki}><sphereGeometry args={[0.066, 20, 14]} /></mesh><mesh material={e.glampi} position={[0.026, 0.032, 0.122]} raycast={ekki}><sphereGeometry args={[0.015, 10, 8]} /></mesh></group>
      <mesh ref={(q) => { efri.current[i] = q }} geometry={LOKSKEL} material={hud} raycast={ekki} /><mesh ref={(q) => { nedri.current[i] = q }} rotation-x={1} raycast={ekki} geometry={NEDRILOK} material={hud} />
    </group>)}
    {[-1, 1].map((h, i) => <mesh key={h} ref={(q) => { br.current[i] = q }} material={e.brun} position={[h * 0.215, 0.255, 0.53]} raycast={ekki}><capsuleGeometry args={[0.026, 0.13, 6, 12]} /></mesh>)}
    <group ref={op} position={[0, -0.27, 0.495]}><mesh material={e.munnur} scale={[1, 0.62, 0.35]} raycast={ekki}><sphereGeometry args={[0.13, 28, 18]} /></mesh><mesh material={e.tunga} position={[0, -0.03, 0.016]} scale={[0.72, 0.3, 0.34]} raycast={ekki}><sphereGeometry args={[0.12, 20, 14]} /></mesh></group>
    <group ref={hufa} visible={false}><Hufa /></group>
  </>
}
const NEDRILOK = new THREE.SphereGeometry(0.126, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)
function Hufa() {
  const e = useMemo(() => ({ a: mattur('#3f8f8a', 0.95), b: mattur('#f3e6c8', 0.95) }), [])
  return <><mesh material={e.a} position={[0, 0.28, -0.05]} rotation-x={-0.16} scale={[1, 1.05, 0.95]} raycast={ekki}><sphereGeometry args={[0.785, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.5]} /></mesh>
    <mesh material={e.b} position={[0, 0.3, -0.05]} rotation-x={Math.PI / 2 - 0.16} scale={[1, 0.95, 1.4]} raycast={ekki}><torusGeometry args={[0.765, 0.08, 16, 48]} /></mesh><mesh material={e.b} position={[0, 1.13, -0.19]} raycast={ekki}><icosahedronGeometry args={[0.19, 3]} /></mesh></>
}
/** Skeiðin: ferill handarinnar í einni hringferð, 2,8 sekúndur af tíma manneskjunnar. */
const HRING = 2.8, hringur = () => (SV.T / HRING) % 1
/** Hve opinn munnurinn er. */
function tuggid() { const u = hringur(); if (SV.sofin > 0.5) return 0; if (u > 0.4 && u < 0.58) return 0.85; const t = (u + 0.42) % 1; return t < 0.75 ? 0.3 * Math.max(0, Math.sin(t * HRING * 9)) : 0 }

/** Boltinn hlýðir þyngdaraflinu, ekki hormóninu. Sé fóturinn of seinn skoppar hann á gólfinu. */
const G = 8.6, FOTX = 0.33, FOTZ = 0.78, KR = 0.21
export const BOLTI = { x: FOTX, y: 1.6, z: FOTZ, vy: 0, sp: 0 }
const spark = { u: -1, /** Hæð fótarins 0 til 1. */ h: 0, v: 0 }
function boltinn(dt: number) {
  const B = BOLTI, r = SV.r; let skot = false
  // Fóturinn fer af stað þegar boltinn nálgast. Hreyfingin sjálf tekur jafn langan tíma og líkaminn leyfir.
  const falltimi = B.vy < 0.5 || B.y < 0.5 ? (B.vy + Math.sqrt(Math.max(0, B.vy * B.vy + 2 * G * Math.max(0, B.y - 0.82)))) / G : 9
  if (spark.u < 0 && SV.sofin < 0.3 && (falltimi < 0.26 || (r > 1.9 && slembi(Math.floor(SV.T * 3), 7) > 0.35))) spark.u = 0
  const fyrr = spark.h; if (spark.u >= 0) { spark.u += (dt * r) / 0.62; if (spark.u >= 1) spark.u = -1 }
  spark.h = spark.u < 0 ? 0 : Math.sin(Math.min(1, spark.u < 0.42 ? spark.u / 0.84 : 0.5 + (spark.u - 0.42) / 1.16) * Math.PI); spark.v = dt > 0 ? (spark.h - fyrr) / dt : 0
  const ristin = 0.24 + spark.h * 0.5 + KR
  B.vy -= G * dt; B.y += B.vy * dt
  if (B.y < ristin && spark.v > 0.15 && B.vy < 1) { B.y = Math.max(B.y, ristin); B.vy = Math.min(4.3, 1.2 + spark.v * 1.35); skot = true }
  if (B.y < KR) { B.y = KR; B.vy = B.vy < -0.7 ? -B.vy * 0.66 : 0 }
  B.x = FOTX + 0.05 * Math.sin(SV.W * 1.3); B.sp += dt * (B.vy > 0.05 || B.y > KR + 0.02 ? 3.2 : 0.2)
  return skot
}
const v = V(0, 0, 0), w = V(0, 0, 0), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), M = new THREE.Matrix4(), bx = V(0, 0, 0), by = V(0, 0, 0), bz = V(0, 0, 0)
/** Snúningur handar: skeiðin vísar í u og fingurnir frá úlnlið í f. */
const hond = (o: THREE.Quaternion, u: THREE.Vector3, f: THREE.Vector3) => { bx.copy(u).negate().normalize(); by.copy(f).negate(); by.addScaledVector(bx, -by.dot(bx)).normalize(); bz.crossVectors(bx, by); M.makeBasis(bx, by, bz); return o.setFromRotationMatrix(M) }
const stefna = (o: THREE.Vector3, t: THREE.Vector3, fra: THREE.Vector3) => o.copy(t).sub(fra).normalize()

export default function Manneskja() {
  const n = useNet('hradinn')
  const h = useMemo(() => ({ av: { value: 0 }, ah: { value: 0 }, fv: { value: 0 }, fh: { value: 0 } }), [])
  const e = useMemo(() => ({ hud: mattur(HUD, 0.55), buxur: mattur('#2c3d78', 0.85), skor: mattur('#c9302b', 0.5), soli: mattur('#d9cfc0', 0.7), sokkur: mattur('#d6cbb8', 0.9), bolur: hlaup('#8fd6e6', { gegn: 0.13 }), ermi: hlaup('#8fd6e6', { gegn: 0.3 }), blad: new THREE.MeshPhysicalMaterial({ color: '#e6e0d2', roughness: 0.9, side: THREE.DoubleSide }), malmur: new THREE.MeshPhysicalMaterial({ color: '#dfe5ea', roughness: 0.22, metalness: 0.75 }), grautur: mattur('#ffe2a0', 0.7, 0.1), linur: new THREE.MeshBasicMaterial({ color: '#9fb0c8' }) }), [])
  const g = useMemo(() => ({ av: hlaup(HUD, { gegn: 0.34, beyg: h.av, y0: -AR }), ah: hlaup(HUD, { gegn: 0.34, beyg: h.ah, y0: -AR }), fv: hlaup(HUD, { gegn: 0.34, beyg: h.fv, y0: -LA }), fh: hlaup(HUD, { gegn: 0.34, beyg: h.fh, y0: -LA }) }), [h])
  const F = useMemo(() => ({ av: iUtlim(0.95, 0.12, -AR, h.av, 1), ah: iUtlim(0.95, 0.12, -AR, h.ah, 4), fv: iUtlim(0.95, 0.14, -LA, h.fv, 7), fh: iUtlim(0.95, 0.14, -LA, h.fh, 10) }), [h])
  const buk = useRef<THREE.Group>(null), haus = useRef<THREE.Group>(null), hA = useRef<THREE.Group>(null), vA = useRef<THREE.Group>(null), hF = useRef<THREE.Group>(null), vF = useRef<THREE.Group>(null), hH = useRef<THREE.Group>(null), vH = useRef<THREE.Group>(null), hS = useRef<THREE.Group>(null), vS = useRef<THREE.Group>(null), rot = useRef<THREE.Group>(null), papp = useRef<THREE.Group>(null), biti = useRef<THREE.Mesh>(null), tref = useRef<THREE.Group>(null)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), s = SV, r = s.r, hratt = klemma((r - 1.35) / 1.2), haegt = klemma((0.72 - r) / 0.5), sof = s.sofin
    boltinn(dt)
    // Skjálftinn er fíngerður og hraður: 10 til 15 sveiflur á sekúndu (Guyton 913).
    const sk = Math.max(hratt, 0) * 0.026, tx = sk * Math.sin(s.W * 78), ty = sk * Math.sin(s.W * 91 + 1), hrollur = klemma(-HITI.value - 0.35) * s.kuldi * 0.016 * Math.sin(s.W * 55)
    const and = Math.sin(s.T * 1.75), dill = Math.sin(s.T * 3.1) * 0.016, B = buk.current
    if (!B) return
    B.position.set(-0.07 * spark.h + hrollur, 0.018 * and * 0.4 + dill - 0.1 * haegt - 0.16 * sof - 0.05 * s.orproem, 0)
    B.rotation.set(0.05 * haegt + 0.12 * sof + 0.16 * s.orproem, 0.05 * Math.sin(s.T * 0.8), 0.03 * spark.h + 0.02 * Math.sin(s.T * 1.55))
    const u = hringur(), aft = haus.current
    if (aft) { aft.rotation.x += (0.12 * haegt + 0.22 * sof + 0.22 * s.orproem + (u > 0.36 && u < 0.6 ? 0.1 : 0) - aft.rotation.x) * slaki(5, dt); aft.rotation.y = 0.12 * Math.sin(s.T * 0.9) * (1 - sof); aft.rotation.z = 0.05 * Math.sin(s.T * 1.3) + 0.24 * sof; aft.position.y = 3.6 + 0.012 * and }
    // Hægri hönd: skál, munnur, skál.
    const upp = mjuk(0.2, 0.42, u) * (1 - mjuk(0.58, 0.84, u)), bogi = Math.sin(upp * Math.PI) * 0.2, hraera = u < 0.2 || u > 0.84 ? Math.sin(s.T * 9) * 0.05 : 0
    if (hA.current && hH.current) {
      v.set(lerp(SKAL[0] + 0.14 + hraera, -0.47, upp), lerp(SKAL[1] + 0.52, 3.13, upp), lerp(SKAL[2] - 0.1, 0.8, upp) + bogi)
      v.x += tx * 0.7; v.y += ty * 0.7; v.sub(B.position); v.y -= sof * 0.35
      h.ah.value = lidamot(hA.current, v, w.set(-0.75, -0.55, -0.25), AR, FRA, 1)
      hond(q1, bx.set(-0.18, -0.92, 0.35), stefna(w, v, hA.current.position)); hond(q2, by.set(0.86, 0.36, -0.12), bz.set(0.1, 0.9, 0.42)); q1.slerp(q2, upp)
      hH.current.quaternion.setFromAxisAngle(EX, h.ah.value); q2.copy(hA.current.quaternion).multiply(hH.current.quaternion).invert().multiply(q1); hH.current.quaternion.multiply(q2)
      hH.current.position.set(0, -AR - FRA * Math.cos(h.ah.value), -FRA * Math.sin(h.ah.value)); if (biti.current) biti.current.visible = u > 0.17 && u < 0.52
    }
    // Vinstri hönd: útrétt með blað ofan á. Blaðið sýnir skjálftann.
    if (vA.current && vH.current) {
      const nidur = Math.max(sof, s.orproem * 0.8); v.set(lerp(1.5, 0.98, nidur) + tx, lerp(2.5, 1.65, nidur) + 0.03 * Math.sin(s.T * 1.4) + ty - 0.12 * haegt, lerp(0.62, 0.2, nidur)).sub(B.position)
      h.av.value = lidamot(vA.current, v, w.set(0.3, -0.9, -0.3), AR, FRA, 1); vH.current.quaternion.setFromAxisAngle(EX, h.av.value); vH.current.position.set(0, -AR - FRA * Math.cos(h.av.value), -FRA * Math.sin(h.av.value))
    }
    if (papp.current && vA.current) { const P = papp.current; P.visible = sof < 0.5 && s.orproem < 0.5; P.position.copy(vA.current.position); v.set(0, -AR, 0); w.set(0, -FRA - 0.16, 0).applyAxisAngle(EX, h.av.value).add(v).applyQuaternion(vA.current.quaternion); P.position.add(w); P.position.y += 0.115; P.rotation.set(-0.12 + ty * 9, -0.55, 0.06 + tx * 11) }
    // Fætur: vinstri fóturinn sparkar.
    if (rot.current && hF.current && vF.current && hS.current && vS.current) {
      hF.current.position.set(-MJ[0], MJ[1], 0).add(B.position); vF.current.position.set(MJ[0], MJ[1], 0).add(B.position)
      h.fh.value = lidamot(hF.current, v.set(-0.3, 0.16, 0.02), w.set(-0.12, 0, 1), LA, LE, -1); hS.current.position.set(-0.3, 0.16, 0.02)
      const k = spark.h; v.set(lerp(0.3, FOTX, k), 0.16 + k * 0.42, 0.04 + k * 0.56); h.fv.value = lidamot(vF.current, v, w.set(0.12, 0.2, 1), LA, LE, -1); vS.current.position.copy(v); vS.current.rotation.x = -0.25 * k
    }
    if (tref.current) { const k = klemma(s.kuldi * 1.5), x = tref.current.scale.x + (k - tref.current.scale.x) * slaki(6, dt); tref.current.scale.setScalar(Math.max(0.001, x)); tref.current.visible = x > 0.02 }
    e.hud.color.set(HUD).lerp(bl1.set(HITI.value > 0 ? '#ff6a4a' : '#8fb4e8'), Math.min(0.55, Math.abs(HITI.value) * 0.5))
  })
  const utl = (gl: THREE.ShaderMaterial, f: (i: number, o: THREE.Vector3) => void, k: number) => <><mesh geometry={n.armur} material={gl} renderOrder={5} raycast={ekki} /><mesh geometry={n.ermi} material={e.ermi} renderOrder={6} raycast={ekki} /><Frumur n={26} fra={k} stadur={f} /></>
  const fot = (gl: THREE.ShaderMaterial, f: (i: number, o: THREE.Vector3) => void, k: number) => <><mesh geometry={n.leggur} material={gl} renderOrder={5} raycast={ekki} /><mesh geometry={n.skalm} material={e.buxur} raycast={ekki} /><Frumur n={24} fra={k} stadur={f} /></>
  const skor = <><mesh geometry={n.skor} material={e.skor} raycast={ekki} /><mesh geometry={n.soli} material={e.soli} raycast={ekki} /><mesh geometry={n.sokkur} material={e.sokkur} raycast={ekki} /></>
  return <group ref={rot}>
    <group ref={buk}>
      <Idur /><Matur /><Frumur n={64} fra={20} stadur={(i, o) => { const a = slembi(i, 31) * 6.28, y = 1.62 + slembi(i, 32) * 1.35, R = 0.86; o.set(Math.cos(a) * 0.57 * R * (y > 2.75 ? 0.75 : 1), y, Math.sin(a) * 0.4 * R) }} />
      <mesh geometry={n.bolur} material={e.bolur} renderOrder={4} raycast={ekki} /><mesh geometry={n.buxur} material={e.buxur} raycast={ekki} />
      <group ref={haus} position={[0, 3.6, 0]}><Hofud hud={e.hud} /></group>
      <group ref={tref} visible={false}><Trefill /></group>
      <group ref={hA} position={[-AXL[0], AXL[1], AXL[2]]}>{utl(g.ah, F.ah, 40)}<group ref={hH}><mesh geometry={n.hond} material={e.hud} raycast={ekki} />
        <group position={[0, -0.255, 0.085]} rotation-z={Math.PI / 2}><mesh material={e.malmur} position={[0, 0.14, 0]} raycast={ekki}><capsuleGeometry args={[0.021, 0.52, 6, 12]} /></mesh><mesh material={e.malmur} position={[0, 0.47, 0.01]} scale={[0.085, 0.12, 0.035]} raycast={ekki}><sphereGeometry args={[1, 24, 16]} /></mesh><mesh ref={biti} material={e.grautur} position={[0, 0.47, 0.04]} scale={[0.07, 0.1, 0.055]} raycast={ekki}><sphereGeometry args={[1, 20, 14]} /></mesh></group></group></group>
      <group ref={vA} position={AXL}>{utl(g.av, F.av, 44)}<group ref={vH}><mesh geometry={n.hond} material={e.hud} scale={[-1, 1, 1]} raycast={ekki} /></group></group>
      <group ref={papp}><mesh material={e.blad} raycast={ekki}><boxGeometry args={[0.72, 0.012, 0.92]} /></mesh>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} material={e.linur} position={[-0.04 * (i % 2), 0.009, -0.3 + i * 0.15]} raycast={ekki}><boxGeometry args={[0.5 - 0.08 * (i % 2), 0.004, 0.022]} /></mesh>)}</group>
    </group>
    <group ref={hF}>{fot(g.fh, F.fh, 48)}</group><group ref={vF}>{fot(g.fv, F.fv, 52)}</group>
    <group ref={hS} rotation-y={-0.18}>{skor}</group><group ref={vS} rotation-y={0.18}>{skor}</group>
  </group>
}
const EX = V(1, 0, 0), bl1 = new THREE.Color()
function Trefill() {
  const e = useMemo(() => mattur('#e8a03c', 0.95), []), r = useRef<THREE.Mesh>(null)
  useFrame(() => { if (r.current) r.current.rotation.z = 0.12 + 0.05 * Math.sin(SV.W * 2.2) })
  return <group position={[0, 3.03, 0]}><mesh material={e} rotation-x={Math.PI / 2 + 0.12} scale={[1, 0.9, 1.5]} raycast={ekki}><torusGeometry args={[0.3, 0.095, 16, 40]} /></mesh><mesh ref={r} material={e} position={[0.24, -0.38, 0.36]} raycast={ekki}><capsuleGeometry args={[0.095, 0.5, 8, 18]} /></mesh></group>
}
