import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Hringrasin } from '../aexlun/Hringur'
import { Sadfrumur } from '../aexlun/Liffaeri'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Aedabutur } from '../hormon/Ahrif'
import { useMjukt, useNet, useTimi, useVef } from '../sjukdomar/Senur'
import { useLikanskra } from '../svid/net'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Klasi } from '../ondun/Senur'
import Asasena, { nullstilla } from '../hormon/Asar'
import { useProtein } from '../melting/EnsimSenur'
import { Nyrungur, NYRA, type EfniId } from '../nyru/Nyrungur'
import { useSkot } from './Mark'
import SPEGGOGN from '../data/mork/escitalopram.json'
import type { Vefsena } from './skra'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp

/** Fruma opnuð að framan: bakveggur, botn og himna sem umlykur. */
export function OpinFruma({ x = 0, y = 0, w, h, d = 2, a, b, himna }: { x?: number; y?: number; w: number; h: number; d?: number; a: string; b: string; himna: string }) {
  const e = useVef({ a, b, tid: 1.3, hryf: 0.03, gljai: 0.25 }), hm = useVef({ a: himna, b: a, tid: 3, hryf: 0.012, gljai: 0.6 })
  const g = useMemo(() => new RoundedBoxGeometry(w, h, 0.5, 8, 0.24), [w, h]), rim = useMemo(() => {
    const r = 0.55, s = new THREE.Shape(), form = (q: THREE.Shape | THREE.Path, W: number, H: number, R: number) => { q.moveTo(-W + R, -H); q.lineTo(W - R, -H); q.quadraticCurveTo(W, -H, W, -H + R); q.lineTo(W, H - R); q.quadraticCurveTo(W, H, W - R, H); q.lineTo(-W + R, H); q.quadraticCurveTo(-W, H, -W, H - R); q.lineTo(-W, -H + R); q.quadraticCurveTo(-W, -H, -W + R, -H) }
    form(s, w / 2, h / 2, r); const o = new THREE.Path(); form(o, w / 2 - 0.14, h / 2 - 0.14, r - 0.1); s.holes.push(o)
    return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 12 })
  }, [w, h, d])
  return <group position={[x, y, 0]}><mesh geometry={g} material={e} position={[0, 0, -d + 0.05]} raycast={() => null} /><mesh geometry={rim} material={hm} position={[0, 0, -d]} raycast={() => null} /></group>
}
export function Kjarni({ p, r = 0.8 }: { p: P3; r?: number }) { const e = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }); return <mesh position={p} material={e} raycast={() => null}><sphereGeometry args={[r, 40, 28]} /></mesh> }

/* ---------- LDL og lifrarfruman ---------- */
const VID = Array.from({ length: 11 }, (_, i) => ({ x: -2.7 + i * 0.54, rod: [0, 5, 2, 8, 3, 9, 1, 6, 4, 10, 7].indexOf(i), z: -0.35 - (i % 2) * 0.7 }))
const ENS: P3[] = [[-2.2, -1.1, -0.5], [-1.15, -2.3, -0.35], [0.1, -1.35, -0.55]]
function Ldl({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-atorvastatin'), v = useMjukt(lyf ? 11 : 3, 0.9), bl = useMjukt(lyf ? 0.3 : 1, 0.35), L = useMjukt(lyf ? 1 : 0, 1.4), en = useVef({ a: '#6fa86a', b: '#2f5e3a', tid: 2.4, hryf: 0.03 })
  const hve = (k: number) => Math.min(1, Math.max(0, v.current - VID[k].rod))
  const bolli = useMemo(() => new THREE.SphereGeometry(0.17, 20, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), [])
  return <group position={[0.7, 0.2, 0]}>
    <group position={[0, 2.25, -0.7]}><Aedabutur y={0} r={1.15} l={15} korn={22} /></group>
    <OpinFruma x={-6.4} y={-1.75} w={5.6} h={4.6} a="#a5543f" b="#6a2a26" himna="#d98a68" /><OpinFruma x={0} y={-1.75} w={6.6} h={4.6} a="#a5543f" b="#6a2a26" himna="#e09a76" /><OpinFruma x={6.4} y={-1.75} w={5.6} h={4.6} a="#a5543f" b="#6a2a26" himna="#d98a68" />
    <Kjarni p={[2, -2.3, -0.9]} />
    {/* LDL á ferð í æðinni */}
    <Agnir n={70} litur="#ffcf5a" ljos={0.35} r={0.17} f={(i, t, o) => { if (slembi(i, 6) > bl.current) return false; const u = (slembi(i) + t * 0.045) % 1; o.position.set((u - 0.5) * 14.5, 2.25 + (slembi(i, 1) - 0.5) * 1.5, -0.35 + (slembi(i, 2) - 0.5) * 1.1); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
    {/* LDL-viðtakar */}
    <Agnir n={11} litur="#4fd8c8" ljos={0.35} f={(i, _t, o) => { const k = hve(i); o.position.set(VID[i].x, 0.55 + 0.32 * k, VID[i].z); o.scale.setScalar(Math.max(0.001, k)) }}><cylinderGeometry args={[0.045, 0.045, 0.5, 10]} /></Agnir>
    <Agnir n={11} litur="#7ff0e0" ljos={0.45} f={(i, _t, o) => { const k = hve(i); o.position.set(VID[i].x, 0.92 + 0.25 * k, VID[i].z); o.scale.setScalar(Math.max(0.001, k)) }}><primitive object={bolli} attach="geometry" /></Agnir>
    {/* LDL grípur í viðtaka og fer inn */}
    <Agnir n={22} litur="#ffcf5a" ljos={0.4} r={0.17} f={(i, t, o) => {
      const k = i % 11; if (hve(k) < 0.9) return false; const u = (slembi(i, 3) + t * 0.085) % 1, x = VID[k].x, z = VID[k].z, q = mjuk(0.5, 0.85, u)
      if (u < 0.35) { const s = mjuk(0, 0.35, u); o.position.set(x - 1.2 * (1 - s), lerp(2.1, 1.22, s), z) } else o.position.set(x + (slembi(i, 5) - 0.5) * q, lerp(1.22, -0.8 - slembi(i, 4) * 1.4, q), lerp(z, -0.4, q))
      o.scale.setScalar(Math.min(1, u * 9) * (1 - mjuk(0.86, 1, u)))
    }} />
    {/* Ensímið býr til kólesteról */}
    {ENS.map((p, i) => <group key={i} position={p} scale={0.2} rotation={[0.2, i * 1.4, i]}><mesh geometry={g.mark} material={en} raycast={() => null} /></group>)}
    <Agnir n={42} litur="#fff0a8" ljos={0.5} f={(i, t, o) => { if (slembi(i, 6) < L.current * 0.85) return false; const p = ENS[i % 3], u = (slembi(i) + t * 0.09) % 1, a = slembi(i, 1) * 6.28; o.position.set(p[0] + Math.cos(a) * (0.3 + u * 1.1), p[1] + Math.sin(a) * (0.3 + u * 0.8), p[2] + 0.35); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
    <Agnir n={9} litur="#ff7a4a" ljos={0.7} r={0.1} f={(i, t, o) => { const s = mjuk(0.2, 1, L.current); if (s < 0.05) return false; const p = ENS[i % 3], a = i * 2.1 + t * 0.4; o.position.set(p[0] + Math.cos(a) * 0.3, p[1] + Math.sin(a) * 0.3, p[2] + 0.5); o.scale.setScalar(s) }} />
    <Merki position={[-3.2, 3.15, 0]} texti={lyf ? 'Minna LDL í blóðinu' : 'LDL í blóðinu'} flokkur={lyf ? 'fremst' : ''} /><Merki position={[2.9, 1.15, 0.1]} hlid={50} texti={lyf ? 'Fleiri LDL-viðtakar' : 'LDL-viðtakar'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-1.15, -2.75, 0.2]} texti={lyf ? 'Ensímið er stíflað' : 'Ensímið býr til kólesteról'} flokkur="daufur" /><Merki position={[2.9, -3.5, 0.3]} texti="Lifrarfruma" flokkur="daufur" />
  </group>
}

/* ---------- Slagæð með sléttum vöðva ---------- */
const HR = Array.from({ length: 25 }, (_, i) => -7 + i * 0.585)
/** innan: boðefnið kemur úr blóðinu og sest á viðtaka í veggnum. Annars kemur það að utan. */
function Slagaed({ lyf, agnir, n, vidd, innan, lyfl = '#ffb14a' }: { lyf: boolean; agnir: string; n: [string, string]; vidd: [string, string]; innan?: boolean; lyfl?: string }) {
  const r = useMjukt(lyf ? 1.5 : 0.82, 0.8), L = useMjukt(lyf ? 1 : 0, 1.2), v = useVef({ a: '#c8564e', b: '#7a2430', tid: 2.2, hryf: 0.035, gljai: 0.45 }), inn = useVef({ a: '#eaa596', b: '#b8605c', tid: 2, hryf: 0.012, gljai: 0.7, tvihlida: true })
  const hringir = useRef<(THREE.Mesh | null)[]>([]), veggur = useRef<THREE.Mesh>(null), g = useMemo(() => { const B = Math.PI * 1.22, x = new THREE.TorusGeometry(1, 0.24, 16, 70, B), p = x.attributes.position
    // Vöðvafruman mjókkar til endanna eins og spóla.
    for (let i = 0; i < p.count; i++) { let a = Math.atan2(p.getY(i), p.getX(i)); if (a < -0.01) a += Math.PI * 2; const k = Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, a / B))), 0.45), c = Math.cos(a), s = Math.sin(a); p.setXYZ(i, c + (p.getX(i) - c) * k, s + (p.getY(i) - s) * k, p.getZ(i) * k) }
    x.computeVertexNormals(); x.rotateZ(-B / 2); return x }, []), w = useMemo(() => new THREE.CylinderGeometry(1, 1, 15, 60, 40, true, Math.PI * 0.39, Math.PI * 1.22), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; hringir.current.forEach((m, i) => { if (m) { const k = r.current * (1 + 0.025 * Math.sin(t * 5.6 - i * 0.35)) + 0.28; m.scale.set(k, k, 1.9 - r.current * 0.6) } }); veggur.current?.scale.set(r.current, 1, r.current) })
  return <group position={[0.7, 0.1, 0]}>
    <mesh ref={veggur} geometry={w} material={inn} rotation={[0, 0, Math.PI / 2]} raycast={() => null} />
    {HR.map((x, i) => <mesh key={i} ref={(m) => { hringir.current[i] = m }} geometry={g} material={v} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]} raycast={() => null} />)}
    <Agnir n={64} litur="#d02a32" ljos={0.12} f={(i, t, o) => { const u = (slembi(i) + t * (0.05 + 0.03 * slembi(i, 4))) % 1, a = slembi(i, 1) * 6.28, d = Math.sqrt(slembi(i, 2)) * (r.current - 0.3); o.position.set((u - 0.5) * 14.5, Math.sin(a) * d, Math.cos(a) * d * 0.8); o.rotation.set(t * 0.7 + i, i * 2, 0); o.scale.set(0.27, 0.11, 0.27) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    <Agnir n={90} litur={agnir} ljos={0.85} r={0.085} f={(i, t, o) => {
      const s = i % 2 ? 1 : -1, u = (slembi(i) + t * 0.12) % 1, x = (slembi(i, 1) - 0.5) * 13, R = r.current + 0.28, y1 = s * R
      if (innan) {
        const x1 = (slembi(i, 1) - 0.5) * 14, k = mjuk(0, 0.6, u), laus = slembi(i, 6) < L.current * 0.96, hop = laus ? 0.82 - 0.35 * mjuk(0.6, 1, u) : 1.02
        o.position.set(x1 + u * 1.2, s * lerp(0.15 * r.current, r.current * hop, k), 0.5); o.scale.setScalar(Math.min(1, u * 8) * (1 - mjuk(0.86, 1, u))); return
      }
      if (slembi(i, 6) < L.current * 0.86) { o.position.set(x + 0.1 * Math.sin(t + i), s * (R + 0.75 + slembi(i, 2) * 0.9) + 0.1 * Math.cos(t * 1.3 + i), 0.5); return }
      o.position.set(x, lerp(s * (R + 1.7), y1, mjuk(0, 0.75, u)), 0.35); o.scale.setScalar(Math.min(1, u * 8) * (1 - mjuk(0.8, 1, u)))
    }} />
    {innan && <Agnir n={40} litur="#a79cf0" ljos={0.35} f={(i, _t, o) => { const s = i % 2 ? 1 : -1; o.position.set((slembi(i, 1) - 0.5) * 13, s * (r.current + 0.14), 0.42); o.rotation.set(0, 0, s > 0 ? Math.PI : 0) }}><coneGeometry args={[0.13, 0.26, 16, 1, true]} /></Agnir>}
    {lyf && <Agnir n={40} litur={lyfl} ljos={0.8} r={0.08} f={(i, t, o) => { const s = i % 2 ? 1 : -1, k = L.current; o.position.set((slembi(i, 1) - 0.5) * 13, s * lerp(0.3, r.current + (innan ? 0.02 : 0.5), k) + 0.04 * Math.sin(t * 2 + i), 0.55); o.scale.setScalar(Math.min(1, k * 1.5)) }} />}
    <Merki position={[-3.1, 2.95, 0.4]} texti={n[lyf ? 1 : 0]} flokkur="daufur" /><Merki position={[2.6, lyf ? 1.75 : 1.1, 0.3]} hlid={70} texti="Sléttur vöðvi" flokkur="lina" /><Merki position={[0.6, 0, 1]} texti={vidd[lyf ? 1 : 0]} flokkur={lyf ? 'fremst' : ''} />
  </group>
}
const Kalsiumaed = ({ lyf }: { lyf: boolean }) => <Slagaed lyf={lyf} agnir="#7fd4ff" n={['Kalsíum fer inn í vöðvann', 'Minna kalsíum kemst inn']} vidd={['Æðin er þröng', 'Æðin víkkar']} />
const Angio = ({ lyf }: { lyf: boolean }) => <Slagaed lyf={lyf} innan lyfl="#7ce08a" agnir="#ff8fb0" n={['Angíótensín II herpir vöðvann', 'Angíótensín II kemst ekki að']} vidd={['Æðin er þröng', 'Æðin víkkar']} />

/* ---------- Saltsýrufruma í maga ---------- */
/** Veggur sem fylgir opinni línu, með þykkt og dýpt. */
function veggur(pts: P3[], d: number, th = 0.13) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal').getSpacedPoints(160), ut: THREE.Vector2[] = [], inn: THREE.Vector2[] = []
  c.forEach((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / l, ny = (b.x - a.x) / l; ut.push(new THREE.Vector2(p.x + nx * th / 2, p.y + ny * th / 2)); inn.push(new THREE.Vector2(p.x - nx * th / 2, p.y - ny * th / 2)) })
  return new THREE.ExtrudeGeometry(new THREE.Shape([...ut, ...inn.reverse()]), { depth: d, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3 })
}
const UTL: P3[] = ([[-0.62, 1.95], [-0.68, 1], [-0.62, 0], [-0.45, -0.75], [0, -1.05], [0.45, -0.75], [0.62, 0], [0.68, 1], [0.62, 1.95], [0.95, 2.2], [1.9, 2.25], [2.9, 1.95], [3.15, 0.8], [2.95, -1.2], [2.3, -2.5], [0, -2.75], [-2.3, -2.5], [-2.95, -1.2], [-3.15, 0.8], [-2.9, 1.95], [-1.9, 2.25], [-0.95, 2.2], [-0.62, 1.95]] as [number, number][]).map(([x, y]) => [x, y, 0] as P3)
const DAELUR: { p: P3; a: number }[] = [...[1.45, 0.65, -0.15].flatMap((y) => [{ p: [-0.78, y, -0.3] as P3, a: -Math.PI / 2 }, { p: [0.78, y, -0.3] as P3, a: Math.PI / 2 }]), { p: [-0.36, -1.02, -0.3], a: -0.5 }, { p: [0.36, -1.02, -0.3], a: 0.5 }]
function Syra({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-omeprazol'), L = useMjukt(lyf ? 1 : 0, 0.7), hm = useVef({ a: '#e0a0b8', b: '#a5567a', tid: 3, hryf: 0.012, gljai: 0.6 }), um = useVef({ a: '#7c3a58', b: '#4a1f3a', tid: 1.4, hryf: 0.03, gljai: 0.2 }), da = useVef({ a: '#f0c25a', b: '#9a6a1e', tid: 2.4, hryf: 0.03 }), litur = useMemo(() => [new THREE.Color('#f0c25a'), new THREE.Color('#75707e')], [])
  const vg = useMemo(() => veggur(UTL, 1.5), []), bak = useMemo(() => new THREE.ShapeGeometry(new THREE.Shape(new THREE.CatmullRomCurve3(UTL.map((p) => new THREE.Vector3(...p)), false, 'centripetal').getSpacedPoints(160).map((p) => new THREE.Vector2(p.x, p.y)))), [])
  useFrame(() => { da.color.copy(litur[0]).lerp(litur[1], L.current) })
  return <group position={[0.75, -0.15, 0]}>
    <mesh geometry={bak} material={um} position={[0, 0, -1.45]} raycast={() => null} /><mesh geometry={vg} material={hm} position={[0, 0, -1.5]} raycast={() => null} />
    {[-6.5, 6.5].map((x) => <OpinFruma key={x} x={x} y={-0.25} w={6.2} h={5} d={1.5} a="#7c3a58" b="#4a1f3a" himna="#d794ae" />)}
    <Kjarni p={[-1.75, -1.5, -0.75]} r={0.62} />
    {DAELUR.map((d, i) => <group key={i} position={d.p} rotation={[0, 0, d.a]} scale={0.115}><mesh geometry={g.mark} material={da} raycast={() => null} /></group>)}
    {/* Sýran fer upp rásina og út í magann */}
    <Agnir n={150} litur="#e6ff4a" ljos={0.9} r={0.07} f={(i, t, o) => {
      if (slembi(i, 6) < L.current * 0.84) return false; const d = DAELUR[i % 8], u = (slembi(i) + t * 0.1) % 1, s = Math.sign(d.p[0]), x0 = d.p[0] - s * 0.35, q = mjuk(0, 0.25, u)
      if (u < 0.55) o.position.set(lerp(x0, (slembi(i, 1) - 0.5) * 0.7, q), lerp(d.p[1], 2.4, mjuk(0.08, 0.55, u)), -0.1 + slembi(i, 2) * 0.3)
      else { const w = (u - 0.55) / 0.45; o.position.set((slembi(i, 1) - 0.5) * (0.7 + w * 13), 2.4 + w * 1.9 * (0.4 + slembi(i, 3)), (slembi(i, 2) - 0.6) * 2 * w) }
      o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 6))
    }} />
    {/* Lyfið kemur úr blóðinu, gegnum frumuna og út í rásina */}
    <Agnir n={36} litur="#c48aff" ljos={0.9} r={0.09} f={(i, t, o) => {
      if (L.current < 0.05) return false; const d = DAELUR[i % 8], s = Math.sign(d.p[0])
      if (i < 16) { const k = mjuk(0.45, 0.95, L.current); if (k < 0.02) return false; o.position.set(d.p[0] - s * 0.3, d.p[1] + (i < 8 ? 0.09 : -0.09), 0.1); o.scale.setScalar(k * 1.15); return }
      const u = (slembi(i) + t * 0.09) % 1, x = (slembi(i, 1) - 0.5) * 4; o.position.set(lerp(x, (slembi(i, 4) - 0.5) * 0.6, mjuk(0.35, 0.85, u)), lerp(-3.4, 0.6 + slembi(i, 3), mjuk(0.05, 1, u)), 0.25); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7) * Math.min(1, L.current * 2))
    }} />
    <group position={[0, -3.35, -0.4]}><Aedabutur y={0} r={0.5} l={15} korn={26} /></group>
    <Merki position={[-3.2, 3.05, 0]} texti={lyf ? 'Minni magasýra' : 'Magasýra'} flokkur={lyf ? 'fremst' : ''} /><Merki position={[2.5, -1.7, 0.1]} texti="Saltsýrufruma" flokkur="daufur" /><Merki position={[0.95, 0.65, 0.1]} hlid={70} texti={lyf ? 'Dælurnar eru lokaðar' : 'Prótónudælur'} flokkur={lyf ? 'lina fremst' : 'lina'} /><Merki position={[3.4, -3.35, 0.2]} texti="Háræð" flokkur="daufur" />
  </group>
}

/* ---------- Berklingur í astma ---------- */
function Astmi({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 1.6)
  return <group><Klasi a={lyf ? 'heil' : 'astmi'} />
    <Agnir n={60} litur="#5ff0e0" ljos={1} r={0.05} f={(i, t, o) => { if (L.current < 0.04) return false; const u = (slembi(i) + t * 0.14) % 1, a = slembi(i, 1) * 6.28, r = 0.15 + 0.5 * mjuk(0.3, 0.8, u); o.position.set(Math.cos(a) * r, 4.6 - u * 3.6, Math.sin(a) * r); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current) }} />
    {lyf && <Merki position={[0.3, 3.9, 0.4]} hlid={-70} texti="Salbútamól" flokkur="lina fremst" />}
  </group>
}

/* ---------- Lifrin brýtur niður parasetamól ---------- */
const NAP: P3[] = Array.from({ length: 12 }, (_, i) => [(i % 6) * 0.95 - 2.5 + slembi(i, 1) * 0.3, -2.55 + Math.floor(i / 6) * 0.75 + slembi(i, 2) * 0.25, -0.2])
function Napqi({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 0.55), hvatb = useVef({ a: '#e08a4a', b: '#9a4a2a', tid: 4, hryf: 0.03 }), ens = useVef({ a: '#6fa8d8', b: '#2f5a8a', tid: 3, hryf: 0.04 }), l0 = useMemo(() => [new THREE.Color('#e08a4a'), new THREE.Color('#5a3a3a')], []), odd = useMemo(() => new THREE.IcosahedronGeometry(0.17, 0), [])
  useFrame(() => { hvatb.color.copy(l0[0]).lerp(l0[1], mjuk(0.6, 1, L.current)) })
  return <group position={[0.7, 0.15, 0]}>
    <group position={[0, 2.5, -0.6]}><Aedabutur y={0} r={0.95} l={15} korn={26} /></group>
    <OpinFruma x={0} y={-1.35} w={8.6} h={5} a="#a5543f" b="#6a2a26" himna="#e09a76" />{[-8, 8].map((x) => <OpinFruma key={x} x={x} y={-1.35} w={6.8} h={5} a="#a5543f" b="#6a2a26" himna="#d98a68" />)}
    <Kjarni p={[-2.9, 0, -0.9]} r={0.7} />
    <mesh position={[-1.1, -0.35, -0.6]} material={ens} raycast={() => null}><icosahedronGeometry args={[0.52, 4]} /></mesh><mesh position={[1.55, -0.55, -0.6]} material={ens} raycast={() => null}><icosahedronGeometry args={[0.4, 4]} /></mesh>
    {([[2.9, -2.6, -0.6], [-3.1, -2.7, -0.6]] as P3[]).map((p, i) => <mesh key={i} position={p} rotation={[0, 0, i ? 0.3 : -0.4]} material={hvatb} raycast={() => null}><capsuleGeometry args={[0.32, 0.75, 12, 28]} /></mesh>)}
    {/* Parasetamól inn úr blóðinu */}
    <Agnir n={56} litur="#fff" ljos={0.35} r={0.11} f={(i, t, o) => { if (i > 20 + 36 * L.current) return false; const u = (slembi(i) + t * 0.11) % 1, e: P3 = i % 8 < 7 - 3 * L.current ? [-1.1, -0.35, 0.05] : [1.55, -0.55, 0]; const x = e[0] + (slembi(i, 1) - 0.5) * 2.4; o.position.set(lerp(x, e[0], mjuk(0.35, 1, u)), lerp(2.5, e[1], mjuk(0.05, 1, u)), 0.1); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 12)) }} />
    {/* Bundið og skaðlaust, aftur út í blóðið */}
    <Agnir n={34} litur="#7fe08a" ljos={0.6} f={(i, t, o) => { const u = (slembi(i, 3) + t * 0.1) % 1; o.position.set(-1.1 + (slembi(i, 1) - 0.65) * 4.4 * u, lerp(-0.35, 2.6, mjuk(0.1, 0.95, u)), 0.15); o.rotation.set(0, 0, i); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><capsuleGeometry args={[0.08, 0.16, 6, 12]} /></Agnir>
    {/* NAPQI */}
    <Agnir n={26} litur="#ff4a3a" ljos={0.8} f={(i, t, o) => { const u = (slembi(i, 4) + t * 0.09) % 1, m = i < 4 + 22 * L.current; if (!m) return false; const m2 = NAP[i % 12], laus = i >= 6; const e: P3 = laus ? [i % 2 ? 2.9 : -3.1 + slembi(i, 6), -2.3 + slembi(i, 7) * 0.6, 0.25] : [m2[0], m2[1] + 0.3, 0.1]; o.position.set(lerp(1.55, e[0], mjuk(0, 0.8, u)), lerp(-0.55, e[1], mjuk(0, 0.8, u)), 0.2); o.rotation.set(t * 2 + i, t, i); o.scale.setScalar(Math.min(1, u * 9) * (1 - mjuk(0.85, 1, u))) }}><primitive object={odd} attach="geometry" /></Agnir>
    {/* Glútaþíon */}
    <Agnir n={12} litur="#5ab8ff" ljos={0.7} f={(i, t, o) => { const k = Math.min(1, Math.max(0, (1 - L.current * 1.12) * 12 - i * 0.6 + 1)); if (k <= 0.02) return false; const p = NAP[i]; o.position.set(p[0] + 0.06 * Math.sin(t + i), p[1] + 0.06 * Math.cos(t * 1.3 + i), p[2]); o.rotation.set(0.4, 0, t * 0.4 + i); o.scale.setScalar(k) }}><torusGeometry args={[0.16, 0.065, 12, 28]} /></Agnir>
    <Merki position={[-3.1, 3.3, 0]} texti="Parasetamól í blóðinu" flokkur="daufur" /><Merki position={[-1.1, -1.1, 0.1]} texti="Bundið og skaðlaust" flokkur="daufur" /><Merki position={[1.9, -0.55, 0.1]} hlid={60} texti={lyf ? 'Of mikið NAPQI' : 'Örlítið NAPQI'} flokkur={lyf ? 'lina fremst' : 'lina'} /><Merki position={[0.2, -3.15, 0.2]} texti={lyf ? 'Glútaþíon er búið' : 'Glútaþíon'} flokkur={lyf ? 'fremst' : ''} /><Merki position={[3, -3.25, 0.2]} texti="Hvatberi" flokkur="daufur" />
  </group>
}

/* ---------- Skjaldkirtilshormón í líkamsfrumu ---------- */
const JOD: P3[] = [[0.13, 0.1, 0], [0.13, -0.1, 0], [-0.13, -0.1, 0], [-0.13, 0.1, 0]], DEI: P3 = [-1.7, -0.35, -0.1], KJ: P3 = [1.7, -1.35, -0.5], HVB: P3[] = [[-3, -2.75, -0.5], [-0.9, -3.05, -0.35], [3.4, 0.1, -0.7], [3.6, -3, -0.5]]
/** T4 kemur úr blóðinu, missir eitt joðatóm og verður T3. T3 fer í kjarnann og fruman brennir meiru. */
function Bruni({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 0.6), ens = useVef({ a: '#6fa8d8', b: '#2f5a8a', tid: 3, hryf: 0.04 }), hv = useVef({ a: '#ffffff', b: '#c98a5a', tid: 4, hryf: 0.03 }), li = useMemo(() => [new THREE.Color('#6a4a48'), new THREE.Color('#ff9448')], [])
  useFrame(() => { hv.color.copy(li[0]).lerp(li[1], mjuk(0.35, 1, L.current)) })
  // Staða hormónsins i á tíma t. Skilar u, eða -1 ef það sést ekki.
  const stad = (i: number, t: number, p: THREE.Vector3) => {
    if (slembi(i, 6) > 0.16 + 0.84 * L.current) return -1; const u = (slembi(i) + t * 0.07) % 1, x0 = -3.4 + slembi(i, 1) * 3.6
    if (u < 0.42) { const k = mjuk(0.02, 0.42, u); p.set(lerp(x0, DEI[0], k), lerp(2.7 - slembi(i, 2) * 0.6, DEI[1], k), 0.35) } else { const k = mjuk(0.5, 0.95, u), a = slembi(i, 3) * 6.28; p.set(lerp(DEI[0], KJ[0] + Math.cos(a) * 0.45, k), lerp(DEI[1], KJ[1] + Math.sin(a) * 0.45, k) + 0.4 * Math.sin(k * Math.PI), lerp(0.35, 0.5, k)) }
    return u
  }
  const v = useMemo(() => new THREE.Vector3(), []), til = (u: number) => Math.min(1, u * 12, (1 - u) * 14)
  return <group position={[0.7, 0.15, 0]}>
    <group position={[0, 2.55, -0.6]}><Aedabutur y={0} r={0.95} l={15} korn={26} /></group>
    <OpinFruma x={0} y={-1.35} w={9.2} h={5} a="#8a5a68" b="#4c2a44" himna="#d9a0a8" />{[-8.3, 8.3].map((x) => <OpinFruma key={x} x={x} y={-1.35} w={6.8} h={5} a="#8a5a68" b="#4c2a44" himna="#c98f9c" />)}
    <Kjarni p={[KJ[0], KJ[1], -0.75]} r={0.98} />
    <mesh position={[DEI[0], DEI[1], -0.45]} material={ens} raycast={() => null}><icosahedronGeometry args={[0.55, 5]} /></mesh>
    {HVB.map((p, i) => <group key={i} position={p} rotation={[0, 0, [1.3, 1.75, 0.35, 1.2][i]]}><mesh material={hv} raycast={() => null}><capsuleGeometry args={[0.36, 0.95, 14, 32]} /></mesh></group>)}
    {/* Sameindin sjálf og joðatómin á henni */}
    <Agnir n={46} litur="#a9d43a" ljos={0.2} f={(i, t, o) => { const u = stad(i, t, v); if (u < 0) return false; o.position.copy(v); o.scale.setScalar(til(u)) }}><capsuleGeometry args={[0.085, 0.16, 8, 14]} /></Agnir>
    <Agnir n={184} litur="#9a5cff" ljos={0.3} r={0.068} f={(i, t, o) => {
      const h = i >> 2, j = i & 3, u = stad(h, t, v); if (u < 0) return false; const s = til(u); o.position.set(v.x + JOD[j][0] * s, v.y + JOD[j][1] * s, v.z + 0.02); o.scale.setScalar(s)
      if (j === 3 && u > 0.46) { const k = mjuk(0.46, 0.72, u); o.position.set(DEI[0] - 0.13 - k * 1.5, DEI[1] + 0.1 + k * 0.5, 0.4); o.scale.setScalar(s * (1 - mjuk(0.55, 0.72, u))) }
    }} />
    {/* Varmi frá hvatberunum */}
    <Agnir n={90} litur="#ffb04a" ljos={1} r={0.05} f={(i, t, o) => { if (slembi(i, 6) > 0.1 + 0.9 * mjuk(0.4, 1, L.current)) return false; const p = HVB[i % 4], u = (slembi(i) + t * 0.22) % 1; o.position.set(p[0] + (slembi(i, 1) - 0.5) * 1.3 + 0.12 * Math.sin(t * 2 + i), p[1] + 0.2 + u * 1.5, p[2] + 0.5); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 3)) }} />
    <Merki position={[-3.2, 3.35, 0]} texti={lyf ? 'T4 úr töflunni' : 'Lítið af T4 í blóðinu'} flokkur={lyf ? 'fremst' : ''} /><Merki position={[-1.7, -1.2, 0.2]} texti="T4 verður T3" flokkur="daufur" /><Merki position={[KJ[0] + 0.7, KJ[1] + 0.6, 0]} hlid={50} texti="Kjarni" flokkur="lina" /><Merki position={[-0.9, -3.55, 0.3]} texti={lyf ? 'Hvatberar á fullu' : 'Hvatberar hægja á sér'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Lifrin smíðar nýjan glúkósa ---------- */
const SMID: P3[] = [[0.2, -1.15, 0.1], [1.7, -1.9, 0.1], [-1.1, -2.1, 0.1]], GLYK: P3 = [-3.1, -1.75, -0.4], SMHV: P3[] = [[0.95, -3.05, -0.45], [2.95, -0.75, -0.6], [-1.6, -0.45, -0.7]]
/** Tvær litlar sameindir koma úr blóðinu, sameinast í glúkósa og hann fer út aftur. Glýkógen losar líka glúkósa og lyfið breytir því ekki. */
function Nysykur({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 0.6), ens = useVef({ a: '#c9a04a', b: '#7a5a1e', tid: 3, hryf: 0.04 }), hv = useVef({ a: '#e08a4a', b: '#9a4a2a', tid: 4, hryf: 0.03 })
  const sex = useMemo(() => { const g = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 6); g.rotateX(Math.PI / 2); return g }, []), lagt = useMemo(() => new THREE.IcosahedronGeometry(0.5, 5), [])
  const glyk = useMemo(() => Array.from({ length: 70 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 70, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r * 0.72, y * 0.72, Math.sin(a) * r * 0.72] as P3 }), [])
  const gegn = (i: number) => slembi(i, 6) < L.current * 0.72                    // smíðin sem lyfið stöðvar
  return <group position={[0.7, 0.15, 0]}>
    <group position={[0, 2.55, -0.6]}><Aedabutur y={0} r={0.95} l={15} korn={22} /></group>
    <OpinFruma x={0} y={-1.35} w={9.2} h={5} a="#a5543f" b="#6a2a26" himna="#e09a76" />{[-8.3, 8.3].map((x) => <OpinFruma key={x} x={x} y={-1.35} w={6.8} h={5} a="#a5543f" b="#6a2a26" himna="#d98a68" />)}
    <Kjarni p={[3.3, -2.65, -0.85]} r={0.72} />
    {SMID.map((p, i) => <mesh key={i} geometry={lagt} material={ens} position={[p[0], p[1], -0.45]} rotation={[i, i * 2, 0]} scale={0.95} raycast={() => null} />)}
    {SMHV.map((p, i) => <mesh key={i} position={p} rotation={[0, 0, [1.4, 0.5, 1.2][i]]} material={hv} raycast={() => null}><capsuleGeometry args={[0.3, 0.8, 14, 30]} /></mesh>)}
    {/* Glýkógen: kúla úr glúkósa */}
    <Agnir n={70} litur="#f0d49a" ljos={0.05} f={(i, _t, o) => { const p = glyk[i]; o.position.set(GLYK[0] + p[0], GLYK[1] + p[1], GLYK[2] + p[2]); o.rotation.set(p[1], p[0], i) }}><primitive object={sex} attach="geometry" /></Agnir>
    <Agnir n={9} litur="#f4f7ff" ljos={0.15} f={(i, t, o) => { const u = (i / 9 + t * 0.08) % 1; o.position.set(GLYK[0] + 0.3 * Math.sin(i * 2) + u * 0.5, lerp(GLYK[1] + 0.6, 2.7, mjuk(0, 0.8, u)), 0.35); o.rotation.set(0, t + i, i); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><primitive object={sex} attach="geometry" /></Agnir>
    {/* Mjólkursýra og glýseról, tvær og tvær saman */}
    <Agnir n={56} litur="#ff9ac0" ljos={0.4} f={(i, t, o) => {
      const h = i >> 1, s = i & 1 ? 1 : -1, stopp = gegn(h), e = SMID[h % 3], u = (slembi(h) + t * 0.08) % 1; if (!stopp && u > 0.56) return false
      const k = stopp ? 0.6 * mjuk(0.05, 0.45, u) : mjuk(0.05, 0.52, u), x0 = e[0] + 1.2 + (slembi(h, 1) - 0.4) * 3, d = 0.28 * (1 - mjuk(0.4, 0.55, u) * (stopp ? 0 : 0.8))
      o.position.set(lerp(x0, e[0], k) + s * d + 0.06 * Math.sin(t * 1.6 + i), lerp(2.55, e[1], k) + 0.06 * Math.cos(t * 1.9 + i), 0.3); o.rotation.set(0, 0, i + t); o.scale.setScalar(Math.min(1, u * 9, stopp ? (1 - u) * 8 : 1))
    }}><capsuleGeometry args={[0.065, 0.13, 6, 12]} /></Agnir>
    {/* Nýr glúkósi út í blóðið */}
    <Agnir n={28} litur="#f4f7ff" ljos={0.2} f={(i, t, o) => { const u = (slembi(i) + t * 0.08) % 1; if (gegn(i) || u < 0.54) return false; const e = SMID[i % 3], k = mjuk(0.56, 0.95, u); o.position.set(e[0] - k * (0.6 + slembi(i, 2)), lerp(e[1], 2.6, k), 0.4); o.rotation.set(0, t * 1.5 + i, i); o.scale.setScalar(1.15 * Math.min(1, (u - 0.54) * 14, (1 - u) * 12)) }}><primitive object={sex} attach="geometry" /></Agnir>
    {/* Glúkósi í blóðinu */}
    <Agnir n={60} litur="#f4f7ff" ljos={0.12} f={(i, t, o) => { if (slembi(i, 7) < L.current * 0.5) return false; const u = (slembi(i) + t * 0.035) % 1; o.position.set((u - 0.5) * 14, 2.55 + (slembi(i, 2) - 0.5) * 1.25, 0.35); o.rotation.set(0, t + i, i); o.scale.setScalar(0.85 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={sex} attach="geometry" /></Agnir>
    {/* Lyfið kemur úr blóðinu og safnast við hvatbera */}
    <Agnir n={34} litur="#5fd0ff" ljos={0.8} f={(i, t, o) => {
      if (L.current < 0.04) return false; const h = SMHV[i % 3], a = slembi(i, 1) * 6.28
      if (i < 18) { const k = mjuk(0.4, 1, L.current); if (k < 0.02) return false; o.position.set(h[0] + Math.cos(a) * 0.55 + 0.05 * Math.sin(t + i), h[1] + Math.sin(a) * 0.4, 0.15); o.rotation.set(0, 0, a); o.scale.setScalar(k); return }
      const u = (slembi(i) + t * 0.09) % 1, k = mjuk(0.05, 1, u); o.position.set(lerp(h[0] + (slembi(i, 2) - 0.5) * 3, h[0], k), lerp(2.7, h[1], k), 0.4); o.rotation.set(0, 0, i + t); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 8) * Math.min(1, L.current * 2))
    }}><capsuleGeometry args={[0.065, 0.15, 6, 12]} /></Agnir>
    <Merki position={[-3.2, 3.35, 0]} texti={lyf ? 'Minni sykur í blóðinu' : 'Mikill sykur í blóðinu'} flokkur={lyf ? 'fremst' : ''} /><Merki position={[GLYK[0], GLYK[1] - 1.05, 0.2]} texti="Glýkógen" flokkur="daufur" /><Merki position={[SMID[0][0] + 0.35, SMID[0][1], 0.3]} hlid={60} texti={lyf ? 'Hægir á nýmyndun' : 'Nýr glúkósi verður til'} flokkur={lyf ? 'lina fremst' : 'lina'} /><Merki position={[0.95, -3.55, 0.3]} texti="Hvatberi" flokkur="daufur" />
  </group>
}

/* ---------- Betafruma í briseyju ---------- */
const VBETA: P3[] = [-3, -1.8, -0.6, 0.6, 1.8, 3].map((x, i) => [x, 1.02, -0.25 - (i % 2) * 0.35]), BKORN = 40
/** Sykurinn í blóðinu sveiflast. Fruman losar insúlín þegar hann er hár og lyfið magnar þá losun. */
function Beta({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-semaglutid'), L = useMjukt(lyf ? 1 : 0, 0.9), vid = useVef({ a: '#d98a5a', b: '#7a3f22', tid: 2.4, hryf: 0.03 }), hylki = useVef({ a: '#cfe8b0', b: '#5f8a58', tid: 3, hryf: 0.02, gljai: 0.7 }), sykur = useRef(1), t0 = useRef<number | null>(null), [har, setHar] = useState(true), harR = useRef(true)
  useEffect(() => { t0.current = null }, [lyf])          // byrjar alltaf á háum sykri þegar skipt er
  const sex = useMemo(() => { const s = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 6); s.rotateX(Math.PI / 2); return s }, [])
  useFrame(({ clock }) => {
    t0.current ??= clock.elapsedTime; const w = ((clock.elapsedTime - t0.current) % 16) / 16
    sykur.current = w < 0.55 ? 1 - mjuk(0.45, 0.55, w) : mjuk(0.92, 1, w); const h = sykur.current > 0.5; if (h !== harR.current) { harR.current = h; setHar(h) }
  })
  const heim = (i: number): P3 => [-3.6 + (i % 10) * 0.8 + (slembi(i, 1) - 0.5) * 0.45, -0.35 - Math.floor(i / 10) * 0.72 + (slembi(i, 2) - 0.5) * 0.35, -0.5 + slembi(i, 3) * 0.5]
  /** Fasi blöðru i: 0 heima, 1 við himnuna. Aðeins hluti blaðranna fer af stað án lyfs. */
  const fer = (i: number, t: number) => { if (slembi(i, 6) > 0.22 + 0.7 * L.current) return -1; return (slembi(i) + t * 0.16) % 1 }
  return <group position={[0.7, 0.15, 0]}>
    <group position={[0, 2.6, -0.6]}><Aedabutur y={0} r={0.95} l={15} korn={20} /></group>
    <OpinFruma x={0} y={-1.4} w={9.2} h={4.9} a="#7d6a8c" b="#43355a" himna="#d9b6d0" />{[-8.3, 8.3].map((x) => <OpinFruma key={x} x={x} y={-1.4} w={6.8} h={4.9} a="#7d6a8c" b="#43355a" himna="#c2a0ba" />)}
    <Kjarni p={[2.7, -2.6, -0.8]} r={0.85} />
    {VBETA.map((p, i) => <group key={i} position={p} scale={0.2}><mesh geometry={g.mark} material={vid} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#f4c9a8" /></group>)}
    {/* Blöðrur fullar af insúlíni */}
    <Blodrur n={BKORN} e={hylki} f={(i, t, o) => { const h = heim(i), u = fer(i, t), k = u < 0 ? 0 : mjuk(0, 0.45, u) * sykur.current; const x = h[0], y = lerp(h[1], 0.75, k); o.position.set(x + 0.04 * Math.sin(t + i), y + 0.04 * Math.cos(t * 1.2 + i), lerp(h[2], 0.1, k)); o.scale.setScalar(u < 0 ? 1 : u < 0.5 || sykur.current < 0.5 ? 1 : Math.max(0.001, mjuk(0.75, 1, u))) }} />
    {/* Insúlín út í blóðið */}
    <Agnir n={BKORN * 6} litur="#7df09a" ljos={0.7} r={0.07} f={(i, t, o) => { const b = Math.floor(i / 6), u = fer(b, t); if (u < 0.47 || slembi(b, 9) > sykur.current * 1.4) return false; const k = (u - 0.47) / 0.53, h = heim(b); if (sykur.current < 0.35) return false; o.position.set(h[0] + (slembi(i, 1) - 0.5) * (0.3 + k * 2.2) + k * 0.8, lerp(0.8, 2.4 + slembi(i, 2) * 0.7, mjuk(0, 0.7, k)), 0.35); o.scale.setScalar(Math.min(1, k * 8, (1 - k) * 5) * sykur.current) }} />
    {/* Glúkósi í blóðinu */}
    <Agnir n={80} litur="#f4f7ff" ljos={0.12} f={(i, t, o) => { const s = slembi(i, 7) < 0.14 + 0.86 * sykur.current ? 1 : 0; if (!s) return false; const u = (slembi(i) + t * 0.035) % 1; o.position.set((u - 0.5) * 14, 2.6 + (slembi(i, 2) - 0.5) * 1.25, 0.35); o.rotation.set(0, t + i, i); o.scale.setScalar(0.85 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={sex} attach="geometry" /></Agnir>
    {/* Lyfið situr á viðtökunum */}
    <Agnir n={18} litur="#ff7ad0" ljos={0.8} f={(i, t, o) => { if (L.current < 0.03) return false; const p = VBETA[i % 6]; if (i < 6) { const k = mjuk(0, 1, L.current); o.position.set(p[0], lerp(2.6, p[1] + 0.42, k), p[2] + 0.35); o.rotation.set(0, 0, 0.3); o.scale.setScalar(k); return } const u = (slembi(i) + t * 0.05) % 1; o.position.set((u - 0.5) * 14, 2.3 + slembi(i, 2) * 0.7, 0.4); o.rotation.set(0, 0, i + t); o.scale.setScalar(L.current) }}><capsuleGeometry args={[0.07, 0.28, 8, 14]} /></Agnir>
    {/* cAMP undir viðtökunum */}
    <Agnir n={60} litur="#ffe27a" ljos={0.9} f={(i, t, o) => { if (slembi(i, 6) > L.current * 0.95) return false; const p = VBETA[i % 6], u = (slembi(i) + t * 0.2) % 1; o.position.set(p[0] + (slembi(i, 1) - 0.5) * 1.3 * u, 0.55 - u * 1.5, 0.25); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }}><octahedronGeometry args={[0.065, 0]} /></Agnir>
    <Merki position={[-3.2, 3.4, 0]} texti={har ? 'Hár blóðsykur' : 'Lágur blóðsykur'} flokkur={har ? 'fremst' : ''} /><Merki position={[1.4, 1.75, 0.3]} hlid={70} texti={har ? (lyf ? 'Mikið insúlín losnar' : 'Insúlín losnar') : 'Losunin stoppar'} flokkur={har && lyf ? 'lina fremst' : 'lina'} /><Merki position={[-0.6, 0.55, 0.2]} hlid={-120} texti="GLP-1-viðtaki" flokkur="lina daufur" /><Merki position={[-2.4, -3.3, 0.3]} texti="Blöðrur með insúlíni" flokkur="daufur" />
  </group>
}
/** Kúlur með eigið efni, í einni teikningu. */
function Blodrur({ n, e, f }: { n: number; e: THREE.Material; f: (i: number, t: number, o: THREE.Object3D) => void }) {
  const ref = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), t = useRef(0)
  useFrame((_, dt) => { const m = ref.current; if (!m) return; t.current += Math.min(dt, 0.05); for (let i = 0; i < n; i++) { f(i, t.current, o); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true })
  return <instancedMesh ref={ref} args={[undefined, undefined, n]} material={e} frustumCulled={false} raycast={() => null}><sphereGeometry args={[0.24, 28, 20]} /></instancedMesh>
}

/* ---------- Taugamót í mænunni þar sem verkjaboð skiptir um frumu ---------- */
type P2 = [number, number]
/** Holur snúningsbolur með þykkan vegg, opinn að framan. Skurðfletirnir fylgja með. */
function skel(pk: P2[], th: number, op: number) {
  const s = new THREE.CatmullRomCurve3(pk.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(90), inn: THREE.Vector2[] = [], ut: THREE.Vector2[] = []
  s.forEach((p, i) => { const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1; ut.push(new THREE.Vector2(Math.max(0, p.x), p.y)); inn.push(new THREE.Vector2(Math.max(0, p.x + ((b.y - a.y) / l) * th), p.y - ((b.x - a.x) / l) * th)) })
  const form = [...ut, ...inn.reverse()], g = new THREE.LatheGeometry([...form, form[0]], 110, op, Math.PI * 2 - 2 * op), lok = new THREE.ShapeGeometry(new THREE.Shape(form))
  return { g, lok }
}
const OPID = 1.15
const FYRRI: P2[] = [[0, 0.28], [1.1, 0.3], [1.85, 0.5], [2.3, 1.05], [2.15, 1.75], [1.35, 2.4], [0.72, 2.95], [0.55, 3.7], [0.55, 6]]
const SEINNI: P2[] = [[0.6, -7], [0.6, -4.2], [0.85, -3.5], [1.7, -2.75], [2.5, -2.05], [2.75, -1.35], [2.35, -0.78], [1.3, -0.62], [0, -0.6]]
function Skel({ pk, a, b }: { pk: P2[]; a: string; b: string }) {
  const e = useVef({ a, b, tid: 2.2, hryf: 0.012, gljai: 0.5 }), { g, lok } = useMemo(() => skel(pk, 0.13, OPID), [pk])
  useMemo(() => { e.side = THREE.DoubleSide }, [e])
  return <><mesh geometry={g} material={e} raycast={() => null} />{[OPID, -OPID].map((f) => <mesh key={f} geometry={lok} material={e} rotation={[0, f - Math.PI / 2, 0]} raycast={() => null} />)}</>
}
/** Skurðflötur á litlu próteini svo það sjáist ekki holt. */
function Skurdur({ g, litur = '#c4dcf6', ...p }: { g: THREE.BufferGeometry; litur?: string; position?: P3; rotation?: P3; scale?: number }) { return <mesh geometry={g} raycast={() => null} {...p}><meshStandardMaterial color={litur} roughness={0.7} side={THREE.DoubleSide} /></mesh> }
const VM = { hr: 0.24, kg: [-0.72, 0.72], op: [-1.5, 1.5] }, BL = 34
/** Boð kemur niður, kalsíum hleypir boðefni út og næsta fruma tekur við. Morfín lokar göngunum og heldur seinni frumunni niðri. */
function Verkjamot({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-morfin'), L = useMjukt(lyf ? 1 : 0, 1.1), ev = useVef({ a: '#5f8fd0', b: '#27406f', tid: 2.4, hryf: 0.03 }), eb = useVef({ a: '#f0b440', b: '#a8681a', tid: 3, hryf: 0.02, gljai: 0.5 }), ek = useVef({ a: '#4fb58a', b: '#1f5e4c', tid: 3, hryf: 0.02 }), en = useVef({ a: '#d58ac0', b: '#6e2f66', tid: 3, hryf: 0.02 }), eh = useVef({ a: '#e08a4a', b: '#9a4a2a', tid: 4, hryf: 0.03 })
  const gong = useRef<(THREE.Group | null)[]>([]), tt = useRef(0)
  const angi = useMemo(() => ([[[2.5, -1.4, -0.3], [4, -1, -0.8], [5.6, -1.5, -1.2], [8, -0.9, -1.6]], [[-2.5, -1.5, -0.3], [-4, -1.9, -0.8], [-5.8, -1.5, -1.2], [-8.5, -2.2, -1.6]], [[2, -2.4, -0.6], [3.6, -3, -1.1], [5.5, -3, -1.6], [8, -3.8, -2]]] as P3[][]).map((k) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p))), 60, 0.24, 18)), [])
  const ea = useVef({ a: '#8a7ac0', b: '#43366f', tid: 2.2, hryf: 0.02, gljai: 0.4 })
  const w = (t: number) => (t * VM.hr) % 1
  useFrame((_, dt) => { tt.current += Math.min(dt, 0.05); const u = w(tt.current), op = mjuk(0.22, 0.28, u) * (1 - mjuk(0.44, 0.52, u)) * (1 - 0.92 * L.current); gong.current.forEach((o) => { if (o) { o.children[0].position.x = -0.1 - 0.09 * op; o.children[1].position.x = 0.1 + 0.09 * op } }) })
  /** Losnar blaðra i í þessari umferð? */
  const losar = (i: number) => i < 14 && slembi(i, 6) > 0.86 * L.current
  const heim = (i: number): P3 => { if (i < 14) return [-1.35 + (i % 7) * 0.45, 0.78 + Math.floor(i / 7) * 0.36, -0.42 + 0.3 * slembi(i, 2)]; const a = slembi(i, 1) * 6.28, d = Math.sqrt(slembi(i, 3)); return [Math.cos(a) * d * 1.45, 1.75 + Math.sin(a) * d * 0.5, -0.65 + 0.5 * slembi(i, 4)] }
  return <group position={[0.7, 0.1, 0]}>
    <Skel pk={FYRRI} a="#d99a6a" b="#7d4a34" /><Skel pk={SEINNI} a="#8a7ac0" b="#43366f" />
    {angi.map((x, i) => <mesh key={i} geometry={x} material={ea} raycast={() => null} />)}
    <Kjarni p={[-0.5, -2.05, -0.8]} r={0.62} />
    {[[1.25, 1.95, -0.7, 0.9], [0.1, 3.1, -0.15, 0.1]].map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]} rotation={[0, 0, r]} material={eh} raycast={() => null}><capsuleGeometry args={[0.17, 0.5, 14, 26]} /></mesh>)}
    {/* Kalsíumgöng og viðtakar í himnunum */}
    {VM.kg.map((x, i) => <group key={x} position={[x, 0.36, 0.1]} ref={(o) => { gong.current[i] = o }}>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.1, 0, 0]} material={ek} raycast={() => null}><capsuleGeometry args={[0.095, 0.26, 12, 20]} /></mesh>)}</group>)}
    {VM.op.map((x) => <group key={x}><mesh geometry={g.mark} material={ev} position={[x, 0.46, 0.3]} rotation={[0, 0, Math.PI]} scale={0.2} raycast={() => null} /><Skurdur g={g.mark_flotur} position={[x, 0.46, 0.3]} rotation={[0, 0, Math.PI]} scale={0.2} /><mesh geometry={g.mark} material={ev} position={[x, -0.72, 0.32]} scale={0.2} raycast={() => null} /><Skurdur g={g.mark_flotur} position={[x, -0.72, 0.32]} scale={0.2} /></group>)}
    {[-0.75, 0, 0.75].map((x) => <group key={x} position={[x, -0.66, 0.05]}>{[0, 1, 2, 3].map((k) => <mesh key={k} position={[Math.cos(k * 1.57 + 0.78) * 0.11, 0, Math.sin(k * 1.57 + 0.78) * 0.11]} material={en} raycast={() => null}><capsuleGeometry args={[0.075, 0.26, 10, 16]} /></mesh>)}</group>)}
    {/* Boðið: niður fyrri taugina og svo eftir þeirri seinni */}
    <Agnir n={42} litur="#fff3b0" ljos={1.6} f={(i, t, o) => { const u = w(t), k = u / 0.24; if (k > 1.15) return false; const y = 5.6 - k * 4.2 + (slembi(i, 1) - 0.5) * 0.9; if (y < 1.2) return false; const a = slembi(i, 2) * 6.28, r = (y > 2.9 ? 0.32 : 0.32 + (2.9 - y) * 0.55) * Math.sqrt(slembi(i, 3)); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r * 0.6 + 0.1); o.scale.setScalar(0.6 * (1 - mjuk(0.9, 1.15, k))) }} />
    <Agnir n={42} litur="#fff3b0" ljos={1.6} f={(i, t, o) => { const u = w(t), k = (u - 0.6) / 0.36; if (k < 0 || k > 1 || slembi(Math.floor(t * VM.hr), 5) < L.current * 0.8) return false; const y = -1.1 - k * 4.6 + (slembi(i, 1) - 0.5) * 0.9; const a = slembi(i, 2) * 6.28, r = (y < -3.6 ? 0.34 : 0.34 + (y + 3.6) * 0.5) * Math.sqrt(slembi(i, 3)); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r * 0.6 + 0.1); o.scale.setScalar(0.6 * Math.min(1, k * 8)) }} />
    {/* Kalsíum: bíður úti í taugamótunum og fer inn þegar göngin opnast */}
    <Agnir n={40} litur="#7fe0b0" ljos={0.3} r={0.065} f={(i, t, o) => { const x = VM.kg[i % 2], u = w(t), inn = i < 22 && slembi(i, 7) > L.current * 0.92, k = inn ? mjuk(0.24 + slembi(i, 3) * 0.12, 0.42 + slembi(i, 3) * 0.12, u) : 0, hx = x + (slembi(i, 1) - 0.5) * 3, hy = -0.12 + (slembi(i, 2) - 0.5) * 0.3; o.position.set(k > 0 ? lerp(hx, x, mjuk(0, 0.35, k)) + (slembi(i, 4) - 0.5) * 1.1 * mjuk(0.6, 1, k) : hx + 0.05 * Math.sin(t * 2 + i), lerp(hy, 0.75 + slembi(i, 5) * 0.7, mjuk(0.3, 1, k)), 0.22); o.scale.setScalar((1 - mjuk(0.8, 0.95, u) * (inn ? 1 : 0)) * (inn ? mjuk(0, 0.06, u) : 1)) }} />
    {/* Blöðrur með boðefni */}
    <Blodrur n={BL} e={eb} f={(i, t, o) => { const h = heim(i), u = w(t), k = losar(i) ? mjuk(0.34, 0.46, u) : 0; o.position.set(h[0] + 0.03 * Math.sin(t * 1.4 + i), lerp(h[1], 0.46, k) + 0.03 * Math.cos(t * 1.1 + i), h[2] + k * 0.2); o.scale.setScalar(0.62 * (losar(i) ? Math.max(0.001, 1 - mjuk(0.46, 0.52, u) + mjuk(0.8, 0.98, u)) : 1)) }} />
    {/* Boðefnið í taugamótunum */}
    <Agnir n={14 * 8} litur="#ffd24a" ljos={0.9} r={0.055} f={(i, t, o) => { const b = i >> 3, u = w(t); if (!losar(b) || u < 0.47) return false; const k = (u - 0.47) / 0.4; if (k > 1) return false; const h = heim(b); o.position.set(h[0] + (slembi(i, 1) - 0.5) * (0.2 + k * 1.1), lerp(0.24, -0.42, mjuk(0, 0.45, k)) + 0.05 * Math.sin(t * 5 + i), 0.1 + slembi(i, 2) * 0.35); o.scale.setScalar(Math.min(1, k * 9, (1 - k) * 4)) }} />
    {/* Kalíum út úr seinni frumunni */}
    <Agnir n={36} litur="#b98cff" ljos={0.9} r={0.065} f={(i, t, o) => { const x = VM.op[i % 2] * 1.22, u = (slembi(i) + t * 0.16) % 1, fer = slembi(i, 6) < L.current * 0.9; if (!fer) { o.position.set((slembi(i, 1) - 0.5) * 3.6 + 0.06 * Math.sin(t + i), -1.25 - slembi(i, 2) * 0.9, 0.1 + 0.3 * slembi(i, 3)); return } o.position.set(lerp(x * 0.55 + (slembi(i, 1) - 0.5) * 1.2, x, mjuk(0, 0.5, u)) + Math.sign(x) * mjuk(0.55, 1, u) * 0.9, lerp(-1.7, 0, u), 0.25); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {/* Morfínið á viðtökunum */}
    <Agnir n={16} litur="#ff7d5c" ljos={0.9} f={(i, t, o) => { if (L.current < 0.03) return false; if (i < 4) { const x = VM.op[i % 2], ofan = i < 2; o.position.set(x, lerp(-0.13, ofan ? 0.36 : -0.62, mjuk(0, 1, L.current)), 0.46); o.rotation.set(0, 0, 0.5 + i); o.scale.setScalar(1.1 * L.current); return } const s = i % 2 ? 1 : -1, u = (slembi(i) + t * 0.07) % 1; o.position.set(s * lerp(6.5, 1.2, u), 0.35 + (slembi(i, 2) - 0.5) * lerp(2, 0.3, u) * 0.9 - 0.45 * u, 0.4); o.rotation.set(0, 0, i + t); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current) }}><capsuleGeometry args={[0.075, 0.13, 8, 14]} /></Agnir>
    <Merki position={[0.55, 3.5, 0.2]} hlid={70} texti="Verkjaboð frá meiðslinu" flokkur="lina" /><Merki position={[1.95, 1.7, 0.4]} hlid={60} texti="Taugaendi í mænu" flokkur="lina daufur" /><Merki position={[-1.5, 0.45, 0.3]} hlid={-70} texti={lyf ? 'Morfín á viðtaka' : 'Ópíóíðviðtaki'} flokkur={lyf ? 'lina fremst' : 'lina daufur'} /><Merki position={[2.3, -2.3, 0.4]} hlid={60} texti={lyf ? 'Fá boð til heilans' : 'Boðið fer upp til heilans'} flokkur={lyf ? 'lina fremst' : 'lina'} />
  </group>
}

/* ---------- Hjartað með og án betablokka ---------- */
const HJH: Record<string, [string, string]> = { sleglaveggur: ['#c0453f', '#7a1f24'], vgattveggur: ['#c4605a', '#802c30'], hgattveggur: ['#b8584f', '#742a2c'], osaed: ['#e0564e', '#96282a'], lungnastofn: ['#5a78c8', '#2f4488'], lungnaslagaedar: ['#5a78c8', '#2f4488'], lungnablaaedar: ['#d8605a', '#8e2c2e'], efriholaed: ['#5570c0', '#2c4080'], nedriholaed: ['#5570c0', '#2c4080'], vkransaed: ['#ff7a62', '#b03a30'], hkransaed: ['#ff7a62', '#b03a30'], hjartablaaedar: ['#6a86d8', '#3a5098'] }
const SLEG = new Set(['sleglaveggur', 'vkransaed', 'hkransaed', 'hjartablaaedar'])
const HK = 4.3, HNU: P3 = [-0.36 * HK, 0.4 * HK, 0.5]
/** Staðir viðtaka á yfirborði hjartans. */
const HVID: P3[] = [[-1.75, 1.55, 0.75], [-1.3, 2, 0.7], [-0.55, -0.5, 2.05], [0.45, -1.15, 2.15], [1.25, -0.35, 1.95], [0.25, 0.1, 2.05], [1.35, -1.6, 1.8]]
function Hjartahluti({ g, n, s }: { g: THREE.BufferGeometry; n: string; s: React.RefObject<{ sl: number; ga: number }> }) {
  const e = useVef({ a: HJH[n][0], b: HJH[n][1], tid: 7, hryf: 0.012, gljai: 0.55 }), m = useRef<THREE.Mesh>(null)
  useFrame(() => { const o = m.current; if (!o) return; const k = SLEG.has(n) ? s.current.sl : /gatt/.test(n) ? s.current.ga : -0.35 * s.current.sl; o.scale.set(1 - k, 1 - k * 0.8, 1 - k) })
  return <mesh ref={m} geometry={g} material={e} raycast={() => null} />
}
const RITN = 260
function Slattur({ lyf }: { lyf: boolean }) {
  const g = useNet('hjarta'), gv = useNet('mark-metoprolol'), L = useMjukt(lyf ? 1 : 0, 0.7), ev = useVef({ a: '#f0a0a8', b: '#8a3440', tid: 2.4, hryf: 0.03 }), en = useVef({ a: '#e8c878', b: '#a07a34', tid: 3, hryf: 0.02, gljai: 0.5 })
  const s = useRef({ sl: 0, ga: 0 }), fasi = useRef(0), saga = useRef(new Float32Array(RITN)), safn = useRef(0), hn = useRef<THREE.Mesh>(null), glo = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffe27a', toneMapped: false }), [])
  const taug = useMemo(() => ([[[5.5, 4.2, -1.2], [2.6, 4, 0.4], [0, 3.5, 0.9], [-1.2, 2.7, 0.95], [-1.55, 2.05, 0.85]], [[5.5, 3.8, -1.2], [3.2, 2.7, 0.6], [2.2, 1.2, 1.25], [1.6, 0.3, 1.55], [1.1, -0.15, 1.65]], [[2.2, 1.2, 1.25], [1.4, 0.7, 1.7], [0.7, 0.45, 1.85], [0.3, 0.3, 1.8]]] as P3[][]).map((k) => { const c = new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p))); return { c, g: new THREE.TubeGeometry(c, 70, 0.055, 14) } }), [])
  const bol = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), hr = lerp(1.95, 1.05, L.current); fasi.current = (fasi.current + dt * hr) % 1; const u = fasi.current, afl = lerp(0.085, 0.05, L.current)
    // Hvíldin milli slaga lengist þegar hægir á. Slátturinn sjálfur tekur svipaðan tíma.
    const q = (u / hr) * 1.5; s.current.ga = 0.06 * bol(q, 0.1, 0.05); s.current.sl = afl * (mjuk(0.17, 0.27, q) - mjuk(0.38, 0.55, q))
    glo.color.set('#ffe27a').multiplyScalar(0.7 + 2.2 * bol(q, 0.03, 0.035)); hn.current?.scale.setScalar(1 + 0.6 * bol(q, 0.03, 0.05))
    safn.current += dt; while (safn.current > 1 / 60) { safn.current -= 1 / 60; const S = saga.current; S.copyWithin(0, 1); S[RITN - 1] = 0.1 * bol(q, 0.08, 0.025) - 0.12 * bol(q, 0.165, 0.009) + (0.75 + 0.12 * (1 - L.current)) * bol(q, 0.185, 0.011) - 0.2 * bol(q, 0.207, 0.011) + 0.2 * bol(q, 0.4, 0.045) }
  })
  return <group position={[0.8, 0.35, 0]}>
    <group rotation={[0.05, -0.1, 0]}>
      <group scale={HK}>{Object.keys(HJH).filter((n) => g[n]).map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={s} />)}</group>
      {taug.map((x, i) => <mesh key={i} geometry={x.g} material={en} raycast={() => null} />)}
      <mesh ref={hn} position={[HNU[0], HNU[1], 0.62]} material={glo} raycast={() => null}><sphereGeometry args={[0.13, 28, 20]} /></mesh>
      {HVID.map((p, i) => <group key={i} position={p} scale={0.15}><mesh geometry={gv.mark} material={ev} raycast={() => null} /><Skurdur g={gv.mark_flotur} litur="#f4c4c8" /></group>)}
      {/* Noradrenalín úr taugaendunum */}
      <Agnir n={66} litur="#ffb14a" ljos={0.9} r={0.06} f={(i, t, o) => {
        const v = HVID[i % HVID.length], c = taug[v[1] > 1 ? 0 : i % 2 ? 1 : 2].c, u = (slembi(i) + t * 0.2) % 1, k = mjuk(0.05, 0.6, u), stopp = L.current > slembi(i, 6), a = c.getPoint(1)
        o.position.set(lerp(a.x, v[0], stopp ? 0.8 * k : k), lerp(a.y, v[1] + 0.25, stopp ? 0.8 * k : k), Math.max(a.z, v[2]) + 0.25 + 0.3 * Math.sin(Math.PI * k)); if (stopp) { const w = mjuk(0.6, 1, u); o.position.x += (slembi(i, 1) - 0.5) * 1.8 * w; o.position.y += (slembi(i, 2) - 0.2) * 1.2 * w; o.position.z += 0.6 * w }
        o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6))
      }} />
      {/* Lyfið á viðtökunum og á leið þangað */}
      <Agnir n={HVID.length + 12} litur="#5ff0c8" ljos={0.8} f={(i, t, o) => { if (L.current < 0.03) return false; const v = HVID[i % HVID.length]; if (i < HVID.length) { o.position.set(v[0], v[1] + 0.14, v[2] + 0.2); o.rotation.set(0, 0, 0.5 + i); o.scale.setScalar(1.15 * L.current); return } const u = (slembi(i) + t * 0.12) % 1; o.position.set(lerp(v[0] + (slembi(i, 1) - 0.5) * 3, v[0], u), lerp(v[1] - 1.5 + slembi(i, 2) * 3, v[1], u), v[2] + 0.4 + 0.9 * (1 - u)); o.rotation.set(0, 0, i + t); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current) }}><capsuleGeometry args={[0.06, 0.13, 8, 14]} /></Agnir>
    </group>
    {/* Hjartalínurit */}
    <Agnir n={RITN - 1} litur="#ffd9cf" ljos={1.1} f={(i, _t, o) => { const br = 8.2 / RITN, y0 = saga.current[i] * 0.95, dy = saga.current[i + 1] * 0.95 - y0, k = Math.min(1, i / 90); o.position.set(-4.1 + (i + 0.5) * br, -3.1 + y0 + dy / 2, 1.2); o.rotation.set(0, 0, Math.atan2(dy, br) - Math.PI / 2); o.scale.set(k, Math.hypot(br, dy) + 0.02, k) }}><cylinderGeometry args={[0.026, 0.026, 1, 8]} /></Agnir>
    <Merki position={[HNU[0] - 0.1, HNU[1], 0.7]} hlid={-80} texti="Sínushnútur" flokkur="lina" /><Merki position={[2.4, 1.6, 1.1]} hlid={60} texti="Semjutaug" flokkur="lina daufur" /><Merki position={[1.35, -0.35, 2.1]} hlid={80} texti={lyf ? 'Lyfið situr í β1-viðtaka' : 'β1-viðtaki'} flokkur={lyf ? 'lina fremst' : 'lina'} /><Merki position={[-2.6, -2.35, 1.2]} texti={lyf ? 'Hægari púls' : 'Hraður púls'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Háræð í lungum: ACE klippir angíótensín I ---------- */
const HAR = 2.15, HAO = Math.PI * 0.29
const ACEP: { p: P3; r: number }[] = [[-2.9, -1], [-1.35, 1], [0.35, -1], [1.95, 1], [3.6, -1]].map(([x, s]) => ({ p: [x, s * 1.42, -0.15], r: s > 0 ? Math.PI : 0 }))
/** Perlufesti úr amínósýrum. Perla númer fra til og með til í keðju af lengdinni n. */
const festi = (n: number, fra: number, til: number) => mergeGeometries(Array.from({ length: til - fra + 1 }, (_, k) => new THREE.SphereGeometry(0.088, 12, 9).translate((fra + k - (n + 1) / 2) * 0.135, 0.055 * Math.sin((fra + k) * 1.25), 0.04 * Math.cos((fra + k) * 1.25))))
function Acelungu({ lyf }: { lyf: boolean }) {
  const ga = useNet('mark-lisinopril'), L = useMjukt(lyf ? 1 : 0, 0.9), ev = useVef({ a: '#8fb8d8', b: '#34587c', tid: 2.4, hryf: 0.03 }), vg = useVef({ a: '#dd8d86', b: '#8a3f44', tid: 2, hryf: 0.02, gljai: 0.5, tvihlida: true }), lo = useVef({ a: '#e9b3ab', b: '#9a5a5c', tid: 1.6, hryf: 0.02, gljai: 0.3, tvihlida: true })
  const V = useMemo(() => ACEP.map(({ p, r }) => { const s = r ? -1 : 1; return new THREE.Vector3(p[0] - 0.154 * 0.3 * s, p[1] - 0.168 * 0.3 * s, p[2] + 0.42) }), [])
  const h = useMemo(() => { const s = new THREE.Shape(); s.absarc(0, 0, HAR + 0.16, HAO, 2 * Math.PI - HAO, false); s.absarc(0, 0, HAR, 2 * Math.PI - HAO, HAO, true); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 17, bevelEnabled: false, curveSegments: 60, steps: 50 }); g.translate(0, 0, -8.5); g.rotateY(-Math.PI / 2); return g }, [])
  const f = useMemo(() => ({ bol: festi(10, 1, 8), hali: festi(10, 9, 10), bra: festi(9, 1, 7), brh: festi(9, 8, 9) }), []), a = useMemo(() => new THREE.Vector3(), [])
  /** Leið inn um háræðina, að ensíminu og út hinum megin. Skilar hvort keðjan var klippt. */
  const leid = (i: number, t: number, o: THREE.Object3D, fr: number) => {
    const u = (slembi(i, fr) + t * 0.062) % 1, v = V[(i * 3 + fr) % V.length], laus = slembi(i, fr + 6) < L.current * 0.93, k1 = mjuk(0.02, 0.46, u), k2 = mjuk(0.55, 1, u), y0 = (slembi(i, fr + 1) - 0.5) * 2.4, y1 = (slembi(i, fr + 2) - 0.5) * 2.6
    a.copy(v); if (laus) { a.y *= 0.25 + 0.25 * slembi(i, fr + 3); a.z += 0.25 }
    o.position.set(lerp(lerp(-8.4, a.x, k1), 8.4, k2), lerp(lerp(y0, a.y, k1), y1, k2) + 0.07 * Math.sin(t * 1.6 + i), lerp(lerp(0.5, a.z, k1), 0.7, k2))
    o.rotation.set(0.4 * Math.sin(t + i), 0, lerp(0.6 * Math.sin(i * 2 + t * 0.5), 0.15, k1 * (1 - k2))); return { u, klippt: !laus && u > 0.5, w: mjuk(0.5, 0.78, u) }
  }
  return <group position={[0.7, 0, 0]}>
    <mesh geometry={h} material={vg} raycast={() => null} />
    {[[-3.4, 4.9, -1.4], [1.3, 5.1, -1.7], [5.6, 4.8, -1.3], [-1.3, -5, -1.6], [3.6, -4.9, -1.3]].map((p, i) => <mesh key={i} position={p as P3} material={lo} raycast={() => null}><sphereGeometry args={[2.42, 48, 32]} /></mesh>)}
    <Agnir n={16} litur="#8d5a9c" ljos={0.12} f={(i, _t, o) => { const e = i % 2 ? 1 : -1, x = -7 + i * 0.95; o.position.set(x, e * Math.sin(HAO) * (HAR + 0.02), Math.cos(HAO) * (HAR + 0.02)); o.rotation.set(e * -(Math.PI / 2 - HAO), 0, 0); o.scale.set(0.42, 0.15, 0.2) }}><sphereGeometry args={[1, 24, 16]} /></Agnir>
    <Agnir n={26} litur="#c92a32" ljos={0.12} f={(i, t, o) => { const u = (slembi(i) + t * (0.035 + 0.02 * slembi(i, 4))) % 1; o.position.set((u - 0.5) * 16, (slembi(i, 1) - 0.5) * 2.2, -0.75 - slembi(i, 2) * 0.7); o.rotation.set(t * 0.5 + i, i * 2, 0); o.scale.set(0.42, 0.16, 0.42) }}><sphereGeometry args={[1, 22, 14]} /></Agnir>
    {ACEP.map(({ p, r }, i) => <group key={i} position={p} rotation={[0, 0, r]} scale={0.3}><mesh geometry={ga.mark} material={ev} raycast={() => null} /><Skurdur g={ga.mark_flotur} litur="#b4cce0" /></group>)}
    <Agnir n={46} litur="#b9a7ff" ljos={0.55} f={(i, t, o) => { const s = leid(i, t, o, 1); if (s.klippt) return false }}><primitive object={f.bol} attach="geometry" /></Agnir>
    <Agnir n={46} litur="#ff5f92" ljos={0.7} f={(i, t, o) => { const s = leid(i, t, o, 1); if (!s.klippt) return false }}><primitive object={f.bol} attach="geometry" /></Agnir>
    <Agnir n={46} litur="#b9a7ff" ljos={0.55} f={(i, t, o) => { const s = leid(i, t, o, 1); if (s.klippt) { o.position.x += 0.5 * s.w; o.position.y -= Math.sign(o.position.y) * 0.8 * s.w; o.position.z += 0.5 * s.w; o.rotation.z += 2 * s.w; o.scale.setScalar(1 - mjuk(0.6, 1, s.w)) } }}><primitive object={f.hali} attach="geometry" /></Agnir>
    <Agnir n={22} litur="#ffb14a" ljos={0.6} f={(i, t, o) => { const s = leid(i, t, o, 11); if (s.klippt) o.scale.setScalar(1 - mjuk(0.35, 1, s.w)) }}><primitive object={f.bra} attach="geometry" /></Agnir>
    <Agnir n={22} litur="#ffb14a" ljos={0.6} f={(i, t, o) => { const s = leid(i, t, o, 11); if (s.klippt) { o.position.x += 0.6 * s.w; o.position.z += 0.4 * s.w; o.rotation.z -= 2 * s.w; o.scale.setScalar(1 - mjuk(0.35, 1, s.w)) } }}><primitive object={f.brh} attach="geometry" /></Agnir>
    <Agnir n={V.length + 16} litur="#58d0ff" ljos={0.9} f={(i, t, o) => { const k = L.current; if (k < 0.03) return false
      if (i < V.length) { const v = V[i]; o.position.set(lerp(v.x - 2.5, v.x, mjuk(0, 1, k)), lerp(0, v.y, mjuk(0.2, 1, k)), lerp(1.4, v.z + 0.02, k)); o.rotation.set(0, 0, 0.9 + i); o.scale.setScalar(Math.min(1, k * 4)); return }
      const u = (slembi(i) + t * 0.05) % 1; o.position.set((u - 0.5) * 16, (slembi(i, 1) - 0.5) * 2.4, 0.9); o.rotation.set(0, 0, i + t * 0.6); o.scale.setScalar(k * 0.85) }}><capsuleGeometry args={[0.085, 0.2, 8, 14]} /></Agnir>
    <Merki position={[-1.35, 1.2, 0.5]} hlid={-60} texti={lyf ? 'Lyfið situr í ACE' : 'ACE klippir'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[3.4, 0.35, 1.3]} texti={lyf ? 'Lítið angíótensín II verður til' : 'Angíótensín II'} flokkur="fremst" />
    <Merki position={[1.3, 3.5, 0.4]} texti="Lungnablaðra" flokkur="daufur" /><Merki position={[4.1, -Math.sin(HAO) * HAR, Math.cos(HAO) * HAR]} hlid={150} texti="Æðaþel" flokkur="lina daufur" />
  </group>
}

/* ---------- Spegilmyndir sítalóprams ---------- */
type SpAtom = [string, number, number, number]
const SPEG = (SPEGGOGN as unknown as { speg: { S: SpAtom[]; b: [number, number][]; M: number[][]; t: P3 } }).speg
const HETE: Record<string, string> = { N: '#5a8cff', O: '#ff4a4a', F: '#6be06b' }
/** Kúlur og stafir. ofug speglar hnitin um lóðréttan flöt. */
function Handmynd({ ofug, litur }: { ofug?: boolean; litur: string }) {
  const p = useMemo(() => SPEG.S.map((a) => new THREE.Vector3(ofug ? -a[1] : a[1], a[2], a[3])), [ofug]), s = useMemo(() => SPEG.b.map(([i, j]) => ({ m: p[i].clone().add(p[j]).multiplyScalar(0.5), l: p[i].distanceTo(p[j]), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), p[j].clone().sub(p[i]).normalize()) })), [p]), c = useMemo(() => SPEG.S.map((a) => new THREE.Color(HETE[a[0]] ?? litur)), [litur])
  return <><Agnir n={p.length} litur="#fff" lita={(i, o) => { o.copy(c[i]) }} f={(i, _t, o) => { o.position.copy(p[i]) }}><sphereGeometry args={[0.42, 28, 20]} /></Agnir><Agnir n={s.length} litur={litur} ljos={0.15} f={(i, _t, o) => { o.position.copy(s[i].m); o.quaternion.copy(s[i].q); o.scale.set(1, s[i].l, 1) }}><cylinderGeometry args={[0.17, 0.17, 1, 14]} /></Agnir></>
}
/** Fyrst standa myndirnar hvor sínum megin við spegil. Svo er önnur lögð ofan á hina og aðeins hringirnir passa. */
function Spegill({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 1.1), gs = useRef<THREE.Group>(null), gr = useRef<THREE.Group>(null), gl = useRef<THREE.Mesh>(null), tt = useRef(0)
  const M = useMemo(() => { const m = SPEG.M; return { q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().set(m[0][0], m[1][0], m[2][0], 0, m[0][1], m[1][1], m[2][1], 0, m[0][2], m[1][2], m[2][2], 0, 0, 0, 0, 1)), t: new THREE.Vector3(...SPEG.t) } }, [])
  const w = useMemo(() => ({ a: new THREE.Quaternion(), b: new THREE.Quaternion(), y: new THREE.Vector3(0, 1, 0), v: new THREE.Vector3() }), [])
  useFrame((_, dt) => {
    tt.current += Math.min(dt, 0.05); const k = L.current, u = mjuk(0, 1, k), h = 0.55 * Math.sin(tt.current * 0.5) + 0.35, bil = 6.7 * (1 - u), s = gs.current, r = gr.current
    if (!s || !r) return
    // Til hliðar snúast þær eins og alvöru spegilmynd, hvor í sína áttina. Saman snúast þær sem ein heild.
    w.a.setFromAxisAngle(w.y, h); s.quaternion.copy(w.a); s.position.set(-bil, 0, 0)
    w.b.setFromAxisAngle(w.y, -h); w.a.multiply(M.q); r.quaternion.slerpQuaternions(w.b, w.a, u)
    w.v.copy(M.t).applyAxisAngle(w.y, h).multiplyScalar(u); r.position.set(bil + w.v.x, w.v.y, w.v.z)
    if (gl.current) { const m = gl.current.material as THREE.MeshPhysicalMaterial; m.opacity = 0.2 * (1 - mjuk(0, 0.5, k)); gl.current.visible = m.opacity > 0.01 }
  })
  return <group position={[0.75, 0.15, 0]} scale={0.41}>
    <group ref={gs}><Handmynd litur="#8fb8ff" /></group><group ref={gr}><Handmynd ofug litur="#ff9d5c" /></group>
    <mesh ref={gl} raycast={() => null} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[9, 12]} /><meshPhysicalMaterial color="#cfe6ff" transparent opacity={0.2} roughness={0.05} metalness={0.2} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    {lyf ? <Merki position={[0, 6, 0]} texti="Hringirnir falla saman, armarnir ekki" flokkur="fremst" /> : <><Merki position={[-6.4, 5.9, 0]} texti="S-mynd: escítalópram" flokkur="fremst" /><Merki position={[6.4, 5.9, 0]} texti="R-mynd" /><Merki position={[0, -6.4, 0]} texti="Spegill" flokkur="daufur" /></>}
  </group>
}

/* ---------- Ofnæmi í nefslímhúð ---------- */
const NAE = -2.05, NAR = 1.12, NAO = Math.PI * 0.27, NAW = 1.75, NEFM: P3 = [-2.7, 0.62, 0.1], NEFMR = 1.0
const NEFV: P3[] = [-1.75, 0, 1.75, 3.5].map((x) => [x, NAE + NAR + 0.22, 0.15]), NEFT: P3[] = [[2.75, 1.45, 0.1], [3.5, 1.6, 0.1], [4.2, 1.35, 0.1]]
const GLUFA = [-2.625, -0.875, 0.875, 2.625]
/** Frjókorn með stuttum göddum. */
function korn() { const h: THREE.BufferGeometry[] = [new THREE.IcosahedronGeometry(0.8, 5)], n = 42, u = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(); for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; v.set(Math.cos(a) * r, y, Math.sin(a) * r); h.push(new THREE.ConeGeometry(0.11, 0.3, 10).toNonIndexed().translate(0, 0.9, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(u, v))) } return mergeGeometries(h) }
/** Mastfruma losar histamín. Án lyfs opnast bil milli frumna í æðinni og vökvi lekur út. Með lyfi losnar histamínið áfram en æðin helst þétt. */
function Ofnaemi({ lyf }: { lyf: boolean }) {
  const g = useNet('sjuk'), ga = useNet('mark-loratadin'), mot = useProtein('motefni'), L = useMjukt(lyf ? 1 : 0, 0.8)
  const mh = useVef({ a: '#b48ad0', b: '#6f4a94', tid: 2, hryf: 0.03, gljai: 0.4, tvihlida: true }), mk = useVef({ a: '#5f4aa8', b: '#33246a', tid: 3, hryf: 0.02 }), vg = useVef({ a: '#dd8d86', b: '#8a3f44', tid: 2, hryf: 0.02, gljai: 0.5, tvihlida: true }), vt = useVef({ a: '#8fc7c4', b: '#2f6468', tid: 2.4, hryf: 0.03 }), tg = useVef({ a: '#f0d27a', b: '#a07a2c', tid: 3, hryf: 0.02, gljai: 0.4 })
  const f = useMemo(() => {
    const s = new THREE.Shape(); s.absarc(0, 0, NAR + 0.15, NAO, 2 * Math.PI - NAO, false); s.absarc(0, 0, NAR, 2 * Math.PI - NAO, NAO, true); s.closePath()
    const w = new THREE.ExtrudeGeometry(s, { depth: NAW - 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 48, steps: 8 }); w.translate(0, 0, -(NAW - 0.12) / 2); w.rotateY(-Math.PI / 2)
    const k = (pk: P3[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pk.map((q) => new THREE.Vector3(...q))), 60, r, 14)
    return { w, taug: mergeGeometries([k([[7.5, -0.35, -0.5], [5.8, 0.05, -0.35], [4.6, 0.45, -0.1]], 0.13), ...NEFT.map((q) => k([[4.75, 0.4, -0.12], [lerp(4.6, q[0], 0.45), 0.72, 0], [q[0], q[1] - 0.35, 0.08], q], 0.065)), ...NEFT.map((q) => new THREE.SphereGeometry(0.12, 18, 12).translate(...q))]), fr: korn() }
  }, [])
  const vc = useRef<(THREE.Mesh | null)[]>([]), thekja = useRef<THREE.Group>(null)
  useFrame(() => { const k = L.current; vc.current.forEach((m) => { if (m) m.scale.x = lerp(0.8, 1, k) }); if (thekja.current) thekja.current.position.y = lerp(0.32, 0, k) })
  const fj = (i: number) => slembi(i, 9) < 1 - L.current * 0.94
  return <group position={[0.35, 0, 0]}>
    {/* Þekjan snýr að loftinu */}
    <group ref={thekja}>
      <Agnir n={34} litur="#fff" lita={(i, c) => { c.set(i % 4 === 1 ? '#9fd6a8' : '#d99a94') }} f={(i, _t, o) => { const b = i < 17 ? 0 : 1; o.position.set(-6.1 + (i % 17) * 0.76 + b * 0.36, 2.45 - b * 0.05, -b * 0.75); o.scale.set(1, 1, 1) }}><capsuleGeometry args={[0.36, 0.55, 10, 22]} /></Agnir>
      <Agnir n={240} litur="#f3c9c0" ljos={0.15} f={(i, t, o) => { const x = -6.3 + (i % 80) * 0.158, r = Math.floor(i / 80); o.position.set(x + 0.05 * r, 3.2, 0.12 - r * 0.32); o.rotation.set(0, 0, 0.35 * Math.sin(t * 3.2 - x * 1.6)); o.scale.set(1, 1, 1) }}><cylinderGeometry args={[0.016, 0.022, 0.34, 6]} /></Agnir>
      <Agnir n={4} litur="#f0b030" ljos={0.12} f={(i, t, o) => { o.position.set([-4.3, -3.1, -1.5, 1.2][i], 3.62 + 0.04 * Math.sin(t + i * 2), 0.1 - (i % 2) * 0.3); o.rotation.set(i, t * 0.12 + i, 0); o.scale.setScalar([0.36, 0.3, 0.34, 0.27][i]) }}><primitive object={f.fr} attach="geometry" /></Agnir>
    </group>
    {/* Ofnæmisvaki leysist úr frjókornum og fer niður að mastfrumunni */}
    <Agnir n={26} litur="#ffe066" ljos={0.5} r={0.055} f={(i, t, o) => { const u = (slembi(i) + t * 0.07) % 1, a = 0.35 + slembi(i, 1) * 2.4, x0 = [-4.3, -3.1, -1.5][i % 3]; o.position.set(lerp(x0, NEFM[0] + Math.cos(a) * (NEFMR + 0.32), mjuk(0, 1, u)), lerp(3.4, NEFM[1] + Math.sin(a) * (NEFMR + 0.32), u), 0.35 - 0.1 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <group position={NEFM} scale={NEFMR / 2.72}><mesh geometry={g.mast_opin} material={mh} raycast={() => null} /><mesh geometry={g.mast_kjarni} material={mk} scale={0.92} position={[0, 0, -0.35]} raycast={() => null} /></group>
    <Agnir n={44} litur="#ffb38a" ljos={0.3} r={0.066} f={(i, t, o) => { const a = slembi(i) * 6.283, r = 0.44 + Math.sqrt(slembi(i, 1)) * 0.42, u = (t * 0.1 + slembi(i, 4)) % 1; o.position.set(NEFM[0] + Math.cos(a) * lerp(r, NEFMR * 0.95, mjuk(0.5, 1, u)), NEFM[1] + Math.sin(a) * lerp(r, NEFMR * 0.95, mjuk(0.5, 1, u)), NEFM[2] - 0.02 - slembi(i, 2) * 0.12); o.scale.setScalar(Math.min(1, u * 5) * (1 - mjuk(0.9, 1, u))) }} />
    <Agnir n={18} litur="#7fd0ff" ljos={0.22} f={(i, _t, o) => { const a = (i / 18) * 6.283 + 0.1; o.position.set(NEFM[0] + Math.cos(a) * (NEFMR + 0.13), NEFM[1] + Math.sin(a) * (NEFMR + 0.13), NEFM[2] - 0.02); o.rotation.set(0, 0, a - Math.PI / 2); o.scale.setScalar(0.042) }}><primitive object={mot} attach="geometry" /></Agnir>
    {/* Æðin: hver bútur er ein æðaþelsfruma */}
    {Array.from({ length: 9 }, (_, i) => <group key={i} position={[(i - 4) * NAW, NAE, 0]}><mesh ref={(m) => { vc.current[i] = m }} geometry={f.w} material={vg} raycast={() => null} /></group>)}
    <Agnir n={9} litur="#8d5a9c" ljos={0.12} f={(i, _t, o) => { o.position.set((i - 4) * NAW - 0.2, NAE + 0.1, -NAR + 0.03); o.scale.set(0.34, 0.24, 0.1) }}><sphereGeometry args={[1, 24, 16]} /></Agnir>
    <Agnir n={24} litur="#c92a32" ljos={0.12} f={(i, t, o) => { const u = (slembi(i) + t * (0.04 + 0.02 * slembi(i, 4))) % 1; o.position.set((u - 0.5) * 15, NAE + (slembi(i, 1) - 0.5) * 1.3, -0.35 + (slembi(i, 2) - 0.5) * 0.9); o.rotation.set(t * 0.5 + i, i * 2, 0); o.scale.set(0.3, 0.12, 0.3) }}><sphereGeometry args={[1, 22, 14]} /></Agnir>
    {NEFV.map((p, i) => <group key={i} position={p} scale={0.33}><mesh geometry={ga.mark} material={vt} raycast={() => null} /><Skurdur g={ga.mark_flotur} litur="#bfe2e0" /></group>)}
    {/* Vökvi úr blóðinu kemst út um bilin */}
    <Agnir n={110} litur="#ffe9a8" ljos={0.45} r={0.07} gegn={0.85} f={(i, t, o) => { if (!fj(i)) return false; const u = (slembi(i, 5) + t * 0.09) % 1, x = GLUFA[i % 4], v = mjuk(0.28, 1, u); o.position.set(x + (slembi(i, 6) - 0.5) * (0.12 + 1.7 * v) + 0.05 * Math.sin(t + i), u < 0.28 ? lerp(NAE + 0.2, NAE + NAR + 0.2, u / 0.28) : lerp(NAE + NAR + 0.2, 0.5 + slembi(i, 7) * 1.4, v), lerp(0.1, (slembi(i, 8) - 0.5) * 1.2 + 0.2, v)); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} />
    {/* Histamín */}
    <Agnir n={96} litur="#ff7a4d" ljos={0.8} r={0.062} f={(i, t, o) => {
      const u = (slembi(i, 11) + t * 0.085) % 1, k = i % 8, m = k < 4 ? NEFV[k] : k < 6 ? NEFT[k % 3] : null, s = 6.283 * slembi(i, 12), x0 = NEFM[0] + Math.cos(s) * NEFMR, y0 = NEFM[1] + Math.sin(s) * NEFMR, burt = slembi(i, 13) < L.current
      const x1 = m ? m[0] : lerp(-5.5, 5, slembi(i, 14)), y1 = m ? m[1] + (k < 4 ? 0.13 : 0.12) : lerp(-0.5, 1.6, slembi(i, 15)), q = mjuk(0, 0.6, u), e = burt && m ? mjuk(0.5, 1, u) : 0, st = burt && m ? 0.42 : 0
      o.position.set(lerp(x0, x1, q) + e * (slembi(i, 16) - 0.5) * 2.2 + 0.05 * Math.sin(t * 2 + i), lerp(y0, y1 + st, q) + Math.sin(q * 3.14) * 0.35 + e * 0.8, lerp(0.15, m ? 0.32 : 0.5, q)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    {/* Lyfið kemur með blóðinu og sest í viðtakana */}
    <Agnir n={26} litur="#d4f06a" ljos={0.85} f={(i, t, o) => { const k = L.current; if (k < 0.03) return false
      if (i < 4) { const p = NEFV[i]; o.position.set(p[0], lerp(NAE, p[1] + 0.09, mjuk(0.1, 0.9, k)), lerp(0.5, p[2] + 0.12, k)); o.rotation.set(0, 0, 1.2); o.scale.setScalar(Math.min(1, k * 3)); return }
      if (i < 7) { const p = NEFT[i - 4]; o.position.set(p[0], p[1] + 0.04, p[2] + 0.13); o.rotation.set(0, 0, i); o.scale.setScalar(k); return }
      const u = (slembi(i) + t * 0.05) % 1; o.position.set((u - 0.5) * 15, NAE + (slembi(i, 1) - 0.5) * 1.3, 0.45); o.rotation.set(0, 0, i + t * 0.6); o.scale.setScalar(k * 0.9) }}><capsuleGeometry args={[0.065, 0.13, 8, 14]} /></Agnir>
    <mesh geometry={f.taug} material={tg} raycast={() => null} />
    <Agnir n={9} litur="#ffffff" ljos={1.4} r={0.15} gegn={0.75} f={(i, t, o) => { const u = (t * 0.55 + i / 9) % 1; if (slembi(i + Math.floor(t * 0.55 + i / 9), 21) < L.current * 0.95) return false; const q = NEFT[i % 3], v = Math.min(1, u * 2.2), w = Math.max(0, u * 2.2 - 1) / 1.2; o.position.set(lerp(lerp(q[0], 4.7, v), 7.3, w), lerp(lerp(q[1], 0.42, v), -0.3, w), 0.05 - 0.4 * w); o.scale.setScalar(Math.min(1, u * 6)) }} />
    <Merki position={[NEFM[0] - 0.1, NEFM[1], 0.5]} texti="Mastfruma" flokkur="fremst" /><Merki position={[-1.5, 3.75, 0.2]} hlid={60} texti="Frjókorn" flokkur="lina" />
    <Merki position={[NEFV[1][0], NEFV[1][1] + 0.2, 0.5]} hlid={-150} texti={lyf ? 'Lyfið situr í H1-viðtaka' : 'Histamín á H1-viðtaka'} flokkur="lina fremst" />
    <Merki position={[0.875, NAE - 0.45, 0.6]} texti={lyf ? 'Æðin helst þétt' : 'Bil opnast og vökvi lekur út'} flokkur="fremst" />
    <Merki position={[4.9, 0.42, 0.2]} hlid={60} texti={lyf ? 'Taugin er rólegri' : 'Taugin sendir boð um kláða'} flokkur="lina" />
  </group>
}

/* ---------- Liður með gigt, skorinn langsum ---------- */
const LBN = 64, LPN = 40
/** Hálfur hólkur um x-ásinn með þykkan vegg og skurðflötum að framan. Bólginn (r0) er grunnlögunin en rólegur (r1) er formhvarf. */
function lidhjupur(r0: (s: number) => P2, r1: (s: number) => P2) {
  const bua = (r: (s: number) => P2) => {
    const p: number[] = [], pt = (s: number, k: 0 | 1, a: number) => { const x = (s - 0.5) * 3.9, q = r(s)[k]; p.push(x, Math.cos(a) * q, -Math.sin(a) * q) }
    for (const k of [0, 1] as const) for (let j = 0; j <= LPN; j++) for (let i = 0; i <= LBN; i++) pt(i / LBN, k, (j / LPN) * Math.PI)
    for (const a of [0, Math.PI]) for (const k of [0, 1] as const) for (let i = 0; i <= LBN; i++) pt(i / LBN, k, a)
    return p
  }
  const ix: number[] = [], w = LBN + 1, m = w * (LPN + 1), net = (o: number, n: number, sn: boolean) => { for (let j = 0; j < n; j++) for (let i = 0; i < LBN; i++) { const a = o + j * w + i, b = a + 1, c = a + w, d = c + 1; if (sn) ix.push(a, c, b, b, c, d); else ix.push(a, b, c, b, d, c) } }
  net(0, LPN, false); net(m, LPN, true); net(2 * m, 1, false); net(2 * m + 2 * w, 1, true)
  const gera = (r: (s: number) => P2) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(bua(r), 3)); g.setIndex(ix); g.computeVertexNormals(); return g }
  const g = gera(r0), h = gera(r1); g.morphAttributes.position = [h.attributes.position]; g.morphAttributes.normal = [h.attributes.normal]; return g
}
const LBOGI = (s: number) => Math.sin(Math.PI * s) ** 0.8, LYT0 = (s: number) => 1.32 + 1.42 * LBOGI(s), LYT1 = (s: number) => 1.32 + 0.78 * LBOGI(s)
const LTH0 = (s: number) => 0.05 + (0.62 + 0.1 * Math.sin(s * 34) + 0.05 * Math.sin(s * 71)) * LBOGI(s) ** 0.7, LTH1 = (s: number) => 0.05 + (0.15 + 0.02 * Math.sin(s * 34)) * LBOGI(s) ** 0.7
const LAED = Array.from({ length: 14 }, (_, i) => ({ s: 0.2 + ((i % 7) / 6) * 0.6, e: i < 7 ? 1 : -1 }))
/** Hægri og vinstri beinendi: hálfur snúningsbolur um x-ás. */
const LV: P2[] = [[0.92, -7], [0.92, -4.2], [1, -3], [1.24, -2.1], [1.44, -1.4], [1.36, -0.85], [0.98, -0.42], [0.5, -0.25], [0, -0.2]], LH: P2[] = [[0, 0.24], [0.5, 0.18], [0.98, 0], [1.34, -0.12], [1.42, 0.3], [1.36, 1], [1.12, 2], [0.9, 3], [0.82, 4.2], [0.82, 7]]
function Beinendi({ pk, brjosk }: { pk: P2[]; brjosk: P2[] }) {
  const e = useVef({ a: '#efe2c4', b: '#b79a6c', tid: 2, hryf: 0.015, gljai: 0.3, tvihlida: true }), eb = useVef({ a: '#cfe6f2', b: '#7fa8c4', tid: 1.6, hryf: 0.006, gljai: 0.8, tvihlida: true })
  const f = useMemo(() => { const lina = (q: P2[]) => new THREE.CatmullRomCurve3(q.map(([r, x]) => new THREE.Vector3(r, x, 0)), false, 'centripetal').getPoints(80).map((v) => new THREE.Vector2(Math.max(0, v.x), v.y)), p = lina(pk), h = Math.sign(pk[pk.length - 1][1] + pk[0][1]), q = lina(brjosk), sk = h < 0 ? [...p, new THREE.Vector2(0, -7)] : [...p, new THREE.Vector2(0, 7)]
    const flot = (r: THREE.Vector2[]) => new THREE.ShapeGeometry(new THREE.Shape(r)), t = h < 0 ? 0.13 : -0.13, ut = q.map((v) => new THREE.Vector2(v.x, v.y + t)), br = [...q, ...ut.reverse()]
    return { g: new THREE.LatheGeometry(p, 64, Math.PI / 2, Math.PI), s: flot(sk), b: new THREE.LatheGeometry([...br, br[0]], 64, Math.PI / 2, Math.PI), bs: flot(br) } }, [pk, brjosk])
  const holur = useMemo(() => { const u: P3[] = [], h = Math.sign(pk[0][1] + pk[pk.length - 1][1]); for (let i = 0; i < 320; i++) { const x = h * (0.55 + slembi(i, 31) * 3.6), r = (slembi(i, 32) - 0.5) * 2 * (Math.abs(x) < 2 ? 1.02 : 0.62); u.push([x, r, 0.03 + slembi(i, 33) * 0.045]) } return u }, [pk])
  return <><group rotation={[0, 0, -Math.PI / 2]}>
    <mesh geometry={f.g} material={e} raycast={() => null} /><mesh geometry={f.b} material={eb} raycast={() => null} />
    {[0, Math.PI].map((a) => <group key={a} rotation={[0, a, 0]}><mesh geometry={f.s} material={e} raycast={() => null} /><mesh geometry={f.bs} material={eb} position={[0, 0, 0.004 * (a ? -1 : 1)]} raycast={() => null} /></group>)}</group>
    <Agnir n={320} litur="#9c5c48" ljos={0.05} f={(i, _t, o) => { o.position.set(holur[i][0], holur[i][1], 0.005); o.rotation.z = slembi(i, 34) * 3; o.scale.set(holur[i][2] * 1.5, holur[i][2], 0.02) }}><sphereGeometry args={[1, 14, 10]} /></Agnir></>
}
const LBV: P2[] = [[1.4, -1.05], [1.3, -0.75], [0.98, -0.42], [0.5, -0.25], [0, -0.2]], LBH: P2[] = [[0, 0.24], [0.5, 0.18], [0.98, 0], [1.34, -0.12]]
/** Liðhimnan er þykk og full af hvítum blóðkornum. Með stera hjaðnar bólgan. */
function Lidur({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 0.75), eu = useVef({ a: '#d8c2b0', b: '#8d6f62', tid: 2.4, hryf: 0.03, gljai: 0.3, tvihlida: true }), es = useVef({ a: '#e8645a', b: '#8c2230', tid: 3, hryf: 0.04, gljai: 0.6, tvihlida: true }), mu = useRef<THREE.Mesh>(null), ms = useRef<THREE.Mesh>(null)
  const g = useMemo(() => ({ u: lidhjupur((s) => [LYT0(s) + 0.16, LYT0(s)], (s) => [LYT1(s) + 0.16, LYT1(s)]), s: lidhjupur((s) => [LYT0(s) - 0.005, LYT0(s) - LTH0(s)], (s) => [LYT1(s) - 0.005, LYT1(s) - LTH1(s)]) }), [])
  useFrame(() => { for (const m of [mu.current, ms.current]) if (m?.morphTargetInfluences) m.morphTargetInfluences[0] = L.current; es.color.copy(lit.a).lerp(lit.b, L.current) })
  const lit = useMemo(() => ({ a: new THREE.Color('#e4574f'), b: new THREE.Color('#eaa99c') }), [])
  const R = (s: number, k: number) => lerp(LYT0(s), LYT1(s), L.current) - lerp(LTH0(s), LTH1(s), L.current) * k
  return <group position={[0.75, 0.1, 0]} scale={1.02}>
    <Beinendi pk={LV} brjosk={LBV} /><Beinendi pk={LH} brjosk={LBH} />
    <mesh ref={mu} args={[g.u, eu]} raycast={() => null} /><mesh ref={ms} args={[g.s, es]} raycast={() => null} />
    <Agnir n={14} litur="#c01f2c" ljos={0.2} f={(i, t, o) => { const { s, e } = LAED[i], q = lerp(1, 0.55, L.current) * (1 + 0.05 * Math.sin(t * 4 + i)); o.position.set((s - 0.5) * 3.9, e * R(s, 0.45), 0.02); o.scale.set(q, q, 0.5) }}><torusGeometry args={[0.1, 0.035, 14, 28]} /></Agnir>
    {/* Hvít blóðkorn fara úr æðum liðhimnunnar inn í liðvökvann */}
    <Agnir n={56} litur="#e6dcff" ljos={0.16} f={(i, t, o) => { if (slembi(i, 41) < L.current * 0.86) return false; const u = (slembi(i) + t * 0.045) % 1, { s, e } = LAED[i % 14], v = mjuk(0.1, 0.75, u), s1 = 0.34 + 0.32 * slembi(i, 42), rr = lerp(R(s, 0.45), lerp(R(s1, 1), 1.5, 0.15 + 0.7 * slembi(i, 43)), v), q = 0.115 * Math.min(1, u * 9, (1 - u) * 7); o.position.set((lerp(s, s1, v) - 0.5) * 3.9 + 0.05 * Math.sin(t + i), e * rr + 0.04 * Math.cos(t * 1.3 + i), 0.08 + slembi(i, 44) * 0.18); o.rotation.z = t * 0.4 + i; o.scale.set(q * (1.1 + 0.18 * Math.sin(t * 2.4 + i)), q, q) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    <Agnir n={56} litur="#6a4aa8" ljos={0.12} f={(i, t, o) => { if (slembi(i, 41) < L.current * 0.86) return false; const u = (slembi(i) + t * 0.045) % 1, { s, e } = LAED[i % 14], v = mjuk(0.1, 0.75, u), s1 = 0.34 + 0.32 * slembi(i, 42), rr = lerp(R(s, 0.45), lerp(R(s1, 1), 1.5, 0.15 + 0.7 * slembi(i, 43)), v), q = 0.062 * Math.min(1, u * 9, (1 - u) * 7); o.position.set((lerp(s, s1, v) - 0.5) * 3.9 + 0.05 * Math.sin(t + i), e * rr + 0.04 * Math.cos(t * 1.3 + i), 0.17 + slembi(i, 44) * 0.18); o.scale.set(q * 1.2, q, q) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    <Agnir n={90} litur="#ffb45a" ljos={0.8} r={0.036} f={(i, t, o) => { if (slembi(i, 51) < L.current * 0.93) return false; const u = (slembi(i, 52) + t * 0.09) % 1, s = 0.22 + 0.56 * slembi(i, 53), e = i % 2 ? 1 : -1; o.position.set((s - 0.5) * 3.9 + 0.2 * Math.sin(t + i), e * lerp(R(s, 0.8), 1.5, u), 0.2 + slembi(i, 54) * 0.25); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Agnir n={40} litur="#d6a8ff" ljos={0.85} f={(i, t, o) => { const k = L.current; if (k < 0.03) return false; const u = (slembi(i, 61) + t * 0.06) % 1, { s, e } = LAED[i % 14]; o.position.set((s - 0.5) * 3.9 + (slembi(i, 62) - 0.5) * 0.5 * u, e * (R(s, 0.45) + (slembi(i, 63) - 0.6) * 0.5 * u), 0.14); o.rotation.z = i + t * 0.5; o.scale.setScalar(k * Math.min(1, u * 8, (1 - u) * 5)) }}><capsuleGeometry args={[0.035, 0.07, 6, 12]} /></Agnir>
    <Merki position={[0.45, lyf ? 2.02 : 2.35, 0.3]} hlid={55} texti={lyf ? 'Liðhimnan hjaðnar' : 'Liðhimnan er bólgin'} flokkur="lina fremst" />
    <Merki position={[-0.55, -1.75, 0.35]} hlid={-130} texti={lyf ? 'Fá hvít blóðkorn' : 'Hvít blóðkorn'} flokkur="lina" /><Merki position={[0.02, 0, 0.3]} hlid={40} texti="Brjósk" flokkur="lina daufur" /><Merki position={[3.1, 0, 0.3]} texti="Bein" flokkur="daufur" />
  </group>
}
/* ---------- Kortisólásinn þegar steri kemur utan frá ---------- */
function Nyrnahetta({ lyf }: { lyf: boolean }) { useMemo(() => nullstilla(), []); return <group scale={0.86} position={[0.6, 0.15, 0]}><Asasena as="kortisol" inngrip={lyf ? 'pilla' : 'edlilegt'} />{lyf && <Merki position={[-3.6, -2.9, 0.4]} texti="Prednisólón" flokkur="fremst" />}</group> }

/* ---------- Nefholið, skorið þvert ---------- */
const NEFH: P2[] = [[0.24, 2.55], [0.5, 2.72], [0.78, 2.5], [0.95, 1.95], [1.45, 1.55], [2.05, 1.2], [2.3, 0.5], [2.62, -0.3], [2.72, -1.2], [2.45, -1.95], [1.7, -2.28], [0.7, -2.3], [0.26, -2.05], [0.2, 0.2]]
interface Skeljalina { c: P2[]; w: [number, number] }
/** Miðlína hverrar nefskeljar og þykkt slímhúðar, bólgin og hjöðnuð. */
const NSK: Skeljalina[] = [{ c: [[1.35, 1.95], [1.02, 1.72], [0.72, 1.62], [0.62, 1.32]], w: [0.24, 0.13] }, { c: [[2.35, 0.95], [1.72, 0.86], [1.1, 0.78], [0.8, 0.42], [0.86, 0]], w: [0.44, 0.17] }, { c: [[2.9, -0.62], [2.2, -0.62], [1.5, -0.78], [1, -1.08], [0.98, -1.48], [1.4, -1.62]], w: [0.6, 0.23] }]
const NSN = 54, NSZ = 16
const nskThykkt = (s: number, w: number) => w * (s > 0.86 ? Math.sqrt(Math.max(0, 1 - ((s - 0.86) / 0.14) ** 2)) : 1) * (0.78 + 0.22 * Math.sin(Math.min(1, s * 1.4) * Math.PI * 0.5))
function nskPunktar(l: Skeljalina) { const k = new THREE.CatmullRomCurve3(l.c.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal'); return Array.from({ length: NSN + 1 }, (_, i) => { const u = i / NSN, p = k.getPointAt(u), t = k.getTangentAt(u); return { u, x: p.x, y: p.y, nx: -t.y, ny: t.x } }) }
const NSP = NSK.map(nskPunktar)
function nskGeo(k: number, fast?: number) {
  const P = NSP[k], bua = (w: number) => { const v: number[] = [], h = (i: number, e: number, z: number) => { const q = P[i], d = (fast ?? nskThykkt(q.u, w)) * (fast ? 1 : 1 + 0.07 * Math.sin(z * 4 + i * 0.35 + k)); v.push(q.x + q.nx * d * e, q.y + q.ny * d * e, z) }
    for (let j = 0; j <= NSZ; j++) { const z = -(j / NSZ) * 4; for (let i = 0; i <= NSN; i++) h(i, 1, z); for (let i = NSN; i >= 0; i--) h(i, -1, z) }
    for (let i = 0; i <= NSN; i++) { h(i, 1, 0); h(i, -1, 0) } return v }
  const ix: number[] = [], b = 2 * (NSN + 1); for (let j = 0; j < NSZ; j++) for (let i = 0; i < b - 1; i++) { const a = j * b + i; ix.push(a, a + b, a + 1, a + 1, a + b, a + b + 1) } const o = (NSZ + 1) * b; for (let i = 0; i < NSN; i++) { const a = o + i * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3) }
  const g = [NSK[k].w[0], NSK[k].w[1]].map((w) => { const x = new THREE.BufferGeometry(); x.setAttribute('position', new THREE.Float32BufferAttribute(bua(w), 3)); x.setIndex(ix); x.computeVertexNormals(); return x })
  g[0].morphAttributes.position = [g[1].attributes.position]; g[0].morphAttributes.normal = [g[1].attributes.normal]; return g[0]
}
const NLINA = (() => new THREE.CatmullRomCurve3(NEFH.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(110).map((p) => new THREE.Vector2(p.x, p.y)))()
/** Loftagnir: hver er á föstum stað í þversniðinu og sést aðeins ef slímhúðin nær ekki þangað. */
const NLOFT = (() => { const u: { x: number; y: number; m: [number, number] }[] = []; for (let i = 0; u.length < 420 && i < 6000; i++) {
  const x = 0.2 + slembi(i, 71) * 2.6, y = -2.35 + slembi(i, 72) * 5.1; let inni = false, d = 9; for (let a = 0, b = NLINA.length - 1; a < NLINA.length; b = a++) { const p = NLINA[a], q = NLINA[b]; if (p.y > y !== q.y > y && x < ((q.x - p.x) * (y - p.y)) / (q.y - p.y) + p.x) inni = !inni; d = Math.min(d, Math.hypot(p.x - x, p.y - y)) }
  if (!inni || d < 0.07) continue; const m = [9, 9] as [number, number]; NSP.forEach((P, k) => P.forEach((q) => { const r = Math.hypot(q.x - x, q.y - y); for (const e of [0, 1]) m[e] = Math.min(m[e], r - nskThykkt(q.u, NSK[k].w[e]) - 0.05) })); u.push({ x, y, m }) } return u })()
const NAEDAR = NSK.flatMap((l, k) => { const n = [4, 8, 13][k]; return Array.from({ length: n }, (_, i) => ({ k, q: NSP[k][Math.round((0.24 + (0.62 * i) / (n - 1)) * NSN)], e: i % 2 ? 1 : -1 })) })
/** Slímhúðin á nefskeljunum. þykkt 0 er bólgin og 1 hjöðnuð. */
function Nefhol({ opid, lyf, langt }: { opid: number; lyf: boolean; langt?: boolean }) {
  const L = useMjukt(opid, 0.8), D = useMjukt(lyf ? 1 : 0, 1.2), es = useVef({ a: '#e27a74', b: '#96343c', tid: 3.4, hryf: 0.035, gljai: 0.8, tvihlida: true }), ev = useVef({ a: '#c98c7c', b: '#7c4640', tid: 2, hryf: 0.03, gljai: 0.2 }), eb = useVef({ a: '#efe2c4', b: '#b79a6c', tid: 3, hryf: 0.015, tvihlida: true }), lit = useMemo(() => [new THREE.Color('#d9534f'), new THREE.Color('#eda096')], [])
  const g = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-3.3, -3.1); s.bezierCurveTo(-4.4, -2.2, -4.5, 0.6, -3.5, 2); s.bezierCurveTo(-2.6, 3.2, -1.2, 3.5, 0, 3.5); s.bezierCurveTo(1.2, 3.5, 2.6, 3.2, 3.5, 2); s.bezierCurveTo(4.5, 0.6, 4.4, -2.2, 3.3, -3.1); s.bezierCurveTo(1.6, -3.4, -1.6, -3.4, -3.3, -3.1); for (const e of [1, -1]) { s.holes.push(new THREE.Path(NLINA.map((p) => new THREE.Vector2(p.x * e, p.y)))); const k = new THREE.Path(); k.absellipse(e * 3.45, 0.35, 0.42, 0.78, 0, Math.PI * 2, false, 0); s.holes.push(k) } const h = new THREE.ExtrudeGeometry(s, { depth: 4, bevelEnabled: false, curveSegments: 40, steps: 12 }); h.translate(0, 0, -4.02); return { h, sk: [0, 1, 2].map((k) => nskGeo(k)), be: [0, 1, 2].map((k) => nskGeo(k, 0.035)), mid: new RoundedBoxGeometry(0.1, 4.4, 4, 4, 0.04) } }, [])
  const ms = useRef<(THREE.Mesh | null)[]>([])
  useFrame(() => { for (const m of ms.current) if (m?.morphTargetInfluences) m.morphTargetInfluences[0] = L.current; es.color.copy(lit[0]).lerp(lit[1], L.current) })
  const w = (k: number, u: number) => lerp(nskThykkt(u, NSK[k].w[0]), nskThykkt(u, NSK[k].w[1]), L.current)
  return <group position={[0.75, 0.15, 0]} scale={0.98}>
    <mesh geometry={g.h} material={ev} raycast={() => null} /><mesh geometry={g.mid} material={eb} position={[0, 0.2, -1.985]} raycast={() => null} />
    {[1, -1].map((e, h) => <group key={e} scale={[e, 1, 1]}>
      {g.sk.map((x, k) => <mesh key={k} ref={(m) => { ms.current[h * 3 + k] = m }} args={[x, es]} raycast={() => null} />)}{g.be.map((x, k) => <mesh key={k} args={[x, eb]} position={[0, 0, 0.012]} raycast={() => null} />)}
      <Agnir n={NAEDAR.length} litur="#8d1524" ljos={0.18} f={(i, t, o) => { const a = NAEDAR[i], b = w(a.k, a.q.u), r = 0.3 * b * (1 + 0.04 * Math.sin(t * 4 + i)); o.position.set(a.q.x + a.q.nx * a.e * b * 0.53, a.q.y + a.q.ny * a.e * b * 0.53, 0.012); o.scale.set(r, r, 0.04) }}><sphereGeometry args={[1, 26, 18]} /></Agnir>
      <Agnir n={NAEDAR.length} litur="#ffb0a0" ljos={0.12} f={(i, _t, o) => { const a = NAEDAR[i], b = w(a.k, a.q.u), r = 0.36 * b; o.position.set(a.q.x + a.q.nx * a.e * b * 0.53, a.q.y + a.q.ny * a.e * b * 0.53, 0.02); o.scale.set(r, r, 0.06) }}><torusGeometry args={[1, 0.16, 12, 36]} /></Agnir>
      <Agnir n={NLOFT.length} litur="#a9dcff" ljos={0.9} f={(i, t, o) => { const a = NLOFT[i]; if (lerp(a.m[0], a.m[1], L.current) < 0) return false; const u = (slembi(i, 73) + t * (0.16 + 0.12 * L.current)) % 1; o.position.set(a.x, a.y, 1.7 - u * 5); o.scale.set(0.022, 0.022, 0.11).multiplyScalar(Math.min(1, u * 6, (1 - u) * 5)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={54} litur="#ffe15a" ljos={0.85} f={(i, t, o) => { const k = [0, 1, 1, 2, 2, 2][i % 6], q = NSP[k][Math.round((0.3 + 0.66 * slembi(i, 74)) * NSN)], s = i % 2 ? 1 : -1, b = w(k, q.u) + 0.05, d = D.current; if (d < 0.03) return false; const z = 0.06 - slembi(i, 75) * 0.9; o.position.set(q.x + q.nx * s * b, q.y + q.ny * s * b, lerp(2.4, z, mjuk(0, 1, d))); o.rotation.set(0.3, 0, i + 0.1 * Math.sin(t + i)); o.scale.setScalar(Math.min(1, d * 2)) }}><capsuleGeometry args={[0.032, 0.06, 6, 12]} /></Agnir>
    </group>)}
    <Merki position={[1.75, -0.62, 0.25]} hlid={40} texti={langt && lyf ? 'Slímhúðin bólgnar aftur' : opid > 0.5 ? 'Æðarnar þrengjast' : 'Æðarnar eru fullar af blóði'} flokkur="lina fremst" /><Merki position={[-1.35, 0.8, 0.2]} hlid={-120} texti="Nefskel" flokkur="lina" /><Merki position={[0, 2.35, 0.2]} texti="Miðnes" flokkur="daufur" /><Merki position={[-3.45, 0.35, 0.1]} texti="Kinnhola" flokkur="daufur" />
    <Merki position={[-0.55, -1.95, 0.4]} hlid={-150} texti={opid > 0.5 ? 'Loftið kemst í gegn' : 'Lítið loft kemst í gegn'} flokkur="lina" />
  </group>
}
const Nefskeljar = ({ lyf }: { lyf: boolean }) => <Nefhol opid={lyf ? 1 : 0} lyf={lyf} />
const Endurkast = ({ lyf }: { lyf: boolean }) => <Nefhol opid={lyf ? 0.2 : 0.95} lyf langt={lyf} />

/* ---------- Baktería byggir frumuvegg, skiptir sér eða springur ---------- */
const BR = 0.95, BLEN = 1.7, BNX = 116, BNA = 52, BHR = 24, BHS = 40, BTS = 20, BBIL = 0.155
const BUNGA = { y: 0.6, z: 0.8, a: Math.atan2(0.8, 0.6) }
interface Bakt { L: number; c: number; sep: number; rec: number; b: number; k: number; s: number }
/** Staða bakteríunnar á tíma T. Án lyfs lengist hún og skiptir sér, með lyfi bungast hún út og springur. */
function bakt(T: number, lyf: boolean, o: Bakt) {
  if (lyf) { const t = T % 15; o.L = BLEN + 1.05 * mjuk(0, 6, t); o.c = o.sep = o.rec = 0; o.b = 1.45 * mjuk(4.2, 9, t); o.k = mjuk(9.4, 10.1, t); o.s = (T < 15 ? 1 : mjuk(0, 0.8, t)) * (1 - mjuk(13.8, 14.8, t)) }
  else { const u = (T % 13) / 13; o.L = BLEN * (1 + mjuk(0, 0.58, u)); o.c = mjuk(0.5, 0.76, u); o.sep = 0.55 * mjuk(0.75, 0.88, u); o.rec = mjuk(0.87, 1, u); o.b = o.k = 0; o.s = 1 }
}
/** Punktur á yfirborði bakteríunnar. x er meðfram henni, a er hornið og ut fjarlægð út fyrir himnuna. */
function baktFlotur(B: Bakt, x: number, a: number, ut: number, o: THREE.Vector3, h = x >= 0 ? 1 : -1) {
  const ax = Math.min(B.L, Math.abs(x)), p = B.L - ax, bogi = (d: number) => Math.sqrt(Math.max(0, BR * BR - (BR - d) ** 2)), r = Math.min(p < BR ? bogi(p) : BR, ax < BR ? lerp(BR, bogi(ax), B.c) : BR)
  let da = a - BUNGA.a; da -= Math.PI * 2 * Math.round(da / (Math.PI * 2)); const e = B.b * Math.exp(-(x * x + (BR * da) ** 2) / 0.34), q = r + ut * Math.min(1, r / 0.3)
  o.set(x + h * (B.sep + 0) + (ut && p < BR ? h * ut * (1 - p / BR) : 0), Math.cos(a) * (q + e * 0.35) + BUNGA.y * e * 0.7, Math.sin(a) * (q + e * 0.35) + BUNGA.z * e * 0.7)
  if (h > 0) o.x -= B.rec * (BLEN + B.sep); else { o.multiplyScalar(1 - B.rec); o.x -= B.rec * 5; o.y += B.rec * 6 } return e
}
function Veggur({ lyf }: { lyf: boolean }) {
  const T = useRef(0), sl = useRef(lyf), B = useRef<Bakt>({ L: BLEN, c: 0, sep: 0, rec: 0, b: 0, k: 0, s: 1 }), [fasi, setFasi] = useState(0), ff = useRef(0), hop = useRef<THREE.Group>(null), kj = useRef<(THREE.Mesh | null)[]>([])
  const v = useMemo(() => [0, 1, 2].map(() => new THREE.Vector3()), []), upp = useMemo(() => new THREE.Vector3(0, 1, 0), []), eDna = useVef({ a: '#9d7be8', b: '#54309c', tid: 4, hryf: 0.01, gljai: 0.5 }), litur = useMemo(() => ['#ffd9b0', '#f09a62', '#8ff0c4'].map((x) => new THREE.Color(x)), [])
  const { g, ef, dna, blob } = useMemo(() => {
    const g = new THREE.BufferGeometry(), n = 2 * (BNX / 2 + 1) * (BNA + 1), ix: number[] = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const w = BNX / 2 + 1
    for (let h = 0; h < 2; h++) for (let i = 0; i < w - 1; i++) for (let j = 0; j < BNA; j++) { const a = h * w * (BNA + 1) + i * (BNA + 1) + j, b = a + BNA + 1; if (h) ix.push(a, a + 1, b, b, a + 1, b + 1); else ix.push(a, b, a + 1, b, b + 1, a + 1) } g.setIndex(ix)
    const ef = new THREE.MeshPhysicalMaterial({ color: '#e8a878', roughness: 0.35, transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide, emissive: '#6a2f1c', emissiveIntensity: 0.35, clearcoat: 0.5 })
    const dna = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 46 }, (_, i) => new THREE.Vector3((slembi(i, 81) - 0.5) * 1.35, (slembi(i, 82) - 0.5) * 0.8, (slembi(i, 83) - 0.5) * 0.8)), true, 'centripetal'), 520, 0.036, 8, true)
    const blob = new THREE.IcosahedronGeometry(0.15, 4), p = blob.attributes.position, q = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); q.multiplyScalar(1 + 0.22 * Math.sin(q.x * 24 + 1) * Math.sin(q.y * 21) + 0.1 * Math.sin(q.z * 40)); p.setXYZ(i, q.x, q.y, q.z) } blob.computeVertexNormals()
    return { g, ef, dna, blob }
  }, [])
  const korn = useMemo(() => Array.from({ length: 170 }, (_, i) => ({ s: slembi(i, 84) * 2 - 1, a: slembi(i, 85) * 6.283, r: Math.sqrt(slembi(i, 86)) * 0.85 })), [])
  /** Milli tveggja punkta á yfirborðinu. */
  const bjalki = (o: THREE.Object3D, l: number) => { v[2].subVectors(v[1], v[0]); const d = v[2].length(); o.position.addVectors(v[0], v[1]).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(upp, v[2].normalize()); o.scale.set(1, d / l, 1) }
  const nytt = () => B.current.L - BLEN + 0.1
  useFrame((_, dt) => {
    if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); bakt(T.current, lyf, B.current); const b = B.current, t = T.current % 15, f = lyf ? (t < 5 ? 0 : t < 9.4 ? 1 : 2) : 0; if (f !== ff.current) { ff.current = f; setFasi(f) }
    const p = g.attributes.position as THREE.BufferAttribute, w = BNX / 2 + 1; let n = 0
    for (let h = 0; h < 2; h++) for (let i = 0; i < w; i++) { const x = (b.L * (1 - Math.cos((Math.PI * i) / (w - 1)))) / 2; for (let j = 0; j <= BNA; j++) { baktFlotur(b, h ? -x : x, (j / BNA) * Math.PI * 2, 0, v[0], h ? -1 : 1); p.setXYZ(n++, v[0].x, v[0].y, v[0].z) } }
    p.needsUpdate = true; g.computeVertexNormals(); ef.opacity = 0.4 * (1 - 0.88 * b.k); if (hop.current) hop.current.scale.setScalar(Math.max(0.001, b.s))
    kj.current.forEach((m, i) => { if (!m) return; const h = i ? -1 : 1, u = (T.current % 13) / 13, d = lyf ? 0 : h * BLEN * mjuk(0.05, 0.6, u); baktFlotur({ ...b, b: 0, c: 0 }, d, 0, 0, v[0], h); m.position.set(v[0].x, (v[0].y - BR * (h < 0 ? 1 - b.rec : 1)), 0); m.scale.setScalar((h < 0 ? 1 - b.rec : 1) * (1 - b.k)); m.position.y += b.k * 1.2; m.position.z += b.k * 1.6 })
  })
  return <group position={[0.75, -0.05, 0]} rotation={[0.06, -0.22, 0.1]} scale={0.94}><group ref={hop}>
    <mesh geometry={g} material={ef} raycast={() => null} frustumCulled={false} renderOrder={2} />
    {[0, 1].map((i) => <mesh key={i} ref={(m) => { kj.current[i] = m }} geometry={dna} material={eDna} raycast={() => null} />)}
    <Agnir n={korn.length} litur="#f2c98a" ljos={0.25} f={(i, _t, o) => { const k = korn[i], b = B.current; baktFlotur(b, k.s * (b.L - 0.12), k.a, 0, o.position); const h = k.s >= 0 ? 1 : -1, x = o.position.x; if (h > 0 || !b.rec) { o.position.multiplyScalar(k.r); o.position.x = x } const f = b.k * (0.5 + 0.5 * slembi(i, 87)) * mjuk(9.4, 12.6, T.current % 15) * (lyf ? 1 : 0); if (f) { o.position.x = lerp(o.position.x, (slembi(i, 88) - 0.5) * 6, f); o.position.y = lerp(o.position.y, 1.4 + (slembi(i, 89) - 0.35) * 3.4, f); o.position.z = lerp(o.position.z, 1.5 + slembi(i, 90) * 2.5, f) } o.scale.setScalar((1 - 0.5 * f) * (h < 0 ? 1 - b.rec : 1)) }}><sphereGeometry args={[0.05, 10, 8]} /></Agnir>
    <Agnir n={BHR * BHS * 2} litur="#fff" ljos={0.12} lita={(i, c) => { const k = Math.floor((i % (BHR * BHS)) / BHS), x = B.current.L - 0.07 - k * BBIL; c.copy(x < nytt() - 0.12 ? litur[2] : litur[i % 2]) }} f={(i, _t, o) => { const h = i < BHR * BHS ? 1 : -1, m = i % (BHR * BHS), k = Math.floor(m / BHS), b = B.current, x = b.L - 0.07 - k * BBIL; if (x < 0.02) return false; const a = ((m % BHS) / BHS) * Math.PI * 2, e = baktFlotur(b, h * x, a, 0.09, v[0], h); if (lyf && e > 0.16 + 0.12 * slembi(i, 91)) return false; if (lyf && x < nytt() - 0.12 && slembi(i, 92) < 0.3) return false; baktFlotur(b, h * x, a + (Math.PI * 2) / BHS, 0.09, v[1], h); bjalki(o, 0.149) }}><capsuleGeometry args={[0.03, 0.1, 4, 8]} /></Agnir>
    <Agnir n={BHR * BTS * 2} litur="#4fd0e0" ljos={0.45} f={(i, _t, o) => { const h = i < BHR * BTS ? 1 : -1, m = i % (BHR * BTS), k = Math.floor(m / BTS), b = B.current, x = b.L - 0.07 - k * BBIL, y = x - BBIL; if (y < 0.02) return false; if (lyf && y < nytt()) return false; const a = (((m % BTS) + (k % 2) * 0.5) / BTS) * Math.PI * 2, e = baktFlotur(b, h * x, a, 0.09, v[0], h); if (lyf && e > 0.1) return false; baktFlotur(b, h * y, a, 0.09, v[1], h); bjalki(o, 0.16) }}><capsuleGeometry args={[0.018, 0.13, 4, 8]} /></Agnir>
    {[0, 1].map((e) => <Agnir key={e} n={12} litur={e ? '#ffe15a' : '#5fd07a'} ljos={e ? 0.9 : 0.35} f={(i, t, o) => { const b = B.current; if (b.c > 0.9 || b.k > 0.5) return false; if (e && !lyf) return false; const h = i % 2 ? 1 : -1, a = (i / 12) * Math.PI * 2 + (lyf ? 0 : t * 0.35 * h), x = h * (0.08 + slembi(i, 93) * Math.max(0.05, b.L - BLEN)); if (!e) baktFlotur(b, x, a, 0.02, o.position, h); else { const k = mjuk(0.2 + slembi(i, 94) * 1.6, 1.4 + slembi(i, 94) * 1.6, T.current); baktFlotur(b, x, a, lerp(2.2, 0.17, k), o.position, h) } o.rotation.set(i, i * 2 + (lyf ? 0 : t), 0); o.scale.setScalar(1 - mjuk(0.6, 0.9, b.c)) }}>{e ? <capsuleGeometry args={[0.055, 0.11, 6, 12]} /> : <primitive object={blob} attach="geometry" />}</Agnir>)}
  </group>
    <Agnir n={70} litur="#ffe15a" ljos={0.85} f={(i, t, o) => { if (!lyf) return false; const a = slembi(i, 95) * 6.283 + t * 0.06, q = (slembi(i, 96) - 0.5) * 7; o.position.set(q + 0.2 * Math.sin(t * 0.6 + i), Math.cos(a) * (1.5 + slembi(i, 97) * 1.1), Math.sin(a) * (1.5 + slembi(i, 97))); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.8 * mjuk(0, 1.2, T.current)) }}><capsuleGeometry args={[0.045, 0.09, 6, 12]} /></Agnir>
    <Agnir n={90} litur="#8fcfff" ljos={0.6} gegn={0.8} f={(i, t, o) => { const b = B.current; if (b.k > 0.3 || b.rec > 0.2) return false; const u = (slembi(i, 98) + t * 0.16) % 1, a = slembi(i, 99) * 6.283, x = (slembi(i, 100) * 2 - 1) * (b.L - 0.2); baktFlotur(b, x, a, lerp(1.3, 0.05, u), o.position); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 8)) }}><sphereGeometry args={[0.032, 10, 8]} /></Agnir>
    <Merki position={[-1.1, -0.95, 0.4]} hlid={-140} texti="Frumuveggur" flokkur="lina" />
    <Merki position={lyf && fasi ? [0.1, 1.5, 1.4] : [0.05, 1.05, 0.2]} hlid={50} texti={!lyf ? 'Nýr veggur bætist við' : ['Krosstengin vantar', 'Himnan bungast út', 'Bakterían springur'][fasi]} flokkur="lina fremst" />
  </group>
}
/* ---------- Ónæmi: þær sem lifa af fjölga sér ---------- */
const STOFN = (() => {
  const u: { x: number; y: number; z: number; h: number; f: number; d: number }[] = []
  for (let i = 0; u.length < 78 && i < 4000; i++) { const x = (slembi(i, 101) - 0.5) * 8.4, y = (slembi(i, 102) - 0.5) * 5.6; if ((x / 4.2) ** 2 + (y / 2.8) ** 2 > 1 || u.some((q) => Math.hypot(q.x - x, q.y - y) < 0.68)) continue; u.push({ x, y, z: (slembi(i, 103) - 0.5) * 1.6, h: slembi(i, 104) * 3.14, f: -1, d: 0 }) }
  const fr = [[-1.7, 0.7], [1.9, -0.9]].map(([x, y]) => u.reduce((m, q, i) => (Math.hypot(q.x - x, q.y - y) < Math.hypot(u[m].x - x, u[m].y - y) ? i : m), 0))
  const inni = new Set(fr); while (inni.size < u.length) { let b = [9e9, 0, 0]; for (const j of inni) u.forEach((q, i) => { if (inni.has(i)) return; const d = Math.hypot(q.x - u[j].x, q.y - u[j].y) + u[j].d * 0.55; if (d < b[0]) b = [d, i, j] }); u[b[1]].f = b[2]; u[b[1]].d = u[b[2]].d + 1; inni.add(b[1]) } return u })()
const STFRAE = STOFN.flatMap((q, i) => (q.f < 0 ? [i] : [])), STMAX = Math.max(...STOFN.map((q) => q.d)), STNAEM = STOFN.reduce((m, q, i) => (q.f >= 0 && Math.hypot(q.x - 0.6, q.y - 1.5) < Math.hypot(STOFN[m].x - 0.6, STOFN[m].y - 1.5) ? i : m), STOFN.findIndex((q) => q.f >= 0))
function Stofninn({ lyf }: { lyf: boolean }) {
  const T = useRef(0), sl = useRef(lyf), litir = useMemo(() => ['#ffe15a', '#77727f'].map((x) => new THREE.Color(x)), []), lifir = useRef(new Float32Array(STOFN.length))
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); STOFN.forEach((q, i) => { lifir.current[i] = q.f < 0 ? 1 : lyf ? mjuk(5 + (q.d / STMAX) * 8 - 0.9, 5 + (q.d / STMAX) * 8 + 0.4, T.current) : 0 }) })
  const deyr = (i: number) => 1.4 + slembi(i, 105) * 3, sveifla = (i: number, t: number, o: THREE.Object3D) => { const q = STOFN[i]; o.position.set(q.x + 0.05 * Math.sin(t * 0.8 + i), q.y + 0.05 * Math.cos(t * 0.7 + i * 2), q.z); o.rotation.set(0.25 * Math.sin(t * 0.5 + i), 0, q.h + 0.12 * Math.sin(t * 0.6 + i * 3)) }
  const nalaegt = (x: number, y: number) => STOFN.some((q, j) => lifir.current[j] > 0.6 && Math.hypot(q.x - x, q.y - y) < 0.52)
  const lyfid = (i: number, t: number) => [((slembi(i, 106) + t * 0.012 * (0.4 + slembi(i, 107))) % 1 - 0.5) * 8.6 + 0.2 * Math.sin(t * 0.7 + i), (slembi(i, 108) - 0.5) * 5.8 + 0.25 * Math.cos(t * 0.5 + i)]
  const tt = useRef(0)
  return <group position={[0.8, -0.1, 0]} rotation={[-0.18, -0.12, 0]}>
    <Agnir n={STOFN.length} litur="#f0a566" ljos={0.12} f={(i, t, o) => { if (STOFN[i].f < 0) return false; const k = lyf ? T.current - deyr(i) : -1; if (k > 0.55) return false; sveifla(i, t, o); o.scale.setScalar(lyf ? 1 : mjuk(0, 0.8, T.current)); if (k > 0) o.scale.set(1 + 1.1 * mjuk(0, 0.55, k), 1 + 0.4 * mjuk(0, 0.55, k), 1 + 1.1 * mjuk(0, 0.55, k)) }}><capsuleGeometry args={[0.15, 0.36, 12, 24]} /></Agnir>
    <Agnir n={STOFN.length * 9} litur="#f7c79a" ljos={0.3} f={(i, _t, o) => { const j = Math.floor(i / 9), q = STOFN[j]; if (!lyf || q.f < 0) return false; const k = (T.current - deyr(j) - 0.5) / 1.6; if (k < 0 || k > 1) return false; const a = slembi(i, 109) * 6.283, r = 0.15 + 0.6 * mjuk(0, 1, k); o.position.set(q.x + Math.cos(a) * r, q.y + Math.sin(a) * r, q.z + (slembi(i, 110) - 0.3) * r); o.rotation.set(i, i * 2, 0); o.scale.setScalar(1 - k) }}><icosahedronGeometry args={[0.06, 1]} /></Agnir>
    <Agnir n={STOFN.length} litur="#a86cf2" ljos={0.22} f={(i, t, o) => { const k = lifir.current[i], q = STOFN[i]; if (k <= 0.01) return false; sveifla(i, t, o); if (q.f >= 0) { const m = STOFN[q.f]; o.position.x = lerp(m.x, o.position.x, k); o.position.y = lerp(m.y, o.position.y, k); o.position.z = lerp(m.z, o.position.z, k); o.scale.setScalar(0.55 + 0.45 * k) } }}><capsuleGeometry args={[0.15, 0.36, 12, 24]} /></Agnir>
    <Agnir n={STOFN.length * 3} litur="#4fe0c8" ljos={0.6} f={(i, t, o) => { const j = Math.floor(i / 3), q = STOFN[j]; if (lifir.current[j] < 0.95) return false; const a = t * (0.5 + 0.4 * slembi(i, 111)) + i * 2.1; o.position.set(q.x + Math.cos(a) * 0.42, q.y + Math.sin(a) * 0.42, q.z + 0.15 * Math.sin(a * 1.7)); o.rotation.set(a, i, 0) }}><icosahedronGeometry args={[0.048, 2]} /></Agnir>
    <Agnir n={150} litur="#fff" ljos={0.6} lita={(i, c) => { const [x, y] = lyfid(i, tt.current); c.copy(litir[nalaegt(x, y) ? 1 : 0]) }} f={(i, t, o) => { tt.current = t; if (!lyf) return false; const [x, y] = lyfid(i, t); o.position.set(x, y + 3 * (1 - mjuk(0, 1.3, T.current)), (slembi(i, 112) - 0.3) * 1.8); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(mjuk(0, 0.8, T.current)) }}><capsuleGeometry args={[0.036, 0.07, 6, 10]} /></Agnir>
    <Merki position={[STOFN[STFRAE[0]].x, STOFN[STFRAE[0]].y, STOFN[STFRAE[0]].z + 0.2]} hlid={-130} texti={lyf ? 'Þær ónæmu fjölga sér' : 'Ónæm baktería'} flokkur="lina fremst" />{!lyf && <Merki position={[STOFN[STNAEM].x, STOFN[STNAEM].y, STOFN[STNAEM].z + 0.2]} hlid={50} texti="Næmar bakteríur" flokkur="lina" />}
  </group>
}

/* ---------- Blóðtappi í bláæð ---------- */
const TR = 1.62, TX = 1.05
const TGROP = (x: number, z: number) => -Math.sqrt(Math.max(0.05, (TR - 0.05) ** 2 - z * z)) + 0 * x
interface Eind { p: THREE.Vector3; losnar: boolean; m: number }
const TKULA = (i: number, k: number) => { const a = slembi(i, k) * 6.283, y = slembi(i, k + 1), r = Math.sqrt(1 - y * y) * Math.sqrt(slembi(i, k + 2)); return new THREE.Vector3(Math.cos(a) * r, y * Math.cbrt(slembi(i, k + 3)), Math.sin(a) * r) }
const TTHR = Array.from({ length: 150 }, (_, i) => { const a = TKULA(i, 120), b = TKULA(i, 130); if (a.distanceTo(b) < 0.6) b.multiplyScalar(-0.6).setY(Math.abs(b.y)); const m = a.clone().lerp(b, 0.5); m.x += (slembi(i, 140) - 0.5) * 0.5; m.y = Math.min(0.95, m.y + 0.25 * slembi(i, 141)); m.z += (slembi(i, 142) - 0.5) * 0.5; const k = new THREE.QuadraticBezierCurve3(a, m, b); return { p: k.getPoints(9), losnar: a.x + b.x > 0.35, m: slembi(i, 143) } })
const TKORN: Eind[] = Array.from({ length: 58 }, (_, i) => { const p = TKULA(i, 150); if (i % 2) p.normalize().multiplyScalar(0.94); p.z = Math.abs(p.z) * (i % 3 ? 1 : -1); return { p, losnar: p.x > 0.18, m: slembi(i, 155) } })
const TFEST: Eind[] = Array.from({ length: 22 }, (_, i) => { const a = slembi(i, 160) * 6.283, y = 0.25 + 0.7 * slembi(i, 161), r = Math.sqrt(1 - y * y); return { p: new THREE.Vector3(Math.cos(a) * r, y, Math.abs(Math.sin(a) * r)), losnar: Math.cos(a) * r > 0.18, m: slembi(i, 162) } })
/** Tappinn vex, bútur losnar og berst burt. Með lyfi verður hann aðeins að litlum vísi. vorn segir hvernig lyfið stöðvar storkuþættina. */
function Tappinn({ lyf, vorn }: { lyf: boolean; vorn: 'klaer' | 'lok' }) {
  const T = useRef(0), sl = useRef(lyf), S = useRef({ g: 0, e: 0 }), g = useNet('blodfrumur'), v = useMemo(() => [0, 1, 2].map(() => new THREE.Vector3()), []), upp = useMemo(() => new THREE.Vector3(0, 1, 0), []), [laus, setLaus] = useState(false), lf = useRef(false), lo = useRef<(THREE.Mesh | null)[]>([])
  const e1 = useVef({ a: '#b0688f', b: '#6b3560', tid: 2.6, hryf: 0.012, gljai: 0.7, tvihlida: true }), e2 = useVef({ a: '#8d5470', b: '#54304a', tid: 5, hryf: 0.02, gljai: 0.2, tvihlida: true }), e3 = useVef({ a: '#e2a8b8', b: '#b4688a', tid: 3, hryf: 0.01, gljai: 0.6, tvihlida: true })
  const geo = useMemo(() => { const lag = (r0: number, r1: number) => { const s = new THREE.Shape(), a0 = THREE.MathUtils.degToRad(222), a1 = THREE.MathUtils.degToRad(462); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); const q = new THREE.ExtrudeGeometry(s, { depth: 11, bevelEnabled: false, curveSegments: 70, steps: 40 }); q.translate(0, 0, -5.5); q.rotateY(Math.PI / 2); return q }; const l = new THREE.SphereGeometry(1, 40, 26, Math.PI * 0.5, Math.PI, 0, Math.PI); return { inn: lag(TR, TR + 0.12), ut: lag(TR + 0.12, TR + 0.42), l } }, [])
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); const t = T.current % 17, e = S.current; if (lyf) { e.g = 0.3 * mjuk(0, 5, T.current); e.e = 0 } else { e.g = mjuk(0, 8.5, t) * (1 - mjuk(16, 17, t)); e.e = mjuk(10, 14.5, t) } const n = e.e > 0.03 && e.e < 0.97; if (n !== lf.current) { lf.current = n; setLaus(n) } lo.current.forEach((m, i) => { if (m) m.rotation.z = (i ? -1 : 1) * (0.1 + 0.07 * Math.sin(T.current * 2.6)) }) })
  const vaxid = (m: number) => mjuk(m * 0.75, m * 0.75 + 0.25, S.current.g)
  /** Úr einingakúlu í stað í æðinni. */
  const stad = (p: THREE.Vector3, losnar: boolean, o: THREE.Vector3) => { const G = 0.35 + 0.65 * S.current.g, z = p.z * 1.15 * G, x = TX + p.x * 1.75 * G; o.set(x, TGROP(x, z) + p.y * 1.95 * G, z); if (losnar && S.current.e) { o.x += 7 * S.current.e; o.y += 0.75 * Math.min(1, S.current.e * 4) * (p.y > 0.4 ? 0.3 : 1) } return o }
  const haed = (x: number) => { const q = (x - TX) / (1.75 * (0.35 + 0.65 * S.current.g)); return Math.abs(q) < 1 ? Math.sqrt(1 - q * q) * 1.95 * (0.35 + 0.65 * S.current.g) * Math.min(1, S.current.g * 4) * (q > 0.2 ? 1 - S.current.e : 1) : 0 }
  const flaedi = (i: number, t: number, o: THREE.Vector3, h: number, r: number) => { const u = (slembi(i, 170) + t * h * (0.8 + 0.4 * slembi(i, 171))) % 1, a = slembi(i, 172) * 6.283, q = Math.sqrt(slembi(i, 173)) * (TR - r), x = -5.4 + u * 10.8; let y = Math.sin(a) * q, z = Math.cos(a) * q; const k = 1 - 0.45 * Math.exp(-(((x + 1.1) / 0.8) ** 2)); y *= k; z *= k; if (z > 0.95) z = 0.95; const m = TGROP(x, z) + haed(x) + r; if (y < m) y = Math.min(TR - r, m + (y + TR) * 0.12); o.set(x, y, z); return Math.min(1, u * 14, (1 - u) * 14) }
  const veik = vorn === 'klaer' && lyf
  return <group position={[0.75, 0.4, 0]} rotation={[0.12, -0.2, 0]}>
    <mesh geometry={geo.inn} material={e1} raycast={() => null} /><mesh geometry={geo.ut} material={e2} raycast={() => null} />
    {[-1, 1].map((s, i) => <mesh key={s} ref={(m) => { lo.current[i] = m }} geometry={geo.l} material={e3} position={[-0.75, s * 0.98, -0.1]} scale={[1.15, 0.62, 1.3]} raycast={() => null} />)}
    <Agnir n={130} litur="#b81a26" ljos={0.2} f={(i, t, o) => { const k = flaedi(i, t, o.position, 0.06, 0.24); o.rotation.set(t * 0.6 + i, i, t * 0.4); o.scale.setScalar(0.23 * k) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={TKORN.length} litur="#8f1420" ljos={0.15} f={(i, _t, o) => { const q = TKORN[i], k = vaxid(q.m); if (k <= 0 || (lyf && i % 3)) return false; stad(q.p, q.losnar, o.position); o.rotation.set(i, i * 1.7, 0); o.scale.setScalar(0.22 * k) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={TTHR.length * 9} litur="#e2c690" ljos={0.1} f={(i, _t, o) => { const q = TTHR[Math.floor(i / 9)], j = i % 9; if (vaxid(q.m) * 9 < j + 0.5 || (lyf && Math.floor(i / 9) % 3)) return false; stad(q.p[j], q.losnar, v[0]); stad(q.p[j + 1], q.losnar, v[1]); v[2].subVectors(v[1], v[0]); const d = v[2].length(); o.position.addVectors(v[0], v[1]).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(upp, v[2].normalize()); o.scale.set(1, d, 1) }}><cylinderGeometry args={[0.019, 0.019, 1.08, 7]} /></Agnir>
    {[0, 1, 2, 3].map((c) => <Agnir key={c} n={48} litur={c ? '#7df0d0' : '#a77cf5'} ljos={c ? 0.7 : 0.35} f={(i, t, o) => { let k = 1; if (i < TFEST.length) { const q = TFEST[i]; k = lyf ? 0 : vaxid(q.m); if (k <= 0) return false; stad(q.p, q.losnar, o.position); o.position.addScaledVector(v[2].copy(q.p).setY(q.p.y * 0.8), 0.1); o.rotation.set(0.6, 0, i) } else { k = flaedi(i + 300, t, o.position, 0.05, 0.16); o.rotation.set(t * 0.5 + i, i, t * 0.3) } if (c) { if (veik && i % 6) return false; v[0].set(Math.cos(c * 2.094) * 0.07, -0.13, Math.sin(c * 2.094) * 0.07).applyEuler(o.rotation); o.position.add(v[0]) } o.scale.setScalar(k) }}>{c ? <sphereGeometry args={[0.038, 10, 8]} /> : <icosahedronGeometry args={[0.115, 3]} />}</Agnir>)}
    {vorn === 'lok' && <Agnir n={26} litur="#ffe15a" ljos={0.35} f={(i, t, o) => { if (!lyf) return false; const k = flaedi(i + TFEST.length + 300, t, o.position, 0.05, 0.16); o.rotation.set(t * 0.5 + i + TFEST.length, i + TFEST.length, t * 0.3); v[0].set(0, 0.13, 0).applyEuler(o.rotation); o.position.add(v[0]); o.scale.setScalar(k * mjuk(0.3, 1.6, T.current)) }}><capsuleGeometry args={[0.045, 0.1, 6, 12]} /></Agnir>}
    <Merki position={[-1.1, 1.15, 0.2]} hlid={-50} texti="Bláæðaloka" flokkur="lina" />
    <Merki position={lyf ? [1.0, -0.95, 0.5] : [1.05, 0.25, 0.6]} hlid={40} texti={lyf ? 'Aðeins lítill vísir myndast' : laus ? 'Bútur losnar og berst burt' : 'Blóðtappi vex'} flokkur="lina fremst" />
  </group>
}
const TappiWar = ({ lyf }: { lyf: boolean }) => <Tappinn lyf={lyf} vorn="klaer" />
const TappiApi = ({ lyf }: { lyf: boolean }) => <Tappinn lyf={lyf} vorn="lok" />
/* ---------- Móteitur: tál sem fangar lyfið ---------- */
const XAP: P3[] = [[-2.35, -0.75, 0], [0.35, -1.25, 0.3], [2.9, -0.7, 0]], TALP: P3[] = [[-3.1, 1.85, -0.4], [-1.55, 1.3, 0.2], [0, 1.85, -0.2], [1.55, 1.3, 0.2], [3.1, 1.85, -0.4]]
const XK = 0.5, XV: P3 = [0, -0.494 * XK, 1.052 * XK + 0.06]
function Talbeita({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-apixaban'), T = useRef(0), sl = useRef(lyf), e1 = useVef({ a: '#8f7ae0', b: '#44308f', tid: 2.4, hryf: 0.03 }), e2 = useVef({ a: '#4d9a9a', b: '#1d4a52', tid: 2.4, hryf: 0.03 }), mjor = useThree((q) => q.size.width < q.size.height), tal = useRef<(THREE.Group | null)[]>([]), v = useMemo(() => new THREE.Vector3(), [])
  const kom = (i: number) => mjuk(0.3 + i * 0.45, 2 + i * 0.45, T.current) * (sl.current ? 1 : 0), laust = (i: number) => (sl.current ? mjuk(3.2 + i * 0.7, 5 + i * 0.7, T.current) : 0)
  const talstad = (i: number, o: THREE.Vector3) => o.set(TALP[i][0], TALP[i][1] + 4.5 * (1 - kom(i)), TALP[i][2])
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); tal.current.forEach((m, i) => { if (!m) return; talstad(i, m.position); m.position.y += 0.05 * Math.sin(T.current * 1.4 + i); m.visible = kom(i) > 0.01 }) })
  return <group position={mjor ? [0.35, 0.75, 0] : [0.65, 0.05, 0]} scale={mjor ? 0.6 : 1}>
    {XAP.map((p, i) => <group key={i} position={p} scale={XK}><mesh geometry={g.mark} material={e1} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#cbbef6" /></group>)}
    {TALP.map((p, i) => <group key={i} ref={(m) => { tal.current[i] = m }} position={p} scale={XK * 0.86}><mesh geometry={g.mark} material={e2} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#a9d6d2" /></group>)}
    <Agnir n={3} litur="#ffe15a" ljos={0.4} f={(i, t, o) => { const k = laust(i), q = XAP[i]; talstad(i + 1, v); o.position.set(lerp(q[0] + XV[0], v.x, k), lerp(q[1] + XV[1], v.y + XV[1] * 0.86, k), lerp(q[2] + XV[2], v.z + XV[2] * 0.86, k) + 0.7 * Math.sin(k * Math.PI)); o.rotation.set(0, 0, 1.3 + 0.05 * Math.sin(t)) }}><capsuleGeometry args={[0.07, 0.24, 8, 16]} /></Agnir>
    <Agnir n={26} litur="#ffe15a" ljos={0.35} f={(i, t, o) => { const j = i % 5, k = i < 15 && sl.current ? mjuk(2 + j * 0.45 + slembi(i, 180) * 2, 3.6 + j * 0.45 + slembi(i, 180) * 2, T.current) : 0, fast = i < 2, x = (slembi(i, 181) - 0.5) * 8.4 + 0.25 * Math.sin(t * 0.5 + i), y = (slembi(i, 182) - 0.5) * 4.6 + 0.2 * Math.cos(t * 0.6 + i), z = 0.7 + slembi(i, 183) * 0.6; if (fast) { talstad(i ? 4 : 0, v); o.position.set(lerp(x, v.x, k), lerp(y, v.y + XV[1] * 0.86, k), lerp(z, v.z + XV[2] * 0.86, k)) } else { o.position.set(x, y, z); if (k > 0) o.scale.setScalar(1 - k) } o.rotation.set(t * 0.3 * (1 - k), i * (1 - k), 1.3 + i * (1 - k)) }}><capsuleGeometry args={[0.055, 0.18, 8, 14]} /></Agnir>
    {[0, 1].map((e) => <Agnir key={e} n={36} litur={e ? '#ff8a3c' : '#c49bff'} ljos={e ? 0.75 : 0.4} f={(i, t, o) => { const j = i % 3, q = XAP[j], u = (slembi(i, 184) + t * 0.1) % 1, virkt = laust(j) > 0.85, inn = mjuk(0, 0.48, u), ut = mjuk(0.52, 1, u), a = slembi(i, 185) * 6.283, x0 = q[0] - 1.6 + 0.6 * slembi(i, 186), y0 = -2.4 + 0.5 * slembi(i, 187), na = virkt ? 1 : 0.62; if (e ? u < 0.5 || !virkt : u >= 0.5 && virkt) return false; const px = q[0] + XV[0], py = q[1] + XV[1], pz = q[2] + XV[2] + 0.15; o.position.set(lerp(lerp(x0, px, inn * na), q[0] + 1.5 + 0.4 * Math.cos(a), ut), lerp(lerp(y0, py, inn * na), -2.2 + 0.6 * Math.sin(a), ut), lerp(1.2, pz, inn * na) + 0.5 * ut); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}>{e ? <octahedronGeometry args={[0.125, 0]} /> : <icosahedronGeometry args={[0.1, 2]} />}</Agnir>)}
    <Merki position={[XAP[0][0] - 0.3, XAP[0][1] - 0.4, 0.4]} hlid={-130} texti="Þáttur Xa" flokkur="lina" />
    <Merki position={lyf ? [TALP[2][0], TALP[2][1] + 0.62, 0.3] : [XAP[1][0], XAP[1][1] + XV[1], 0.8]} hlid={50} texti={lyf ? 'Tálið fangar lyfið' : 'Lyfið situr fast'} flokkur="lina fremst" />
  </group>
}

/* ---------- Birgðir storkuþátta fyrstu dagana ---------- */
/** Nafn, helmingunartími í klukkustundum, jafnvægi á warfaríni og litur. */
const STORKUTH: [string, number, number, string][] = [['VII', 5, 0.48, '#ff9d5c'], ['IX', 25, 0.61, '#ffd25a'], ['X', 38, 0.15, '#7fd8ff'], ['II', 57, 0.27, '#c49bff']]
const stMagn = (k: number, h: number) => STORKUTH[k][2] + (1 - STORKUTH[k][2]) * Math.pow(0.5, h / STORKUTH[k][1])
const SKN = 63, SKK = Array.from({ length: SKN }, (_, i) => { const l = Math.floor(i / 7), j = i % 7, a = (j / 6) * Math.PI * 2 + l * 0.52; return [j < 6 ? Math.cos(a) * 0.35 : 0, -1.72 + l * 0.315 + (j === 6 ? 0.08 : 0), j < 6 ? Math.sin(a) * 0.35 : 0] as P3 })
/** Glas með kúlum. magn er hlutfall af fullu glasi. */
function Glas({ c, magn, ljos = 0.28 }: { c: string; magn: () => number; ljos?: number }) {
  const gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#cfe0ff', transparent: true, opacity: 0.13, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), [])
  return <>
      <mesh material={gler} raycast={() => null} renderOrder={4}><cylinderGeometry args={[0.62, 0.62, 3.9, 56, 1, true]} /></mesh>
      <mesh position={[0, -1.98, 0]} raycast={() => null}><cylinderGeometry args={[0.7, 0.74, 0.12, 56]} /><meshPhysicalMaterial color="#3a2a48" roughness={0.4} clearcoat={0.6} /></mesh><mesh position={[0, 1.95, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[0.62, 0.025, 10, 60]} /><meshPhysicalMaterial color="#dfe8ff" roughness={0.2} /></mesh>
      <Agnir n={SKN} litur={c} ljos={ljos} f={(i, t, o) => { const m = magn() * SKN, u = Math.min(1, Math.max(0, m - i)); if (u <= 0) return false; const q = SKK[i]; o.position.set(q[0], q[1] + (1 - u) * 0.5 + 0.012 * Math.sin(t * 2 + i), q[2]); o.rotation.set(i, i * 2, 0); o.scale.setScalar(u) }}><icosahedronGeometry args={[0.165, 3]} /></Agnir>
  </>
}
function Thaettir({ lyf }: { lyf: boolean }) {
  const sima = useThree((s) => s.size.width < s.size.height)
  const T = useRef(0), sl = useRef(lyf), [dagur, setDagur] = useState(0), df = useRef(0)
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); const d = lyf ? Math.min(7, Math.floor(Math.max(0, T.current - 1) / 1.6)) : 0; if (d !== df.current) { df.current = d; setDagur(d) } })
  const klst = () => (lyf ? Math.min(168, (Math.max(0, T.current - 1) / 1.6) * 24) : 0)
  return <group position={sima ? [0.45, 0.95, 0] : [0.85, -0.1, 0]} rotation={[0.08, -0.16, 0]} scale={sima ? 0.62 : 1}>
    {STORKUTH.map(([n, h, , c], k) => <group key={n} position={[-2.7 + k * 1.8, 0, 0]}>
      <Glas c={c} magn={() => stMagn(k, klst())} />
      <Merki position={[0, sima ? -2.65 : 2.35, 0]} texti={`${sima ? '' : 'Þáttur '}${n}: ${Math.round(stMagn(k, lyf ? dagur * 24 : 0) * 100)}%`} flokkur="fremst" />{!sima && <Merki position={[0, -2.35, 0]} texti={h < 24 ? 'Helmingast á um 5 klst.' : `Helmingast á um ${h === 25 ? 1 : h === 38 ? '1½' : '2½'} ${h === 25 ? 'degi' : 'dögum'}`} flokkur="daufur" />}
    </group>)}
    <Merki position={sima ? [1.6, 2.65, 0] : [0, 2.95, 0]} texti={dagur ? `Dagur ${dagur}` : 'Áður en lyfið byrjar'} flokkur="daufur" />
  </group>
}

/* ---------- Flúoxetín fjarar út ---------- */
const FT = Math.LN2 / 2.5, NT = Math.LN2 / 11, ET = Math.LN2 / 1.25
/** Hlutfall af upphafsmagni eftir d daga án lyfs. Norflúoxetín myndast áfram á meðan flúoxetín er til. */
const HALI: [string, string, string, (d: number) => number][] = [['Flúoxetín', '#ffd24a', 'Helmingast á 2 til 3 dögum', (d) => Math.exp(-FT * d)], ['Norflúoxetín', '#ff9d5c', 'Helmingast á um 11 dögum', (d) => (FT * Math.exp(-NT * d) - NT * Math.exp(-FT * d)) / (FT - NT)], ['Escítalópram', '#8fb8ff', 'Helmingast á um 30 klst.', (d) => Math.exp(-ET * d)]]
function Halinn({ lyf }: { lyf: boolean }) {
  const sima = useThree((s) => s.size.width < s.size.height), T = useRef(0), sl = useRef(lyf), [dagur, setDagur] = useState(0), df = useRef(0)
  const d = () => (sl.current ? Math.min(35, Math.max(0, T.current - 1) * 2.8) : 0)
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); const n = Math.floor(d()); if (n !== df.current) { df.current = n; setDagur(n) } })
  return <group position={sima ? [0.45, 0.95, 0] : [0.85, -0.1, 0]} rotation={[0.08, -0.16, 0]} scale={sima ? 0.62 : 1}>
    {HALI.map(([n, c, u, f], k) => { const x = (k - 1) * (sima ? 2.5 : 2.35); return <group key={n} position={[x, 0, 0]}>
      <Glas c={c} ljos={0.12} magn={() => f(d())} />
      {!lyf && k !== 1 && <Agnir n={4} litur={c} ljos={0.12} f={(i, t, o) => { const v = (t * 0.35 + i / 4) % 1; o.position.set(0.12 * Math.sin(i * 2), 3.1 - v * 1.3, 0); o.scale.setScalar(Math.min(1, v * 6, (1 - v) * 6)) }}><icosahedronGeometry args={[0.12, 3]} /></Agnir>}
      <Merki position={[0, sima ? -2.65 : 2.35, 0]} texti={sima ? `${['Flúox.', 'Norflúox.', 'Escít.'][k]} ${Math.round(f(dagur) * 100)}%` : `${n}: ${Math.round(f(dagur) * 100)}%`} flokkur="fremst" />{!sima && <Merki position={[0, -2.35, 0]} texti={u} flokkur="daufur" />}
    </group> })}
    <Agnir n={7} litur="#ff9d5c" ljos={0.2} f={(i, t, o) => { const v = (t * 0.22 + i / 7) % 1, b = sima ? 2.5 : 2.35, m = HALI[0][3](d()); if (slembi(i, 197) > m * 1.1) return false; o.position.set(-b + b * v, 1.55 + 1.15 * Math.sin(v * Math.PI), 0.1); o.scale.setScalar(Math.min(1, v * 7, (1 - v) * 7)) }}><icosahedronGeometry args={[0.12, 3]} /></Agnir>
    <Merki position={sima ? [1.6, 2.65, 0] : [0, 3.05, 0]} texti={lyf ? (dagur ? `${dagur} dagar frá síðustu töku` : 'Síðasta takan') : 'Jafnvægi við daglega töku'} flokkur="daufur" />
  </group>
}
/* ---------- CYP2D6: ensímið sem mörg lyf deila ---------- */
const CYPV: P3 = [0, 0.224, 0.609]
function Umferd({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-cyp2d6'), L = useMjukt(lyf ? 1 : 0, 0.9), sima = useThree((s) => s.size.width < s.size.height)
  const e = useVef({ a: '#b98a5a', b: '#5d3c22', tid: 2.2, hryf: 0.03 }), heme = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e2483a', roughness: 0.35, clearcoat: 0.6, emissive: '#e2483a', emissiveIntensity: 0.25 }), [])
  const z = CYPV[2] + 0.22, komid = (i: number) => slembi(i, 192) < 0.92 * L.current
  return <group position={sima ? [0.4, 1, 0] : [0.9, 0.05, 0]} scale={sima ? 0.62 : 1}>
    <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#f0dcc2" /><mesh geometry={g.heme} material={heme} raycast={() => null} />
    {[0, 1].map((ut) => <Agnir key={ut} n={34} litur={ut ? '#8a94a8' : '#6fc8ff'} ljos={ut ? 0.1 : 0.35} f={(i, t, o) => {
      const u = (slembi(i, 190) + t * 0.075) % 1, bid = komid(i), k = mjuk(0, 0.46, u), a = slembi(i, 191) * 6.283, r = 0.3 + 1.05 * Math.sqrt(slembi(i, 193))
      if (ut ? bid || u < 0.5 : !bid && u >= 0.5) return false
      if (bid) { o.position.set(-3 + r * Math.cos(a) + 0.12 * Math.sin(t + i), 0.35 + r * 1.35 * Math.sin(a) + 0.12 * Math.cos(t * 0.9 + i), z + 0.5 * (slembi(i, 194) - 0.5)); o.scale.setScalar(1) }
      else if (!ut) { o.position.set(lerp(-4.2, CYPV[0], k), lerp(0.4 + 2.2 * (slembi(i, 195) - 0.5), CYPV[1], k), lerp(z + 0.3, z, k)); o.scale.setScalar(Math.min(1, u * 10)) }
      else { const w = mjuk(0.52, 1, u); o.position.set(lerp(CYPV[0], 3.6, w), lerp(CYPV[1], -0.6 + 2 * (slembi(i, 196) - 0.5), w), z + 0.3 * w); o.scale.setScalar(Math.min(1, (1 - u) * 9)) }
      o.rotation.set(t * 0.4 + i, i, 0)
    }}>{ut ? <octahedronGeometry args={[0.13, 0]} /> : <capsuleGeometry args={[0.085, 0.16, 8, 14]} />}</Agnir>)}
    <Agnir n={9} litur="#ffd24a" ljos={0.4} f={(i, t, o) => { const k = Math.min(1, Math.max(0, L.current * 1.6 - i * 0.08)); if (k < 0.02) return false; if (i === 0) { o.position.set(lerp(-3.4, CYPV[0], k), lerp(2, CYPV[1], k), z); o.rotation.set(0, 0, 0.7 + 0.05 * Math.sin(t * 2)); o.scale.setScalar(1.25) } else { const a = i * 0.78 + t * 0.1; o.position.set(-0.4 + 2.6 * Math.cos(a), 0.25 + 2.3 * Math.sin(a) , z + 0.7); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(k) } }}><capsuleGeometry args={[0.1, 0.26, 8, 16]} /></Agnir>
    <Merki position={[1, 0.75, 0.9]} hlid={70} texti="CYP2D6" flokkur="lina" />
    <Merki position={lyf ? [CYPV[0], CYPV[1], z + 0.2] : [-3, 1.5, z]} hlid={lyf ? 130 : undefined} texti={lyf ? 'Flúoxetín situr fast' : 'Annað lyf kemur inn'} flokkur={lyf ? 'lina fremst' : 'daufur'} />
    {lyf ? <Merki position={[-3, -1.6, z]} texti="Safnast upp" flokkur="daufur" /> : <Merki position={[2.7, -1.35, z]} texti="Niðurbrotsefni" flokkur="daufur" />}
  </group>
}

/* ---------- Taugafruma sem róast ---------- */
/** Mjókkandi grein: rör sem byrjar vítt og endar grannt. */
function grein(k: P3[], r0: number, r1: number, v = 1) {
  const c = new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p))), n = 60, m = 18, g = new THREE.TubeGeometry(c, n, 1, m), a = g.attributes.position, q = new THREE.Vector3(), w = new THREE.Vector3()
  for (let i = 0; i <= n; i++) { c.getPointAt(i / n, q); const r = lerp(r0, r1, Math.pow(i / n, v)); for (let j = 0; j <= m; j++) { const h = i * (m + 1) + j; w.fromBufferAttribute(a, h).sub(q).multiplyScalar(r).add(q); a.setXYZ(h, w.x, w.y, w.z) } }
  g.computeVertexNormals(); return g
}
const BOLX = -0.9, ANGAR: P3[][] = [[[-1.7, 0.6, 0], [-2.6, 1.5, -0.1], [-3.5, 1.9, -0.4], [-4.6, 2.9, -0.7]], [[-1.9, -0.2, 0], [-3, -0.4, 0.1], [-4, -0.2, -0.2], [-5.2, -0.7, -0.5]], [[-1.5, -0.8, 0], [-2.1, -1.8, -0.1], [-2.9, -2.4, -0.3], [-3.6, -3.4, -0.5]], [[-0.6, 0.9, 0], [-0.4, 1.9, -0.1], [-0.8, 2.7, -0.4], [-0.5, 3.8, -0.7]]]
const GREINAR: P3[][] = [[[-3, 1.72, -0.2], [-3.3, 2.4, -0.3], [-3.2, 3.2, -0.5]], [[-3.6, -0.3, -0.1], [-4.1, -1, -0.3], [-4.8, -1.5, -0.6]], [[-0.62, 2.35, -0.2], [0.1, 2.9, -0.3], [0.4, 3.6, -0.6]]]
const SIMI: P3[] = [[-0.1, -0.15, 0], [0.9, -0.35, 0], [2.4, 0.1, 0], [4, -0.25, -0.2], [6.4, 0.2, -0.6]], GABAV: [number, number][] = [[0.62, 0.55], [2.35, 0.5], [-1.15, 0.5], [3.7, 0.45]]
function Rofrumur({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), g = useNet('mark-zolpidem'), ev = useVef({ a: '#7fa6d8', b: '#39588c', tid: 2.4, hryf: 0.03 })
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c78bd8', roughness: 0.35, transparent: true, opacity: 0.42, clearcoat: 0.7, side: THREE.DoubleSide, depthWrite: false }), []), sl = useVef({ a: '#f0d9b0', b: '#b08a5a', tid: 2, hryf: 0.02, gljai: 0.4 })
  const net = useMemo(() => { const bol = new THREE.IcosahedronGeometry(1.05, 24); bol.scale(1.12, 0.98, 0.9); bol.translate(BOLX, 0, 0); return { bol, ang: [...ANGAR.map((k) => grein(k, 0.42, 0.1, 0.55)), ...GREINAR.map((k) => grein(k, 0.15, 0.07))], simi: grein(SIMI, 0.34, 0.15, 0.4) } }, [])
  const kv = useMemo(() => ({ ang: ANGAR.map((k) => new THREE.CatmullRomCurve3([...k].reverse().map((p) => new THREE.Vector3(...p)))), simi: new THREE.CatmullRomCurve3(SIMI.map((p) => new THREE.Vector3(...p))) }), []), v = useMemo(() => new THREE.Vector3(), [])
  const s = useSkot(() => lerp(0.85, 3.6, L.current)), kl = useSkot(() => lerp(2.6, 0.7, L.current))
  const vid = GABAV.map(([a, z]) => { const x = BOLX + Math.cos(a) * 1.15, y = Math.sin(a) * 1.02; return { x, y, z: 0.35, a, k: z } })
  return <group position={sima ? [0.5, 0.95, 0] : [0.7, 0, 0]} scale={sima ? 0.62 : 1}>
    <mesh geometry={net.bol} material={e} raycast={() => null} renderOrder={3} />{net.ang.map((x, i) => <mesh key={i} geometry={x} material={e} raycast={() => null} renderOrder={3} />)}<mesh geometry={net.simi} material={e} raycast={() => null} renderOrder={3} />
    {[0.3, 0.52, 0.74].map((u) => { kv.simi.getPointAt(u, v); const d = kv.simi.getTangentAt(u); return <mesh key={u} position={[v.x, v.y, v.z]} rotation={[0, 0, Math.atan2(d.y, d.x) + Math.PI / 2]} material={sl} raycast={() => null}><capsuleGeometry args={[0.3, 0.75, 16, 28]} /></mesh> })}
    <Kjarni p={[BOLX, 0, -0.1]} r={0.42} />
    {vid.map((q, i) => <group key={i} position={[q.x, q.y, q.z]} rotation={[0, 0, q.a - Math.PI / 2]} scale={0.17}><mesh geometry={g.mark} material={ev} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#dbe8fa" /></group>)}
    {/* Hvatning berst inn eftir gripluöngunum, jafnt með og án lyfs */}
    <Agnir n={56} litur="#fff0a8" ljos={1.1} r={0.06} f={(i, t, o) => { const k = i % 4, u = (Math.floor(i / 28) * 0.5 + k * 0.23 + t * 0.42 + slembi(i, 200) * 0.09) % 1; kv.ang[k].getPointAt(u, v); const b = 0.08 + 0.14 * u; o.position.set(v.x + (slembi(i, 201) - 0.5) * b, v.y + (slembi(i, 202) - 0.5) * b, v.z + 0.1); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    {/* Taugaboðið út eftir símanum */}
    <Agnir n={6 * 22} litur="#ffd24a" ljos={1.5} r={0.085} f={(i, _t, o) => { const k = i % 6, u = (s.current.t - s.current.a[k] - slembi(i, 203) * 0.13) / 1.25; if (u < 0 || u > 1) return false; kv.simi.getPointAt(u, v); const a = slembi(i, 204) * 6.283, r = 0.24; o.position.set(v.x, v.y + Math.cos(a) * r, v.z + Math.sin(a) * r + 0.15); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 10)) }} />
    {/* Klóríð inn um viðtakana */}
    <Agnir n={72} litur="#6fe08a" ljos={0.5} r={0.06} f={(i, t, o) => { const k = i % 6, q = vid[(i * 5 + k) % 4], u = (kl.current.t - kl.current.a[k] - slembi(i, 205) * 0.5) / 1.6; if (u < 0 || u > 1) return false; const d = lerp(1.1, -0.62, u), b = 0.1 + 0.5 * mjuk(0.15, 0.9, Math.abs(d)); o.position.set(q.x + Math.cos(q.a) * d + (slembi(i, 206) - 0.5) * b, q.y + Math.sin(q.a) * d + (slembi(i, 207) - 0.5) * b, q.z + 0.12); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * (0.9 + 0.1 * Math.sin(t + i))) }} />
    <Agnir n={40} litur="#6fe08a" ljos={0.35} r={0.06} f={(i, t, o) => { if (slembi(i, 208) > 0.12 + 0.88 * L.current) return false; const a = slembi(i, 209) * 6.283, r = 0.5 + 0.36 * slembi(i, 210); o.position.set(BOLX + Math.cos(a) * r + 0.04 * Math.sin(t * 1.3 + i), Math.sin(a) * r * 0.9 + 0.04 * Math.cos(t + i), 0.35 * slembi(i, 211)) }} />
    <Agnir n={8} litur="#ffe15a" ljos={0.4} f={(i, t, o) => { if (L.current < 0.05) return false; const q = vid[i % 4]; if (i < 4) { o.position.set(q.x + Math.cos(q.a) * 0.42 - Math.sin(q.a) * 0.2, q.y + Math.sin(q.a) * 0.42 + Math.cos(q.a) * 0.2, q.z + 0.12); o.rotation.set(0, 0, q.a) } else { o.position.set(q.x + Math.cos(q.a) * 1.3 + 0.3 * Math.sin(t * 0.6 + i), q.y + Math.sin(q.a) * 1.2 + 0.2 * Math.cos(t * 0.7 + i), 0.6); o.rotation.set(t, i, 0) } o.scale.setScalar(L.current) }}><capsuleGeometry args={[0.05, 0.12, 8, 14]} /></Agnir>
    <Merki position={[-0.75, 2.75, 0.2]} hlid={60} texti="Hvatning frá öðrum frumum" flokkur="lina" />
    <Merki position={[vid[1].x, vid[1].y + 0.3, 0.6]} hlid={90} texti={lyf ? 'Meira klóríð inn' : 'GABA-viðtaki'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[3.2, -0.9, 0.2]} texti={lyf ? 'Fá taugaboð út' : 'Tíð taugaboð út'} flokkur="fremst" />
  </group>
}
/* ---------- Nóttin: lyfið í blóði frá háttatíma til morguns ---------- */
/** Mesti styrkur í ng/ml og hve hratt hann fellur á klukkustund. Fellur saman við mæld meðaltöl eftir 8 tíma. */
const NOTT = { kk: [154, 0.297], kvk: [173, 0.267] } as const, NST = 72, NTM = 12
const nstyrkur = (h: number, [c, k]: readonly [number, number]) => { const ka = 4, f = (x: number) => Math.exp(-k * x) - Math.exp(-ka * x), tm = Math.log(ka / k) / (ka - k); return h <= 0 ? 0 : (c * f(h)) / f(tm) }
const LSOL = new THREE.Color('#ffc845'), nx = (h: number) => -3.6 + (h / NTM) * 7.4
function Nottin({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useRef(0), sl = useRef(lyf), [st, setSt] = useState(0), sf = useRef(0), hn = useRef<THREE.Group>(null), sol = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d9e0f5', emissive: '#d9e0f5', emissiveIntensity: 0.35, roughness: 0.9 }), [])
  const h = () => Math.min(NTM, Math.max(0, T.current - 0.6) * 1.35), A = lyf ? NOTT.kvk : NOTT.kk, B = lyf ? NOTT.kk : NOTT.kvk
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); const n = h(), i = Math.floor(n); if (i !== sf.current) { sf.current = i; setSt(i) } const d = mjuk(7.2, 9.5, n); if (hn.current) hn.current.position.set(nx(n), 2.2 + 0.55 * Math.sin((n / NTM) * Math.PI), -0.6); sol.color.set('#d9e0f5').lerp(LSOL, d); sol.emissive.copy(sol.color); sol.emissiveIntensity = 0.35 + 0.75 * d })
  const klst = (23 + st) % 24
  return <group position={sima ? [0.45, 0.95, 0] : [0.75, -0.1, 0]} rotation={[0.16, -0.2, 0]} scale={sima ? 0.6 : 1}>
    <mesh position={[0.1, -1.76, 0]} raycast={() => null}><boxGeometry args={[7.9, 0.1, 1.9]} /><meshPhysicalMaterial color="#2c2440" roughness={0.45} clearcoat={0.5} /></mesh>
    {[A, B].map((k, j) => <Agnir key={j} n={NST} litur={(j === 0) === lyf ? '#ff9ac0' : '#7fb8ff'} ljos={j ? 0.03 : 0.3} f={(i, _t, o) => { const t = ((i + 0.5) / NST) * NTM, u = mjuk(t - 0.1, t + 0.35, h()); if (u <= 0) return false; const y = Math.max(0.02, (nstyrkur(t, k) / 173) * 3.1) * u; o.position.set(nx(t), -1.7 + y / 2, j ? -0.45 : 0.4); o.scale.set(1, y, 1) }}><boxGeometry args={[0.084, 1, 0.55]} /></Agnir>)}
    <group ref={hn}><mesh material={sol} raycast={() => null}><sphereGeometry args={[0.34, 36, 24]} /></mesh></group>
    {[0, 4, 8, 12].map((t) => <Merki key={t} position={[nx(t), -2.1, 0.9]} texti={`kl. ${String((23 + t) % 24).padStart(2, '0')}`} flokkur="daufur" />)}
    <Merki position={[nx(5.2), 1.2, 0.4]} texti={`kl. ${String(klst).padStart(2, '0')}: ${Math.round(nstyrkur(st, A))} ng/ml`} flokkur="fremst" />
  </group>
}

/* ---------- Þarmaveggur með æð undir ---------- */
const THF = Array.from({ length: 26 }, (_, i) => [(i % 13 - 6) * 0.78 + (i > 12 ? 0.39 : 0), i > 12 ? -0.85 : 0] as const)
function Tharmaveggur({ bursti = true }: { bursti?: boolean }) {
  const e = useVef({ a: '#e6a08e', b: '#a0564e', tid: 2.4, hryf: 0.02, gljai: 0.5 }), k = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }), g = useMemo(() => new RoundedBoxGeometry(0.74, 1.6, 0.8, 5, 0.17), [])
  return <group>
    {THF.map(([x, z], i) => <group key={i} position={[x, -1.75, z]}><mesh geometry={g} material={e} raycast={() => null} /><mesh position={[0, -0.32, 0.27]} scale={[1, 1.25, 0.8]} material={k} raycast={() => null}><sphereGeometry args={[0.19, 22, 16]} /></mesh></group>)}
    {bursti && <Agnir n={26 * 12} litur="#f0b8a6" f={(i, t, o) => { const [x, z] = THF[Math.floor(i / 12)], j = i % 12; o.position.set(x + ((j % 4) - 1.5) * 0.165, -0.85, z + (Math.floor(j / 4) - 1) * 0.22); o.rotation.z = 0.12 * Math.sin(t * 1.6 + x * 1.5) }}><capsuleGeometry args={[0.055, 0.2, 6, 10]} /></Agnir>}
    <group position={[0, -3.2, -0.3]}><Aedabutur y={0} r={0.45} l={15} korn={26} /></group>
  </group>
}
/* ---------- Kornið klofnar í sýru ---------- */
const KORNP: P3[] = [[-2.6, 1.5, 0.1], [-0.5, 2.2, -0.3], [1.5, 1.2, 0.2], [3.3, 2.1, -0.2]], KULA = Array.from({ length: 30 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 30, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r] as P3 })
function Klofnun({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useRef(0), sl = useRef(lyf)
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05) })
  const mid = (k: number, t: number): P3 => [KORNP[k][0] + 0.12 * Math.sin(t * 0.5 + k), KORNP[k][1] + 0.14 * Math.sin(t * 0.7 + k * 2), KORNP[k][2]]
  return <group position={sima ? [0.4, 1.1, 0] : [0.7, 0.2, 0]} scale={sima ? 0.6 : 1}>
    <Tharmaveggur bursti={false} />
    <Agnir n={4 * 18} litur="#6f778a" f={(i, t, o) => { const k = Math.floor(i / 18), q = KULA[(i % 18) + 6], m = mid(k, t), s = sl.current ? mjuk(2.5, 6, T.current) : 0, r = 0.34 + 0.07 * s; o.position.set(m[0] + q[0] * r, m[1] + q[1] * r - 0.5 * s, m[2] + q[2] * r); o.rotation.set(i, i * 2, 0) }}><icosahedronGeometry args={[0.17, 0]} /></Agnir>
    <Agnir n={4 * 30} litur="#ffd24a" ljos={0.25} f={(i, t, o) => {
      const k = Math.floor(i / 30), q = KULA[i % 30], m = mid(k, t), h = 1.6 + slembi(i, 220) * 5, w = sl.current ? (T.current - h) / 4.5 : 0
      if (w <= 0) { o.position.set(m[0] + q[0] * 0.55, m[1] + q[1] * 0.55, m[2] + q[2] * 0.55); o.rotation.set(q[1] * 2, i, q[0] * 2); return }
      const u = w % 1, x = KORNP[k][0] + (slembi(i, 221) - 0.5) * 3; o.position.set(lerp(m[0] + q[0] * 0.55, x, mjuk(0, 0.5, u)), lerp(m[1] + q[1] * 0.55, -3.2, mjuk(0, 1, u)), lerp(m[2] + q[2] * 0.55, 0.55, mjuk(0, 0.45, u))); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, (1 - u) * 9))
    }}><capsuleGeometry args={[0.06, 0.1, 8, 14]} /></Agnir>
    <Agnir n={70} litur="#e6ff4a" ljos={0.7} r={0.05} f={(i, t, o) => { const u = sl.current ? mjuk(0, 1.6, T.current - slembi(i, 222)) : 0; if (u < 0.02) return false; o.position.set((slembi(i, 223) - 0.5) * 9 + 0.2 * Math.sin(t + i), 0.1 + slembi(i, 224) * 3.2 + 0.2 * Math.cos(t * 0.8 + i), (slembi(i, 225) - 0.4) * 1.6); o.scale.setScalar(u) }} />
    <Merki position={[KORNP[2][0], KORNP[2][1] + 0.35, 0.6]} hlid={60} texti={lyf ? 'Bismút verður eftir' : 'Heilt korn'} flokkur="lina" />
    {lyf && <Merki position={[-1.6, -0.35, 0.8]} texti="Salisýlat fer í blóðið" flokkur="fremst" />}
    <Merki position={[3.4, -3.2, 0.4]} texti="Æð" flokkur="daufur" />
  </group>
}
/* ---------- Bakteríur, eiturefni og vatn ---------- */
const BAKT: { p: P3; a: number }[] = [{ p: [-3, 1.7, 0], a: 0.35 }, { p: [-1.1, 2.5, -0.4], a: -0.3 }, { p: [0.7, 1.4, 0.2], a: 0.15 }, { p: [2.5, 2.4, -0.3], a: -0.5 }, { p: [3.7, 1.1, 0.1], a: 0.6 }]
function Eiturefni({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.45), e = useVef({ a: '#8fd06a', b: '#3f7a35', tid: 2.6, hryf: 0.03, gljai: 0.5 }), gr = useRef<(THREE.Group | null)[]>([]), tt = useRef(0)
  const svipa = useMemo(() => [0, 1, 2].map((k) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 14 }, (_, i) => new THREE.Vector3(-0.6 - i * 0.1, (k - 1) * 0.12 * (1 + i * 0.12) + 0.09 * Math.sin(i * 0.95 + k), 0.07 * Math.cos(i * 0.95 + k)))), 50, 0.018, 8)), [])
  const lif = (k: number) => Math.max(0, 1 - mjuk(0.35 + k * 0.1, 0.75 + k * 0.05, L.current) * (k % 2 ? 1 : 0.55))
  const stad = (k: number, t: number): P3 => { const h = 0.35 + 0.65 * lif(k); return [BAKT[k].p[0] + 0.25 * h * Math.sin(t * 0.6 + k * 2), BAKT[k].p[1] + 0.16 * h * Math.cos(t * 0.8 + k), BAKT[k].p[2]] }
  useFrame((_, dt) => { tt.current += Math.min(dt, 0.05); gr.current.forEach((m, k) => { if (!m) return; const p = stad(k, tt.current), l = lif(k); m.position.set(...p); m.rotation.z = BAKT[k].a + 0.1 * l * Math.sin(tt.current * 1.3 + k); m.scale.setScalar(Math.max(0.001, mjuk(0.02, 0.3, l) * (0.75 + 0.25 * l))) }) })
  return <group position={sima ? [0.4, 1.1, 0] : [0.7, 0.2, 0]} scale={sima ? 0.6 : 1}>
    <Tharmaveggur />
    {BAKT.map((b, k) => <group key={k} ref={(m) => { gr.current[k] = m }} position={b.p}><mesh rotation={[0, 0, Math.PI / 2]} material={e} raycast={() => null}><capsuleGeometry args={[0.29, 0.75, 20, 32]} /></mesh>{svipa.map((x, i) => <mesh key={i} geometry={x} material={e} raycast={() => null} />)}</group>)}
    <Agnir n={80} litur="#ff5ad0" ljos={0.6} f={(i, t, o) => {
      const k = i % 5, u = (slembi(i, 230) + t * 0.1) % 1, p = stad(k, t), fast = slembi(i, 231) < L.current; if (slembi(i, 232) > lif(k) + 0.15) return false
      const v = fast ? Math.min(u, 0.42) : u, x = p[0] + (slembi(i, 233) - 0.5) * 2.4; o.position.set(lerp(p[0], x, mjuk(0, 0.6, v)), lerp(p[1] - 0.2, -0.68, mjuk(0, 0.72, v)), lerp(p[2] + 0.2, 0.3 - 0.5 * slembi(i, 234), v)); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 8))
    }}><octahedronGeometry args={[0.105, 0]} /></Agnir>
    <Agnir n={90} litur="#6f778a" f={(i, t, o) => {
      const s = mjuk(0.002 * i, 0.2 + 0.004 * i, L.current); if (s < 0.02) return false
      if (i < 50) { const k = i % 5, l = lif(k); if (l < 0.3 && k % 2) { o.position.set(BAKT[k].p[0] + (slembi(i, 235) - 0.5) * 1.5, BAKT[k].p[1] - 0.4 + (slembi(i, 236) - 0.5) + 0.08 * Math.sin(t + i), 0.2) } else { const p = stad(k, t), a = slembi(i, 237) * 6.283, d = (slembi(i, 238) - 0.5) * 0.95, r = 0.3, c = Math.cos(BAKT[k].a), n = Math.sin(BAKT[k].a), y = Math.cos(a) * r; o.position.set(p[0] + c * d - n * y, p[1] + n * d + c * y, p[2] + Math.abs(Math.sin(a)) * r) } }
      else o.position.set((slembi(i, 239) - 0.5) * 9 + 0.15 * Math.sin(t * 0.7 + i), -0.2 + slembi(i, 240) * 3.4 + 0.12 * Math.cos(t * 0.6 + i), (slembi(i, 241) - 0.4) * 1.4)
      o.rotation.set(i, i * 2 + 0.3 * t, 0); o.scale.setScalar(s)
    }}><icosahedronGeometry args={[0.095, 0]} /></Agnir>
    <Agnir n={110} litur="#6fc8ff" ljos={0.35} r={0.075} f={(i, t, o) => { if (slembi(i, 242) < L.current * 0.85) return false; const u = (slembi(i, 243) + t * 0.13) % 1, x = (slembi(i, 244) - 0.5) * 9.6; o.position.set(x + 0.15 * Math.sin(t + i), lerp(-1.6, 1.3 + slembi(i, 245) * 1.6, u), lerp(0.42, 0.75, u) - 0.5 * slembi(i, 246)); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Merki position={[BAKT[2].p[0] + 0.2, BAKT[2].p[1] + 0.25, 0.5]} hlid={60} texti={lyf ? 'Bismút á bakteríu' : 'Baktería losar eiturefni'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-2.4, -0.3, 0.9]} texti={lyf ? 'Minna vatn út' : 'Vatn streymir út'} flokkur="fremst" />
  </group>
}

/* ---------- Skella rifnar í slagæð og blóðflögur safnast að ---------- */
const AEDX = 0.7, aedarlag = (r0: number, r1: number) => { const s = new THREE.Shape(), a0 = THREE.MathUtils.degToRad(222), a1 = THREE.MathUtils.degToRad(462); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); const q = new THREE.ExtrudeGeometry(s, { depth: 13, bevelEnabled: false, curveSegments: 70, steps: 40 }); q.translate(0, 0, -6.5); q.rotateY(Math.PI / 2); return q }
/** Slagæð opin að framan með þykku vöðvalagi. */
function OpinSlagaed() {
  const geo = useMemo(() => [aedarlag(TR, TR + 0.1), aedarlag(TR + 0.1, TR + 0.62), aedarlag(TR + 0.62, TR + 0.8)], []), a = useVef({ a: '#e08a86', b: '#a8484c', tid: 2.6, hryf: 0.012, gljai: 0.7, tvihlida: true }), b = useVef({ a: '#b04a4e', b: '#6e2430', tid: 6, hryf: 0.03, gljai: 0.25, tvihlida: true }), c = useVef({ a: '#d8b08a', b: '#8a5e48', tid: 4, hryf: 0.03, gljai: 0.2, tvihlida: true })
  return <>{geo.map((g, i) => <mesh key={i} geometry={g} material={[a, b, c][i]} raycast={() => null} />)}</>
}
/** Yfirborð skellunnar, eða æðaveggsins þar sem skellan er ekki. */
const skelluY = (x: number, z: number) => { const q = 1 - ((x - AEDX) / 1.75) ** 2 - (z / 1.35) ** 2; return Math.max(-Math.sqrt(Math.max(0.05, TR * TR - z * z)), q > 0 ? -TR + 0.95 * Math.sqrt(q) : -9) }
const FLP = Array.from({ length: 118 }, (_, i) => { const p = TKULA(i, 250); if (i % 3 === 0) p.normalize().multiplyScalar(0.96); p.z = Math.abs(p.z) * (i % 5 ? 1 : -0.6); return p }).sort((a, b) => a.length() + a.y * 0.4 - b.length() - b.y * 0.4)
const FLN = 13
function Slagtappi({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), T = useRef(0), sl = useRef(lyf), S = useRef({ g: 0, f: 0 }), hopur = useRef<THREE.Group>(null), [lokud, setLokud] = useState(false), lo = useRef(false)
  const sk = useVef({ a: '#c2a24a', b: '#7a5c26', tid: 3, hryf: 0.05, gljai: 0.35 }), rifa = useVef({ a: '#7c2430', b: '#4a1018', tid: 5, hryf: 0.05, gljai: 0.2 })
  const sg = useMemo(() => new THREE.SphereGeometry(1, 60, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), []), rg = useMemo(() => { const c = new THREE.CatmullRomCurve3([-0.62, -0.35, -0.12, 0.14, 0.4, 0.66].map((x, i) => new THREE.Vector3(AEDX + x, skelluY(AEDX + x, 0.28 + (i % 2 ? 0.13 : -0.07)) + 0.005, 0.28 + (i % 2 ? 0.13 : -0.07)))); return new THREE.TubeGeometry(c, 60, 0.085, 10) }, [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), s = S.current; if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += d
    const t = T.current % 20; s.g = lyf ? mjuk(0.5, 4, T.current) * (FLN / FLP.length) : Math.min(1, 0.09 * mjuk(0.5, 2.5, t) + 0.91 * mjuk(2.5, 12, t)) * (1 - mjuk(19, 20, t)); s.f += d * (lyf ? 1 : 1 - 0.93 * mjuk(0.35, 0.95, s.g))
    const k = 1 - 0.13 * (lyf ? 0 : mjuk(0.1, 0.7, s.g)); hopur.current?.scale.set(1, k, k); const n = !lyf && s.g > 0.9; if (n !== lo.current) { lo.current = n; setLokud(n) }
  })
  const flstad = (i: number, o: THREE.Vector3) => { const p = FLP[i], z = p.z * 1.3, x = AEDX + 0.05 + p.x * 1.55; o.set(x, Math.min(TR - 0.12 - 0.3 * z * z, skelluY(x, z) + 0.06 + p.y * 2.15), z) }
  const renna = (i: number, r: number, o: THREE.Vector3) => {
    const u = (slembi(i, 260) + S.current.f * 0.075 * (0.8 + 0.4 * slembi(i, 261))) % 1, a = slembi(i, 262) * 6.283, q = Math.sqrt(slembi(i, 263)) * (TR - r), x = -6.2 + u * 12.4, z = Math.min(0.95, Math.cos(a) * q), dx = (x - AEDX) / 1.7, hae = Math.abs(dx) < 1 ? Math.sqrt(1 - dx * dx) * 2.1 * mjuk(0, 1, S.current.g) : 0, m = skelluY(x, z) + hae + r
    o.set(x, lerp(m, Math.max(m, TR - r), Math.min(1, Math.max(0, (Math.sin(a) * q + TR) / (2 * TR)))), z); return Math.min(1, u * 14, (1 - u) * 14) * (m > TR - r * 0.2 ? 0 : 1)
  }
  return <group position={sima ? [0.3, 1, 0] : [0.7, 0.2, 0]} rotation={[0.16, -0.16, 0]} scale={sima ? 0.66 : 0.98}><group ref={hopur}>
    <OpinSlagaed />
    <mesh geometry={sg} material={sk} position={[AEDX, -TR, 0]} scale={[1.75, 0.95, 1.35]} raycast={() => null} /><mesh geometry={rg} material={rifa} raycast={() => null} />
    <Agnir n={95} litur="#b81a26" ljos={0.2} f={(i, t, o) => { const k = renna(i, 0.24, o.position); o.rotation.set(t * 0.5 * (1 - 0.8 * S.current.g) + i, i, i * 2); o.scale.setScalar(0.24 * k) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={26} litur="#d6a850" ljos={0.05} f={(i, t, o) => { const k = renna(i + 400, 0.16, o.position); o.rotation.set(i + t * 0.4, i, i * 2); o.scale.setScalar(0.15 * k) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    <Agnir n={FLP.length} litur="#d6a850" ljos={0.03} f={(i, _t, o) => { const k = Math.min(1, Math.max(0, (S.current.g * FLP.length - i) / 2)); if (k <= 0) return false; flstad(i, o.position); o.position.x -= 1.6 * (1 - k); o.position.y += 0.7 * (1 - k); o.rotation.set(i * 1.3, i, i * 0.7); o.scale.setScalar(0.235 * Math.min(1, k * 3)) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    <Agnir n={lyf ? 0 : 60} litur="#ff5ad0" ljos={0.8} r={0.05} f={(i, t, o) => { const n = Math.floor(S.current.g * FLP.length); if (n < 4 || slembi(i, 270) > 0.35 + S.current.g) return false; const u = (slembi(i, 271) + t * 0.3) % 1, a = (slembi(i, 272) - 0.5) * 2.6; flstad(Math.floor(slembi(i, 273) * n), o.position); o.position.x += Math.sin(a) * u * 1.6; o.position.y = Math.min(TR - 0.1, o.position.y + Math.cos(a) * u * 1); o.position.z += 0.25 + 0.5 * u; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
  </group>
    <Merki position={[AEDX - 1.35, -1.4, 0.75]} hlid={-130} texti="Skella í æðaveggnum" flokkur="lina" />
    <Merki position={lyf ? [AEDX + 0.35, -0.45, 0.8] : [AEDX + 0.5, 0.35, 0.9]} hlid={45} texti={lyf ? 'Aðeins fáar flögur festast' : lokud ? 'Æðin er stífluð' : 'Flögur hópast að'} flokkur="lina fremst" />
  </group>
}
/* ---------- Blóðflögum skipt út eftir síðustu töflu ---------- */
const DFL = Array.from({ length: 46 }, (_, i) => ({ d: 2 + 12 * ((i * 17) % 46 + 0.5) / 46, a: slembi(i, 280) * 6.283, q: Math.sqrt(slembi(i, 281)) * (TR - 0.35), u: (i + 0.5) / 46 })), MK: P3 = [-2.2, 1.75, 0]
function Flogudagar({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), T = useRef(0), sl = useRef(lyf), [dagur, setDagur] = useState(0), df = useRef(0), mk = useRef<THREE.Group>(null)
  const umfr = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c79ad8', transparent: true, opacity: 0.42, roughness: 0.35, clearcoat: 0.5, depthWrite: false }), []), kj = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.03, gljai: 0.4 })
  const ug = useMemo(() => { const q = new THREE.IcosahedronGeometry(1, 20), p = q.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const k = 1 + 0.09 * Math.sin(v.x * 7 + 1) * Math.cos(v.y * 6) + 0.05 * Math.sin(v.z * 11 + v.x * 5); p.setXYZ(i, v.x * k, v.y * k, v.z * k) } q.computeVertexNormals(); return q }, [])
  const d = () => (sl.current ? Math.min(14, Math.max(0, T.current - 1.2) * 1.05) : 0)
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); const n = Math.floor(d() + 0.001); if (n !== df.current) { df.current = n; setDagur(n) } if (mk.current) { mk.current.rotation.y = 0.25 * Math.sin(T.current * 0.3); mk.current.scale.setScalar(1 + 0.012 * Math.sin(T.current * 1.4)) } })
  const stad = (i: number, t: number, o: THREE.Vector3) => { const q = DFL[i], u = (q.u + t * 0.012) % 1; o.set(-5.6 + u * 11.2, Math.sin(q.a) * q.q, Math.min(0.9, Math.cos(q.a) * q.q)); return Math.min(1, u * 16, (1 - u) * 16) }
  const gamalt = (i: number) => 1 - mjuk(DFL[i].d - 0.7, DFL[i].d, d()), nytt = (i: number) => mjuk(DFL[i].d - 0.5, DFL[i].d + 0.6, d()), v = useMemo(() => new THREE.Vector3(), []), P = useMemo(() => new THREE.Vector3(MK[0] + 0.5, MK[1] + 1.15 - 0.5, 0.6), [])
  return <group position={sima ? [0.3, 0.75, 0] : [0.7, 0, 0]} scale={sima ? 0.66 : 1.05}>
    <group position={[0, -1.15, 0]} rotation={[0.12, 0, 0]}><OpinSlagaed />
      <Agnir n={70} litur="#a81824" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 290) + t * 0.02) % 1, a = slembi(i, 291) * 6.283, q = Math.sqrt(slembi(i, 292)) * (TR - 0.24); o.position.set(-5.8 + u * 11.6, Math.sin(a) * q, Math.min(0.35, Math.cos(a) * q)); o.rotation.set(i + t * 0.2, i, i * 2); o.scale.setScalar(0.2 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
      <Agnir n={46} litur="#7d7a96" f={(i, t, o) => { const k = stad(i, t, o.position) * gamalt(i); if (k < 0.01) return false; o.rotation.set(1 + 0.4 * Math.sin(t * 0.4 + i), i, 0.3 * Math.sin(i)); o.scale.setScalar(0.27 * k) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
      <Agnir n={46} litur="#ff8a3c" ljos={0.7} f={(i, t, o) => { const k = stad(i, t, o.position) * gamalt(i); if (k < 0.01) return false; o.position.z += 0.24; o.scale.setScalar(k) }}><sphereGeometry args={[0.065, 14, 10]} /></Agnir>
      <Agnir n={46} litur="#e0b050" ljos={0.12} f={(i, t, o) => { const n = nytt(i); if (n < 0.01) return false; const k = stad(i, t, v); o.position.lerpVectors(P, v, n); o.position.z += 0.9 * Math.sin(n * Math.PI); o.rotation.set(1 + 0.4 * Math.sin(t * 0.4 + i), i, 0.3 * Math.sin(i)); o.scale.setScalar(0.28 * Math.min(1, n * 6) * Math.max(k, 1 - n)) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
      {/* Á lyfinu: hver ný flaga hittir næstu töflu og dofnar */}
      {[0, 1].map((e) => <Agnir key={e} n={5} litur={e ? '#7d7a96' : '#e0b050'} ljos={e ? 0 : 0.12} f={(i, t, o) => { if (sl.current) return false; const u = (i / 5 + t * 0.07) % 1, hitt = u > 0.55; if (hitt !== !!e) return false; v.set(-1.4 + i * 0.95, 0.2 + 0.4 * Math.sin(i * 2), 1); o.position.lerpVectors(P, v, mjuk(0, 0.5, u)); o.rotation.set(1.1, i, 0.2); o.scale.setScalar(0.28 * Math.min(1, u * 10, (1 - u) * 8)) }}><primitive object={g.flaga} attach="geometry" /></Agnir>)}
      <Agnir n={26} litur="#ffd24a" ljos={0.35} f={(i, t, o) => { if (sl.current && T.current > 1.6) return false; const u = (slembi(i, 293) + t * 0.05) % 1; o.position.set(-5.4 + u * 10.8, (slembi(i, 294) - 0.5) * 2.2, 0.6 + 0.5 * slembi(i, 295)); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9) * (sl.current ? 1 - mjuk(0.2, 1.6, T.current) : 1)) }}><capsuleGeometry args={[0.05, 0.12, 8, 12]} /></Agnir>
    </group>
    <group position={MK}><group ref={mk}><mesh geometry={ug} material={umfr} scale={[1.35, 1.05, 1.05]} raycast={() => null} renderOrder={3} /><mesh geometry={g.risakjarni} material={kj} scale={0.75} raycast={() => null} /></group></group>
    <Merki position={[MK[0] + 1.1, MK[1] + 0.35, 0.5]} hlid={50} texti="Risakjarnafruma í beinmerg" flokkur="lina" />
    <Merki position={sima ? [2.4, 0.75, 0.6] : [2.9, 1.35, 0.6]} texti={!lyf ? 'Tekið daglega' : dagur ? `Dagur ${dagur}` : 'Síðasta taflan'} flokkur="fremst" />
  </group>
}

/* ---------- Nýrungurinn með stíflaða saltferju ---------- */
function Lykkjan({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), [gildi, setGildi] = useState<boolean | null>(null)
  useEffect(() => { NYRA.syki = false; NYRA.adh = 0.8; NYRA.a = 0.8; NYRA.stifla = lyf ? 1 : 0; setGildi(lyf); return () => { NYRA.stifla = 0; NYRA.adh = 0.5 } }, [lyf])
  return <group position={sima ? [-0.35, 1.75, 0] : [0.75, 0.75, 0]} scale={sima ? 0.4 : 0.57}>
    {gildi !== null && <Nyrungur key={String(gildi)} efni={SALTVATN} vatnslag />}
    <Merki position={[1.3, -1.6, 0.3]} hlid={-140} texti={lyf ? 'Saltið kemst ekki út' : 'Salt fer út í merginn'} flokkur="lina fremst" />
    <Merki position={[-3.7, 5.1, 0.3]} texti="Æðahnoðri" flokkur="daufur" />
  </group>
}
const SALTVATN: EfniId[] = ['natrium', 'vatn']
/* ---------- Vökvi í lungnablöðrum ---------- */
const LBR = 1.75, LBP: P3[] = [[-2.15, 0.85, 0], [2.05, 0.95, -0.15]]
/** Vökvi neðst í kúlu. haed er frá -1 (tómt) til 1 (full). */
function Pollur({ haed }: { haed: () => number }) {
  const R = LBR - 0.06, NU = 22, NA = 56, m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#6fc3ea', transparent: true, opacity: 0.6, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), [])
  const g = useMemo(() => { const q = new THREE.BufferGeometry(), I: number[] = []; q.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NU + 7) * (NA + 1) * 3), 3)); for (let i = 0; i < NU + 6; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j; I.push(a, a + 1, a + NA + 1, a + 1, a + NA + 2, a + NA + 1) } q.setIndex(I); return q }, [])
  useFrame(({ clock }) => {
    const h = Math.max(-0.995, haed()) * R, p = g.attributes.position as THREE.BufferAttribute, t = clock.elapsedTime, a1 = Math.acos(-h / R)
    for (let i = 0, k = 0; i < NU + 7; i++) for (let j = 0; j <= NA; j++, k++) {
      const a = (j / NA) * Math.PI * 2; let r: number, y: number
      if (i <= NU) { const f = (i / NU) * a1; r = Math.sin(f) * R; y = -Math.cos(f) * R } else { r = Math.sin(a1) * R * (1 - (i - NU) / 6); y = h }
      const x = Math.cos(a) * r, z = Math.sin(a) * r; if (i >= NU) y += 0.035 * Math.sin(x * 2.6 + t * 1.7) * Math.cos(z * 2.2 + t * 1.2) * (1 - (r / R) ** 4); p.setXYZ(k, x, y, z)
    }
    p.needsUpdate = true; g.computeVertexNormals()
  })
  return <mesh geometry={g} material={m} raycast={() => null} renderOrder={3} />
}
function Lungnabjugur({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), H = useMjukt(lyf ? -0.985 : 0.12, 0.35), L = useMjukt(lyf ? 1 : 0, 0.4), B = useRef<(THREE.Group | null)[]>([])
  const e = useVef({ a: '#e8a59a', b: '#a8565c', tid: 2.6, hryf: 0.02, gljai: 0.5, tvihlida: true }), kj = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }), skel = useMemo(() => new THREE.SphereGeometry(LBR, 64, 48, Math.PI, Math.PI), []), rond = useMemo(() => new THREE.TorusGeometry(LBR, 0.075, 16, 90), [])
  const bogi = useMemo(() => new THREE.CatmullRomCurve3(([[-6.4, -2.15, 0.25], [-4.3, -1.75, 0.3], [-2.2, -1.62, 0.35], [-0.1, -1.95, 0.3], [2, -1.55, 0.3], [4.2, -1.75, 0.3], [6.4, -2.3, 0.2]] as P3[]).map((p) => new THREE.Vector3(...p))), []), rg = useMemo(() => new THREE.TubeGeometry(bogi, 160, 0.56, 32), [bogi]), rm = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8505a', transparent: true, opacity: 0.32, roughness: 0.25, clearcoat: 0.6, depthWrite: false }), []), bf = useNet('blodfrumur'), v = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ clock }) => B.current.forEach((g, i) => { if (g) g.scale.setScalar(1 + (0.012 + 0.03 * L.current) * Math.sin(clock.elapsedTime * 1.3 + i * 0.3)) }))
  return <group position={sima ? [0.35, 1.05, 0] : [0.75, 0.25, 0]} scale={sima ? 0.62 : 1}>
    {LBP.map((p, i) => <group key={i} position={p}><group ref={(m) => { B.current[i] = m }}>
      <mesh geometry={skel} material={e} raycast={() => null} /><mesh geometry={rond} material={e} raycast={() => null} />
      {[0.5, 1.7, 2.9, 4.1, 5.4].map((a, k) => <mesh key={k} position={[Math.cos(a + i) * LBR, Math.sin(a + i) * LBR, 0.03]} rotation={[0, 0, a + i]} scale={[0.55, 1.5, 0.7]} material={kj} raycast={() => null}><sphereGeometry args={[0.13, 18, 14]} /></mesh>)}
      <Pollur haed={() => H.current} />
    </group></group>)}
    <mesh geometry={rg} material={rm} raycast={() => null} renderOrder={4} />
    <Agnir n={34} litur="#c8262c" ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 300) + t * 0.035) % 1; bogi.getPoint(u, o.position); o.position.y += (slembi(i, 301) - 0.5) * 0.6; o.position.z += (slembi(i, 302) - 0.5) * 0.5; o.rotation.set(t * 0.5 + i, i, i * 2); o.scale.setScalar(0.21 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={48} litur="#6fc8ff" ljos={0.4} r={0.06} f={(i, t, o) => { const inn = slembi(i, 303) < L.current, u0 = (slembi(i, 304) + t * 0.11) % 1, u = inn ? 1 - u0 : u0, b = LBP[i % 2]; if (inn && H.current < -0.93) return false; bogi.getPoint(((b[0] + 6.4 + (slembi(i, 305) - 0.5) * 2) / 12.8), v); o.position.set(lerp(v.x, b[0] + (slembi(i, 306) - 0.5) * 1.8, u), lerp(v.y + 0.2, b[1] - LBR + 0.45 + 0.4 * slembi(i, 307), u), lerp(0.7, 0.35, u)); o.scale.setScalar(Math.min(1, u0 * 6, (1 - u0) * 6)) }} />
    <Agnir n={64} litur="#ff5a4a" ljos={0.7} r={0.065} f={(i, t, o) => {
      const b = LBP[i % 2], h = b[1] + H.current * LBR, u = (slembi(i, 310) + t * 0.12) % 1, x = b[0] + (slembi(i, 311) - 0.5) * 2.1, y0 = b[1] + 0.35 + slembi(i, 312) * 1; const bl = L.current > 0.6, fer = bl ? i % 3 !== 0 : i % 9 === 0
      if (!fer) { o.position.set(x + 0.15 * Math.sin(t + i), Math.max(y0, h + 0.15) + 0.12 * Math.cos(t * 1.2 + i), 0.3 * slembi(i, 313)); return }
      const k = mjuk(0, 1, u); o.position.set(x, lerp(Math.max(y0, h + 0.15), -1.75, k), lerp(0.2, 0.75, k)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6))
    }} />
    <Merki position={[LBP[0][0] + 1.25, LBP[0][1] + 1.25, 0.2]} hlid={35} texti="Lungnablaðra" flokkur="lina" />
    <Merki position={[LBP[0][0], LBP[0][1] - 0.55, 0.9]} texti={lyf ? 'Vökvinn fer aftur í blóðið' : 'Vökvi í blöðrunni'} flokkur="fremst" />
    <Merki position={[4.4, -2.6, 0.4]} texti="Háræð" flokkur="daufur" />
  </group>
}

/* ---------- Nýrungurinn með stíflaða sykurferju ---------- */
const SYKURVATN: EfniId[] = ['glukosi', 'glukosi', 'natrium']
function Sykurlykkjan({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), [gildi, setGildi] = useState<boolean | null>(null)
  useEffect(() => { NYRA.syki = false; NYRA.adh = 0.8; NYRA.a = 0.8; NYRA.sykur = lyf ? 1 : 0; setGildi(lyf); return () => { NYRA.sykur = 0; NYRA.adh = 0.5 } }, [lyf])
  return <group position={sima ? [-0.35, 1.75, 0] : [0.75, 0.75, 0]} scale={sima ? 0.4 : 0.57}>
    {gildi !== null && <Nyrungur key={String(gildi)} efni={SYKURVATN} vatnslag />}
    {lyf && <Agnir n={16} litur="#ffc83d" ljos={0.35} r={0.075} f={(i, t, o) => { const a = slembi(i, 330) * 6.283, r = Math.sqrt(slembi(i, 331)) * 0.45; o.position.set(3.75 + Math.cos(a) * r, -6.35 + slembi(i, 332) * 0.9 + 0.04 * Math.sin(t + i), Math.sin(a) * r + 0.1) }} />}
    <Merki position={[-0.9, 3.2, 0.9]} hlid={-140} texti={lyf ? 'Ferjan er stífluð' : 'Allur sykur er sóttur aftur'} flokkur="lina fremst" />
    {lyf && <Merki position={[3.3, -6, 0.3]} hlid={-40} texti="Sykur í þvagi" flokkur="lina" />}
    <Merki position={[-3.7, 5.1, 0.3]} texti="Æðahnoðri" flokkur="daufur" />
  </group>
}
/* ---------- Þrýstingur í æðahnoðra og þéttidíllinn sem stýrir honum ---------- */
const HNM: P3 = [1.35, 0.55, 0], HNL = Array.from({ length: 7 }, (_, j) => {
  const h = (j / 6) * 6.283, st = j < 6 ? new THREE.Vector3(0.12, Math.sin(h) * 0.62, Math.cos(h) * 0.62) : new THREE.Vector3(0.6, 0, 0), as = st.clone().normalize(), e1 = new THREE.Vector3(0.3, 0.9, 0.31).cross(as).normalize(), e2 = as.clone().cross(e1), po = new THREE.Vector3(-1.08, 0.05, 0), l: THREE.Vector3[] = []
  for (let i = 0; i <= 44; i++) { const u = i / 44, f = Math.sin(Math.PI * u) ** 0.55, a = u * 6.283 * 3.6 + j * 1.7, r = 0.32 * f; l.push(po.clone().lerp(st, f).addScaledVector(e1, Math.cos(a) * r).addScaledVector(e2, Math.sin(a) * r).addScaledVector(as, (u - 0.5) * 0.4 * f)) }
  return new THREE.CatmullRomCurve3(l)
})
const PIP = new THREE.CatmullRomCurve3(([[2.7, 0.35, 0], [3.5, 0.2, 0], [4.3, -0.6, 0], [4.4, -1.9, 0], [3.6, -2.7, 0], [1.8, -2.75, 0], [0.2, -2.45, 0.1], [-0.75, -1.5, 0.15], [-1.3, -0.6, 0.15], [-2.3, -0.42, 0.15], [-3.6, -1.1, 0.1], [-5.6, -1.7, 0]] as P3[]).map((p) => new THREE.Vector3(...p)))
function Hnodrinn({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.5), nysta = useRef<THREE.Group>(null), F = useRef(0), bf = useNet('blodfrumur')
  const ae = useVef({ a: '#e0484a', b: '#8c1c24', tid: 2.6, hryf: 0.02, gljai: 0.7 }), vo = useVef({ a: '#c98a6a', b: '#7e4636', tid: 4, hryf: 0.03, gljai: 0.35 }), kj = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }), md = useVef({ a: '#e8b46a', b: '#a86a34', tid: 3, hryf: 0.02, gljai: 0.4 })
  const gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd9b4', transparent: true, opacity: 0.2, roughness: 0.25, clearcoat: 0.8, side: THREE.DoubleSide, depthWrite: false }), []), aeg = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8424a', transparent: true, opacity: 0.36, roughness: 0.25, clearcoat: 0.6, depthWrite: false }), [])
  const hyl = useMemo(() => new THREE.SphereGeometry(1.42, 60, 40), []), pg = useMemo(() => new THREE.TubeGeometry(PIP, 200, 0.36, 28), []), lg = useMemo(() => HNL.map((c) => new THREE.TubeGeometry(c, 130, 0.125, 12)), []), ut = useMemo(() => new THREE.CatmullRomCurve3(([[HNM[0] - 1.05, HNM[1] + 0.2, 0], [-0.1, 1.35, 0], [-0.7, 2.2, 0], [-1.6, 2.8, 0], [-3.4, 3.1, 0]] as P3[]).map((p) => new THREE.Vector3(...p))), []), ug = useMemo(() => new THREE.TubeGeometry(ut, 80, 0.2, 22), [ut])
  // Aðfærsluslagæðlingur sem breytir vídd.
  const X0 = -5.8, X1 = 0.32, NX = 70, NA = 30, ag = useMemo(() => { const g = new THREE.CylinderGeometry(1, 1, 1, NA, NX, true); g.rotateZ(Math.PI / 2); return g }, [])
  const vidd = (x: number) => 0.42 - (0.05 + 0.17 * L.current) * mjuk(-4.2, -2.9, x) * (1 - 0.35 * mjuk(-0.6, 0.3, x)), yA = 0.62
  useFrame(({ clock }, dt) => {
    F.current += Math.min(dt, 0.05); const p = ag.attributes.position as THREE.BufferAttribute; let k = 0
    for (let i = 0; i <= NX; i++) for (let j = 0; j <= NA; j++, k++) { const x = lerp(X0, X1, i / NX), a = (j / NA) * 6.2832, r = vidd(x); p.setXYZ(k, x, yA + Math.sin(a) * r, Math.cos(a) * r) } p.needsUpdate = true; ag.computeVertexNormals()
    if (nysta.current) nysta.current.scale.setScalar(lerp(1.12, 0.94, L.current) * (1 + lerp(0.022, 0.009, L.current) * Math.sin(clock.elapsedTime * 5.2)))
  })
  return <group position={sima ? [0.3, 1.0, 0] : [0.9, 0.1, 0]} scale={sima ? 0.6 : 1}>
    <mesh geometry={ag} material={aeg} raycast={() => null} renderOrder={3} frustumCulled={false} />
    {/* Sléttir vöðvar vefjast um æðina og draga hana saman */}
    <Agnir n={11} litur="#c0504a" f={(i, t, o) => { const x = -4 + i * 0.4; o.position.set(x, yA, 0); o.rotation.set(0, Math.PI / 2, 0); o.scale.set(vidd(x) + 0.06, vidd(x) + 0.06, 1 + 0.35 * L.current) }}><torusGeometry args={[1, 0.17, 14, 44]} /></Agnir>
    <mesh geometry={ug} material={ae} raycast={() => null} />
    <group position={HNM}><group ref={nysta}>{lg.map((g, i) => <mesh key={i} geometry={g} material={ae} raycast={() => null} />)}</group><mesh geometry={hyl} material={gler} raycast={() => null} renderOrder={5} /></group>
    <mesh geometry={pg} material={gler} raycast={() => null} renderOrder={5} />
    {/* Þéttidíll: háar frumur í píplunni, upp við slagæðlinginn */}
    {Array.from({ length: 7 }, (_, i) => <group key={i} position={[-2.75 + i * 0.24, -0.2 - 0.02 * Math.abs(i - 2) ** 1.5, 0.12]}><mesh material={md} raycast={() => null}><capsuleGeometry args={[0.105, 0.26, 10, 18]} /></mesh><mesh position={[0, 0.05, 0.075]} material={kj} raycast={() => null}><sphereGeometry args={[0.062, 16, 12]} /></mesh></group>)}
    <Agnir n={26} litur="#c8262c" ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 340) + t * lerp(0.075, 0.05, L.current)) % 1, x = lerp(X0, 0.2, u), r = Math.max(0.02, vidd(x) - 0.16), a = slembi(i, 341) * 6.283; o.position.set(x, yA + Math.sin(a) * r, Math.cos(a) * r); o.rotation.set(t + i, i, i * 2); o.scale.setScalar(0.14 * Math.min(1, u * 12, (1 - u) * 14)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Síuvökvi út í hýðið og niður í pípluna */}
    <Agnir n={90} litur="#6fc8ff" ljos={0.35} r={0.055} f={(i, t, o) => { if (slembi(i, 342) < L.current * 0.4) return false; const u = (slembi(i, 343) + t * 0.1) % 1, a = slembi(i, 344) * 6.283, b = slembi(i, 345) * 2 - 1, q = Math.sqrt(1 - b * b), r = lerp(0.8, 1.3, mjuk(0, 0.3, u)), s = mjuk(0.35, 0.95, u); o.position.set(lerp(HNM[0] + b * r, 2.75, s), lerp(HNM[1] + Math.sin(a) * q * r, 0.35 + Math.sin(a) * 0.2, s), lerp(Math.cos(a) * q * r, Math.cos(a) * 0.2, s)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 12)) }} />
    <Agnir n={54} litur="#6fc8ff" ljos={0.3} r={0.055} f={(i, t, o) => { if (slembi(i, 346) < L.current * 0.4) return false; const u = (slembi(i, 347) + t * 0.05) % 1; PIP.getPoint(u, o.position); o.position.y += (slembi(i, 348) - 0.5) * 0.42; o.position.z += (slembi(i, 349) - 0.5) * 0.42; o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
    <Agnir n={60} litur="#ffa06a" ljos={0.5} r={0.06} f={(i, t, o) => { if (slembi(i, 350) > 0.22 + 0.78 * L.current) return false; const u = (slembi(i, 351) + t * 0.05) % 1; PIP.getPoint(u, o.position); o.position.y += (slembi(i, 352) - 0.5) * 0.42; o.position.z += (slembi(i, 353) - 0.5) * 0.42; o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
    {/* Boð frá þéttidílnum til slagæðlingsins */}
    <Agnir n={34} litur="#8ff0c0" ljos={0.8} r={0.042} f={(i, t, o) => { if (slembi(i, 354) > 0.1 + 0.9 * L.current) return false; const u = (slembi(i, 355) + t * 0.45) % 1, x = -2.75 + slembi(i, 356) * 1.45; o.position.set(x + 0.08 * Math.sin(u * 9 + i), lerp(0, yA - 0.1, u), 0.3 + 0.25 * Math.sin(u * 3.1)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    <Merki position={[-2.3, yA + 0.85, 0.2]} texti={lyf ? 'Slagæðlingurinn þrengist' : 'Slagæðlingurinn er víður'} flokkur="fremst" />
    <Merki position={[HNM[0] + 0.6, HNM[1] + 1.35, 0.3]} hlid={45} texti={lyf ? 'Lægri þrýstingur' : 'Hár þrýstingur í hnoðranum'} flokkur="lina" />
    <Merki position={[-1.55, -0.45, 0.4]} hlid={130} texti="Þéttidíll mælir saltið" flokkur="lina" />
  </group>
}

/* ---------- Flog: frumur í heilaberki skjóta í takt ---------- */
const FLOGF: P3[] = Array.from({ length: 17 }, (_, i) => { const r = i < 6 ? 0 : i < 11 ? 1 : 2, k = r === 0 ? i : r === 1 ? i - 6 : i - 11, n = r === 1 ? 5 : 6; return [(k - (n - 1) / 2) * 1.42 + (slembi(i, 360) - 0.5) * 0.4, (r === 0 ? 1.7 : r === 1 ? 0.35 : 0.95) + (slembi(i, 361) - 0.5) * 0.5, [0, 0.75, -1.3][r] + (slembi(i, 362) - 0.5) * 0.3] })
const FLOGT = FLOGF.flatMap((a, i) => FLOGF.map((b, j) => ({ i, j, d: Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) })).filter((q) => q.j !== i).sort((x, y) => x.d - y.d).slice(0, 2)).filter((q, k, L) => L.findIndex((w) => w.i === q.j && w.j === q.i) < k)
const LINA = 230, RITTID = 5.2
/** Eitt skot: snöggt upp og hægar niður. */
const skot = (s: number) => (s < 0 ? 0 : Math.min(1, s * 22) * Math.exp(-s * 7))
function Flogid({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 1.3), T = useRef(0), nu = useRef({ s: FLOGF.map(() => -9), n: FLOGF.map((_, i) => 0.5 + slembi(i, 363) * 2), takt: 0.4 }), rit = useRef({ v: new Float32Array(LINA), i: 0, t: 0 })
  const ef = useMemo(() => FLOGF.map(() => new THREE.MeshPhysicalMaterial({ color: '#8f7bd0', roughness: 0.42, clearcoat: 0.6, emissive: '#ffb040', emissiveIntensity: 0 })), []), th = useVef({ a: '#8c86b8', b: '#4c4478', tid: 3, hryf: 0.02, gljai: 0.3 })
  const net = useMemo(() => {
    const bol = new THREE.IcosahedronGeometry(0.3, 12), p = bol.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 0.3, k = 1.12 - 0.42 * y; p.setXYZ(i, p.getX(i) * k, p.getY(i) * 1.25, p.getZ(i) * k) } bol.computeVertexNormals()
    const ang = (a: number, l: number, n: number): P3[] => [[Math.cos(a) * 0.2, n, Math.sin(a) * 0.2], [Math.cos(a) * l * 0.6, n * 1.6, Math.sin(a) * l * 0.6], [Math.cos(a + 0.4) * l, n * 2.4, Math.sin(a + 0.4) * l]]
    const bitar = [[[0, 0.25, 0], [0.03, 0.62, 0], [-0.03, 1.05, 0.03]] as P3[], [[0, 0.8, 0], [0.16, 1.05, 0.06], [0.3, 1.25, 0.05]] as P3[], ...[0.3, 1.9, 3.5, 5.1].map((a) => ang(a, 0.55, -0.2))].map((k, i) => grein(k, i ? 0.075 : 0.12, 0.025))
    return { fruma: mergeGeometries([bol.index ? bol.toNonIndexed() : bol, ...bitar.map((g) => (g.index ? g.toNonIndexed() : g))].map((g) => { const h = g.clone(); Object.keys(h.attributes).forEach((k) => { if (k !== 'position' && k !== 'normal') h.deleteAttribute(k) }); return h })) }
  }, [])
  const kv = useMemo(() => FLOGT.map(({ i, j }, k) => { const a = FLOGF[i], b = FLOGF[j]; return new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.35 - 0.3 * slembi(k, 364), (a[2] + b[2]) / 2), new THREE.Vector3(...b)) }), []), tg = useMemo(() => kv.map((c) => new THREE.TubeGeometry(c, 24, 0.03, 8)), [kv]), v = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), n = nu.current; T.current += d; const t = T.current
    if (L.current < 0.5) { if (t > n.takt) { n.takt = t + 0.46; FLOGF.forEach((_, i) => { n.s[i] = t + slembi(i, 365) * 0.05; n.n[i] = t + 0.8 + slembi(i, 366) * 3 }) } } else FLOGF.forEach((_, i) => { if (t > n.n[i]) { n.s[i] = t; n.n[i] = t + 1.7 + 2.6 * slembi(Math.floor(t * 9) + i, 367) } })
    let s = 0; FLOGF.forEach((_, i) => { const k = skot(t - n.s[i]); s += k; ef[i].emissiveIntensity = 1.5 * k })
    const r = rit.current; r.t += d; while (r.t > RITTID / LINA) { r.t -= RITTID / LINA; r.i = (r.i + 1) % LINA; const w = t - r.t; r.v[r.i] = lerp((s / FLOGF.length) * 1.15 - 0.22 - 0.16 * Math.sin((w % 0.46) * 13.6), (s / FLOGF.length) * 0.35 + 0.07 * Math.sin(w * 9.1) + 0.05 * Math.sin(w * 15.7 + 1) + 0.03 * Math.sin(w * 23.3) - 0.05, L.current) }
  })
  return <group position={sima ? [0.3, 1.05, 0] : [0.75, 0.2, 0]} rotation={[0.1, -0.1, 0]} scale={sima ? 0.6 : 0.88}>
    {FLOGF.map((p, i) => <mesh key={i} geometry={net.fruma} material={ef[i]} position={p} rotation={[0, i * 1.3, (slembi(i, 368) - 0.5) * 0.3]} raycast={() => null} />)}{tg.map((g, i) => <mesh key={i} geometry={g} material={th} raycast={() => null} />)}
    <Agnir n={kv.length * 3} litur="#ffcf5a" ljos={1.2} r={0.06} f={(i, _t, o) => { const k = i % kv.length, u = (T.current - nu.current.s[FLOGT[k].i] - Math.floor(i / kv.length) * 0.03) / 0.4; if (u < 0 || u > 1) return false; kv[k].getPoint(u, v); o.position.copy(v); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Agnir n={102} litur="#6fe08a" ljos={0.45} r={0.055} f={(i, t, o) => { if (slembi(i, 369) > L.current) return false; const p = FLOGF[i % FLOGF.length], u = (slembi(i, 370) + t * 0.16) % 1, a = slembi(i, 371) * 6.283, b = Math.acos(2 * slembi(i, 372) - 1), q = lerp(0.95, 0.3, u); o.position.set(p[0] + Math.cos(a) * Math.sin(b) * q, p[1] + Math.cos(b) * q, p[2] + Math.sin(a) * Math.sin(b) * q); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <group position={[0, -2.15, 0.6]}><mesh raycast={() => null} position={[0, 0, -0.12]}><boxGeometry args={[7.9, 1.75, 0.12]} /><meshPhysicalMaterial color="#1d1a33" roughness={0.4} clearcoat={0.6} /></mesh>
      <Agnir n={LINA} litur={lyf ? '#7fe0b0' : '#ffb050'} ljos={0.7} r={0.036} f={(i, _t, o) => { const r = rit.current, q = (r.i + 1 + i) % LINA; o.position.set(-3.75 + (i / (LINA - 1)) * 7.5, r.v[q] * 1.25 - 0.1, 0.02); const p = r.v[(q + LINA - 1) % LINA], h = i ? Math.abs(r.v[q] - p) * 1.25 : 0; o.position.y = ((r.v[q] + (i ? p : r.v[q])) / 2) * 1.25 - 0.1; o.scale.set(1, 1 + h / 0.072, 1) }} /></group>
    <Merki position={[-2.7, -1.12, 0.8]} texti="Heilarit" flokkur="daufur" />
    <Merki position={[1.9, 3.15, 0]} texti={lyf ? 'Hver fruma á sínum tíma' : 'Allar skjóta í einu'} flokkur="fremst" />
  </group>
}
/* ---------- Teygjuviðbragð: skynfruma, hreyfifruma og vöðvi ---------- */
const MX = -2.35, VX = 3.05
const SKYN: P3[] = [[VX - 0.55, 0.35, 0.5], [2, 1.35, 0.5], [0.9, 1.95, 0.4], [-0.15, 1.75, 0.35], [-1.1, 0.95, 0.3], [-1.42, 0.2, 0.32], [-1.36, -0.32, 0.34]], HREYFI: P3[] = [[-1.3, -0.72, 0.34], [-0.7, -1.3, 0.38], [0.3, -1.65, 0.45], [1.3, -1.35, 0.5], [2.1, -0.75, 0.55], [VX - 0.45, -0.5, 0.65]]
const MILLI: P3[] = [[-1.95, 0.42, 0.34], [-1.75, 0.22, 0.36], [-1.56, 0.02, 0.36]]
function maenuform() {
  const hv = new THREE.Shape(), n = 90; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, s = Math.sin(a), c = Math.cos(a), k = 1 - 0.16 * Math.exp(-((c / 0.09) ** 2)) * (s < 0 ? 1.35 : 0.7), x = c * 1.78 * k, y = s * 1.42 * k; if (i) hv.lineTo(x, y); else hv.moveTo(x, y) }
  const g = new THREE.Shape(), h: P2[] = [[0, 0.17], [0.3, 0.24], [0.55, 0.62], [0.72, 1.02], [0.93, 0.98], [0.88, 0.5], [0.84, 0.1], [1.18, -0.22], [1.26, -0.66], [0.96, -0.94], [0.62, -0.72], [0.36, -0.26], [0, -0.17]]
  const k = new THREE.SplineCurve([...h, ...h.slice(1, -1).reverse().map(([x, y]) => [-x, y] as P2)].map(([x, y]) => new THREE.Vector2(x, y))); k.getPoints(120).forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); const o = new THREE.Path(); o.absarc(0, 0, 0.07, 0, Math.PI * 2, true); g.holes.push(o)
  const f = { bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 20 }
  return { hvitt: new THREE.ExtrudeGeometry(hv, { ...f, depth: 1.5 }), gratt: new THREE.ExtrudeGeometry(g, { ...f, depth: 0.22, bevelSize: 0.03, bevelThickness: 0.03 }) }
}
/** Vöðvi sem knippi af þráðum. Sinar í báðum endum. */
function vodvaform() {
  const H = 1.75, bung = (y: number) => 0.26 + 0.74 * Math.pow(Math.cos((y / H) * Math.PI * 0.5), 0.8), stadir: P2[] = [[0, 0]]; for (let i = 0; i < 6; i++) stadir.push([0.31 * Math.cos(i * 1.047), 0.31 * Math.sin(i * 1.047)]); for (let i = 0; i < 12; i++) stadir.push([0.6 * Math.cos(i * 0.5236 + 0.2), 0.6 * Math.sin(i * 0.5236 + 0.2)])
  const thr = stadir.map(([x, z]) => { const m = 40, r = 14, g = new THREE.CylinderGeometry(1, 1, 2 * H, r, m, true), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) * 0.999, b = bung(y); p.setXYZ(i, x * b + p.getX(i) * 0.168 * b, y, z * b + p.getZ(i) * 0.168 * b) } g.computeVertexNormals(); return g })
  const sin = [1, -1].map((s) => { const g = new THREE.CylinderGeometry(s > 0 ? 0.1 : 0.24, s > 0 ? 0.24 : 0.1, 0.95, 24, 6); g.translate(0, s * (H + 0.36), 0); return g })
  return { thraedir: mergeGeometries(thr), sinar: mergeGeometries(sin) }
}
function Vidbragd({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 1.1), form = useMemo(() => ({ ...maenuform(), ...vodvaform() }), []), vo = useRef<THREE.Group>(null), sp = useRef(1)
  const hv = useVef({ a: '#cdb9a4', b: '#94806f', tid: 2, hryf: 0.012, gljai: 0.3 }), gr = useVef({ a: '#b0788e', b: '#74465e', tid: 3, hryf: 0.012, gljai: 0.3 }), rau = useVef({ a: '#c0443e', b: '#741e22', tid: 9, hryf: 0.012, gljai: 0.5 }), si = useVef({ a: '#c9bda4', b: '#8f836c', tid: 3, hryf: 0.01, gljai: 0.4 })
  const skm = useVef({ a: '#4f9fd8', b: '#24588c', tid: 3, hryf: 0.01, gljai: 0.5 }), hrm = useVef({ a: '#e08a4a', b: '#98481e', tid: 3, hryf: 0.01, gljai: 0.5 }), gam = useVef({ a: '#4fb07a', b: '#22643e', tid: 3, hryf: 0.01, gljai: 0.5 })
  const net = useMemo(() => ({ sk: grein(SKYN, 0.075, 0.055), hr: grein(HREYFI, 0.09, 0.06), mi: grein(MILLI, 0.06, 0.045), ang: ([[[-1.4, -0.6, 0.34], [-1.75, -0.35, 0.36], [-1.95, -0.3, 0.36]], [[-1.45, -0.72, 0.34], [-1.8, -0.75, 0.36], [-2, -0.95, 0.36]], [[-1.35, -0.75, 0.34], [-1.45, -1, 0.36], [-1.7, -1.12, 0.36]]] as P3[][]).map((k) => grein(k, 0.085, 0.03)) }), [])
  const kv = useMemo(() => [SKYN, HREYFI].map((k) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))), []), v = useMemo(() => new THREE.Vector3(), []), s = useSkot(() => lerp(0.42, 2.5, L.current)), kl = useSkot(() => lerp(3, 0.6, L.current))
  const gormur = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 90 }, (_, i) => { const a = i * 0.45; return new THREE.Vector3(Math.cos(a) * 0.15, -0.42 + (i / 89) * 0.84, Math.sin(a) * 0.15) })), 260, 0.026, 8), [])
  useFrame((q, dt) => { sp.current = lerp(sp.current, lerp(1, 0.12, L.current) + (1 - L.current) * 0.07 * Math.sin(q.clock.elapsedTime * 21), Math.min(1, dt * 6)); const k = sp.current; vo.current?.scale.set(1 + 0.24 * k, 1 - 0.17 * k, 1 + 0.24 * k) })
  return <group position={sima ? [0.15, 0.95, 0] : [0.6, 0.1, 0]} rotation={[0.08, -0.12, 0]} scale={sima ? 0.6 : 1.02}>
    <group position={[MX, 0, 0]}><mesh geometry={form.hvitt} material={hv} position={[0, 0, -1.5]} raycast={() => null} /><mesh geometry={form.gratt} material={gr} position={[0, 0, 0]} raycast={() => null} /></group>
    <mesh geometry={net.sk} material={skm} raycast={() => null} /><mesh geometry={net.hr} material={hrm} raycast={() => null} /><mesh geometry={net.mi} material={gam} raycast={() => null} />{net.ang.map((g, i) => <mesh key={i} geometry={g} material={hrm} raycast={() => null} />)}
    <mesh position={[0.35, 1.98, 0.38]} rotation={[0, 0, -0.1]} material={skm} raycast={() => null}><sphereGeometry args={[0.22, 28, 20]} /></mesh>
    <mesh position={[-1.4, -0.68, 0.34]} material={hrm} raycast={() => null}><sphereGeometry args={[0.2, 28, 20]} /></mesh><mesh position={MILLI[0]} material={gam} raycast={() => null}><sphereGeometry args={[0.14, 24, 18]} /></mesh>
    <group position={[VX, 0, 0]}><group ref={vo}><mesh geometry={form.thraedir} material={rau} raycast={() => null} /><mesh geometry={form.sinar} material={si} raycast={() => null} /></group><mesh geometry={gormur} material={skm} position={[-0.34, 0.3, 0.86]} rotation={[0, 0, 0.12]} raycast={() => null} /></group>
    <Agnir n={26} litur="#9fdcff" ljos={1.1} r={0.075} f={(i, t, o) => { const u = (i / 26 + t * 0.26) % 1; kv[0].getPointAt(u, v); o.position.set(v.x, v.y, v.z + 0.09); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={36} litur="#ffcf5a" ljos={1.3} r={0.085} f={(i, _t, o) => { const k = i % 6, u = (s.current.t - s.current.a[k] - Math.floor(i / 6) * 0.03) / 0.85; if (u < 0 || u > 1) return false; kv[1].getPointAt(u, v); o.position.set(v.x, v.y, v.z + 0.1); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={48} litur="#6fe08a" ljos={0.6} r={0.045} f={(i, _t, o) => { const k = i % 6, u = (kl.current.t - kl.current.a[k] - slembi(i, 373) * 0.35) / 1; if (u < 0 || u > 1) return false; const a = slembi(i, 374) * 6.283, q = lerp(0.1, 0.42, u); o.position.set(-1.45 + Math.cos(a) * q, -0.12 + Math.sin(a) * q * 0.8, 0.52); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Merki position={[-1.85, 0.42, 0.5]} hlid={125} texti={lyf ? 'GABA hemur meira' : 'GABA-fruma'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[0.35, 2.15, 0.4]} hlid={70} texti="Skynboð inn" flokkur="lina" /><Merki position={[0.4, -1.75, 0.5]} hlid={-110} texti={lyf ? 'Fá hreyfiboð út' : 'Hreyfiboð út'} flokkur="lina" />
    <Merki position={[VX - 1.25, -2.05, 0.4]} texti={lyf ? 'Vöðvinn slaknar' : 'Vöðvinn er stífur'} flokkur="fremst" />
  </group>
}
/* ---------- Mígreni: slagæð í heilahimnu og skyntaug þrenndartaugar ---------- */
const HTAUG: P3[] = [[-7, 3.9, 0.2], [-4.6, 3.05, 0.5], [-2.4, 2.62, 0.75], [-0.2, 2.5, 0.85], [2.2, 2.58, 0.8], [4.6, 2.5, 0.7]], HGREIN: P3[][] = [[[-3.4, 2.8, 0.65], [-2.6, 2.15, 1.35], [-1.7, 1.55, 1.85], [-0.7, 1.2, 2.05]], [[0.4, 2.52, 0.85], [1.2, 2.05, 1.45], [2.1, 1.6, 1.85], [3.1, 1.45, 1.95]]]
const HNUTAR = [[0, 0.42], [0, 0.56], [0, 0.7], [0, 0.85], [1, 0.45], [1, 0.72], [1, 0.97], [2, 0.45], [2, 0.72], [2, 0.97]] as const
function Himnuaed({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), L = useMjukt(lyf ? 1 : 0, 0.7), aed = useRef<THREE.Group>(null), T = useRef(0), F = useRef(0), s = useSkot(() => lerp(0.42, 3.2, L.current))
  const tm = useVef({ a: '#d9b04a', b: '#8c6420', tid: 3, hryf: 0.015, gljai: 0.5 }), hn = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e0b85a', transparent: true, opacity: 0.45, roughness: 0.35, clearcoat: 0.7, depthWrite: false }), [])
  const kv = useMemo(() => [HTAUG, ...HGREIN].map((k) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))), []), tg = useMemo(() => [HTAUG, ...HGREIN].map((k, i) => grein(k, i ? 0.075 : 0.13, i ? 0.045 : 0.08)), []), hnp = useMemo(() => HNUTAR.map(([k, u]) => kv[k].getPointAt(u)), [kv]), v = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05), k = lerp(1, 0.84, L.current); T.current += d; F.current += d; const p = k * (1 + 0.012 * Math.max(0, Math.sin(T.current * 6.2))); aed.current?.scale.set(1, p, p) })
  return <group position={sima ? [0.3, 0.75, 0] : [0.7, -0.35, 0]} rotation={[0.2, -0.16, 0]} scale={sima ? 0.52 : 0.8}>
    <group ref={aed}><OpinSlagaed />
      <Agnir n={120} litur="#b81a26" ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 380) + F.current * 0.075 * (0.8 + 0.4 * slembi(i, 381))) % 1, a = slembi(i, 382) * 6.283, q = Math.sqrt(slembi(i, 383)) * (TR - 0.26); o.position.set(-6.2 + u * 12.4, Math.sin(a) * q, Math.min(0.9, Math.cos(a) * q)); o.rotation.set(t * 0.5 + i, i, i * 2); o.scale.setScalar(0.24 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir></group>
    {tg.map((x, i) => <mesh key={i} geometry={x} material={tm} raycast={() => null} />)}{hnp.map((p, i) => <mesh key={i} position={p} material={hn} raycast={() => null} renderOrder={3}><sphereGeometry args={[0.24, 28, 20]} /></mesh>)}
    {/* CGRP í blöðrum inni í taugahnútunum og á leið út */}
    <Agnir n={HNUTAR.length * 7} litur="#ff5fae" ljos={0.4} r={0.05} f={(i, t, o) => { const p = hnp[i % hnp.length], a = slembi(i, 384) * 6.283 + t * 0.3, b = Math.acos(2 * slembi(i, 385) - 1), q = 0.15 * Math.cbrt(slembi(i, 386)); o.position.set(p.x + Math.cos(a) * Math.sin(b) * q, p.y + Math.cos(b) * q, p.z + Math.sin(a) * Math.sin(b) * q) }} />
    <Agnir n={130} litur="#ff5fae" ljos={0.7} r={0.055} f={(i, t, o) => { if (slembi(i, 387) < L.current * 0.95) return false; const p = hnp[i % hnp.length], u = (slembi(i, 388) + t * 0.13) % 1, q = mjuk(0, 1, u); o.position.set(p.x + (slembi(i, 389) - 0.5) * 2 * q, p.y - (0.25 + 0.75 * slembi(i, 390)) * q, p.z + (0.15 + 0.35 * slembi(i, 391)) * q); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
    {/* Verkjaboð til heilans, til vinstri eftir tauginni */}
    <Agnir n={48} litur="#ffe27a" ljos={1.3} r={0.085} f={(i, _t, o) => { const k = i % 6, u = (s.current.t - s.current.a[k] - Math.floor(i / 6) * 0.025) / 1.3; if (u < 0 || u > 1) return false; kv[0].getPointAt(0.85 * (1 - u), v); o.position.set(v.x, v.y, v.z + 0.13); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={HNUTAR.length + 9} litur="#5fd0ff" ljos={0.45} f={(i, t, o) => { if (L.current < 0.05) return false; if (i < HNUTAR.length) { const p = hnp[i]; o.position.set(p.x + 0.08, p.y + 0.24, p.z + 0.08); o.rotation.set(0, 0, i) } else { const k = i - HNUTAR.length, a = 0.75 + 0.35 * (k % 2); o.position.set(-3.6 + k * 0.95, Math.sin(a) * 2.13, Math.cos(a) * 2.13 + 0.05); o.rotation.set(0.6, 0, 1.3 + 0.2 * Math.sin(t + k)) } o.scale.setScalar(L.current) }}><capsuleGeometry args={[0.065, 0.15, 8, 14]} /></Agnir>
    <Merki position={[-3.7, 2.95, 0.6]} hlid={70} texti={lyf ? 'Færri verkjaboð' : 'Verkjaboð til heilans'} flokkur="lina" /><Merki position={[hnp[3].x, hnp[3].y + 0.2, hnp[3].z]} hlid={60} texti={lyf ? 'CGRP losnar síður' : 'Taugin losar CGRP'} flokkur="lina fremst" />
    <Merki position={[1.8, -2.35, 0.8]} texti={lyf ? 'Æðin þrengist aftur' : 'Æðin er víkkuð'} />
  </group>
}
/* ---------- Leið verkjaboðanna frá heilahimnu upp í heilabörk ---------- */
const LEIDIN: P3[][] = [[[0.5, 7.36, 0.42], [0.62, 7.08, 0.36], [0.52, 6.78, 0.26], [0.3, 6.62, 0.14]], [[0.3, 6.62, 0.14], [0.2, 6.62, 0.02], [0.1, 6.5, -0.1], [0.07, 6.32, -0.2]], [[0.07, 6.32, -0.2], [-0.04, 6.6, -0.12], [-0.06, 6.85, -0.1], [-0.1, 7.04, -0.08]], [[-0.1, 7.04, -0.08], [-0.22, 7.22, -0.16], [-0.32, 7.42, -0.28], [-0.36, 7.6, -0.34]]]
const HAED: P3[][] = [[[0.62, 6.75, 0.22], [0.64, 7.02, 0.24], [0.6, 7.3, 0.18], [0.42, 7.55, 0.02], [0.24, 7.66, -0.2]], [[0.64, 7.02, 0.24], [0.6, 7.22, 0.42], [0.46, 7.42, 0.5], [0.28, 7.58, 0.42]], [[0.61, 7.2, 0.2], [0.62, 7.28, -0.05], [0.56, 7.4, -0.36], [0.4, 7.52, -0.6]]]
const HEILAHL: Record<string, string> = { ennisblad: '#c79ab8', hreyfiborkur: '#c79ab8', skynborkur: '#ffb27a', hvirfilblad: '#c79ab8', gagnaugablad: '#c79ab8', hnakkablad: '#c79ab8', litliheili: '#b08aa8' }, KJARNAR: Record<string, string> = { stuka: '#d98a4a', bru: '#b88a9a', midheili: '#b88a9a', maenukylfa: '#c98a7a' }
/** Gagnsær vefur sem glóir á jöðrum. nedst er hæðin í líkamshnitum þar sem hann hverfur. */
function draugur(c: string, k: number, p: THREE.Vector3, s: THREE.Vector3, nedst: number) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color(c) }, k: { value: k }, p: { value: p }, s: { value: s }, nd: { value: nedst } }, vertexShader: 'uniform vec3 p,s;varying vec3 n,v;varying float y;void main(){y=position.y*s.y+p.y;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}', fragmentShader: 'uniform vec3 c;uniform float k,nd;varying vec3 n,v;varying float y;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float a=(.05+f)*k*smoothstep(nd,nd+.5,y);if(a<.004)discard;gl_FragColor=vec4(c*(.45+f),a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })
}
function Verkjaleid({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), h = useLikanskra('./models/heili.glb').scene, l = useLikanskra('./models/likami.glb').scene, L = useMjukt(lyf ? 1 : 0, 0.8), s = useSkot(() => lerp(0.5, 3, L.current), 8), st = useMemo(() => new THREE.MeshPhysicalMaterial({ color: KJARNAR.stuka, roughness: 0.45, clearcoat: 0.5, emissive: '#ff6a2a', emissiveIntensity: 0.3 }), [])
  const hl = useMemo(() => { const u: { n: string; g: THREE.BufferGeometry; p: THREE.Vector3; s: THREE.Vector3; m: THREE.Material }[] = [], ta = (r: THREE.Object3D, n: string, m: (o: THREE.Object3D) => THREE.Material) => { const o = r.getObjectByName(n) as THREE.Mesh | undefined; if (o?.isMesh) u.push({ n, g: o.geometry, p: o.position, s: o.scale, m: m(o) }) }
    Object.keys(HEILAHL).forEach((n) => ta(h, n, (o) => draugur(HEILAHL[n], n === 'skynborkur' ? 0.95 : 0.6, o.position, o.scale, 0))); Object.keys(KJARNAR).forEach((n) => ta(h, n, () => n === 'stuka' ? st : new THREE.MeshPhysicalMaterial({ color: KJARNAR[n], roughness: 0.5, clearcoat: 0.4, transparent: true, opacity: 0.75 }))); ta(l, 'hud', (o) => draugur('#8a6ad8', 0.75, o.position, o.scale, 5.35)); return u }, [h, l, st])
  const kv = useMemo(() => LEIDIN.map((k) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))), []), tg = useMemo(() => kv.map((c, i) => new THREE.TubeGeometry(c, 40, i ? 0.016 : 0.02, 10)), [kv]), ag = useMemo(() => HAED.map((k, i) => grein(k, i ? 0.028 : 0.036, 0.012)), []), v = useMemo(() => new THREE.Vector3(), [])
  const tm = useVef({ a: '#e0b85a', b: '#94702a', tid: 6, hryf: 0.004, gljai: 0.5 }), am = useVef({ a: '#c8323a', b: '#7e161e', tid: 6, hryf: 0.004, gljai: 0.6 })
  useFrame(() => { const q = s.current; let k = 0; q.a.forEach((a) => { k = Math.max(k, skot((q.t - a - 1.5) * 0.45)) }); st.emissiveIntensity = 0.12 + 1.3 * k })
  return <group position={sima ? [0.15, 1.05, 0] : [0.55, 0.1, 0]} rotation={[0.06, -0.92, 0]} scale={sima ? 2.15 : 3.3}><group position={[0, -6.85, -0.05]}>
    {hl.map((x) => <mesh key={x.n} geometry={x.g} material={x.m} position={x.p} scale={x.s} raycast={() => null} renderOrder={x.n in KJARNAR ? 0 : x.n === 'hud' ? 4 : 2} />)}
    {tg.map((g, i) => <mesh key={i} geometry={g} material={tm} raycast={() => null} />)}{ag.map((g, i) => <mesh key={i} geometry={g} material={am} raycast={() => null} />)}
    {[[...LEIDIN[0][3], 0.06], [...LEIDIN[1][3], 0.035]].map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]} scale={[1.3, 0.9, 1]} material={tm} raycast={() => null}><sphereGeometry args={[r, 28, 20]} /></mesh>)}
    <Agnir n={8 * 6 * 4} litur="#ffe27a" ljos={1.4} r={0.021} f={(i, _t, o) => { const k = i % 8, j = Math.floor(i / 8) % 4, m = Math.floor(i / 32), u = (s.current.t - s.current.a[k] - m * 0.022 - j * 0.5) / 0.52; if (u < 0 || u > 1) return false; kv[j].getPointAt(u, v); o.position.copy(v); o.scale.setScalar(Math.min(1, u * 9 + 0.3, (1 - u) * 9 + 0.3)) }} />
    <Agnir n={14} litur="#5fd0ff" ljos={0.5} f={(i, t, o) => { if (L.current < 0.05) return false; const c = i < 7 ? kv[0].getPointAt(0.02 + 0.05 * i, v) : v.set(...(i < 11 ? LEIDIN[0][3] : LEIDIN[1][3])), a = i * 2.4 + t * 0.2, q = i < 7 ? 0.045 : 0.085; o.position.set(c.x + Math.cos(a) * q, c.y + Math.sin(a) * q, c.z + 0.03 * Math.sin(i * 3)); o.rotation.set(i, a, 0); o.scale.setScalar(L.current) }}><capsuleGeometry args={[0.013, 0.03, 6, 10]} /></Agnir>
    <Merki position={[0.56, 7.34, 0.46]} hlid={40} texti={lyf ? 'Lyfið á taugaendunum' : 'Boðin byrja í himnunni'} flokkur="lina fremst" /><Merki position={LEIDIN[0][3]} hlid={60} texti="Taugahnoða þrenndartaugar" flokkur="lina" />
    <Merki position={LEIDIN[1][3]} hlid={-90} texti="Heilastofn" flokkur="lina" /><Merki position={LEIDIN[2][3]} hlid={-110} texti="Stúka" flokkur="lina" /><Merki position={LEIDIN[3][3]} hlid={-60} texti="Skynsvæði heilabarkar" flokkur="lina" />
  </group></group>
}
/* ---------- Insúlín undir húð: sexlingar losna sundur og fara í háræð ---------- */
const FITA: [number, number, number, number][] = [[-3.7, 1.75, -1.1, 1.25], [-1.6, 2.35, -1.6, 1.2], [0.9, 2.5, -1.7, 1.15], [3.1, 2, -1.3, 1.25], [5.1, 1.2, -1.2, 1.15], [-4.9, -0.1, -1.2, 1.1], [-2.7, -0.15, -1.9, 1.1], [2.7, 0.1, -2, 1.1], [4.7, -0.6, -1.7, 0.95], [0.2, 0.4, -2.4, 1.2], [-3.6, 3.7, -1.4, 0.95], [3.9, 3.8, -1.6, 0.95], [0, 4.2, -1.8, 0.9]]
const SEXL = 11, SEXP = Array.from({ length: SEXL }, (_, i) => { const a = i * 2.4, r = 0.42 * Math.sqrt(i); return new THREE.Vector3(0.35 + Math.cos(a) * r * 1.25, 1.15 + Math.sin(a) * r * 0.85, 0.35 + 0.35 * Math.sin(i * 1.7)) })
function Undirhud({ lyf: langt }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-insulin'), b = useNet('blodfrumur'), T = useRef(0), sl = useRef(langt), nal = useRef<THREE.Group>(null)
  const fi = useVef({ a: '#c99a3e', b: '#8a5e1e', tid: 1.2, hryf: 0.02, gljai: 0.7 }), hg = useMemo(() => { const m = 48, k = new THREE.CylinderGeometry(0.95, 0.95, 14, 48, m, true, Math.PI * 0.5 + 0.5, Math.PI * 2 - 1.9), p = k.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), w = 1 + 0.045 * Math.sin(y * 1.9) + 0.03 * Math.sin(y * 4.3 + 1); p.setXYZ(i, p.getX(i) * w, y, p.getZ(i) * w) } k.rotateZ(Math.PI / 2); k.rotateX(0.35); k.computeVertexNormals(); return k }, []), hm = useVef({ a: '#c85a5e', b: '#7a2430', tid: 2.4, hryf: 0.03, gljai: 0.5, tvihlida: true })
  const tima = (i: number) => (sl.current ? 3 + i * 4.6 : 1.8 + i * 0.75), lota = () => (sl.current ? 58 : 17)
  useFrame((_, dt) => { if (sl.current !== langt) { sl.current = langt; T.current = 0 } T.current += Math.min(dt, 0.05); if (T.current > lota()) T.current = 0; const u = mjuk(0.9, 1.9, T.current); nal.current?.position.set(0.35 - u * 2.6, 1.3 + u * 3.6, 0.35) })
  return <group position={sima ? [0.1, 0.85, 0] : [0.7, 0, 0]} rotation={[0.12, -0.14, 0]} scale={sima ? 0.56 : 0.86}>
    {FITA.map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]} material={fi} scale={[1, 0.93, 0.9]} raycast={() => null}><sphereGeometry args={[r, 40, 30]} /></mesh>)}
    <group ref={nal}><group rotation={[0, 0, 0.62]}><mesh position={[0, 3, 0]} raycast={() => null}><cylinderGeometry args={[0.085, 0.085, 6, 24]} /><meshStandardMaterial color="#8b93a0" metalness={0.85} roughness={0.28} /></mesh><mesh position={[0, -0.09, 0]} rotation={[Math.PI, 0, 0]} raycast={() => null}><coneGeometry args={[0.085, 0.24, 24]} /><meshStandardMaterial color="#8b93a0" metalness={0.85} roughness={0.28} /></mesh></group></group>
    <Agnir n={SEXL} litur="#e0962a" ljos={0.04} f={(i, t, o) => { const a = mjuk(0.25 + i * 0.07, 0.8 + i * 0.07, T.current), k = 1 - mjuk(tima(i), tima(i) + 0.5, T.current); if (a * k < 0.01) return false; o.position.copy(SEXP[i]).multiplyScalar(1).lerp(SEXP[0], 1 - a); o.position.y += 0.05 * Math.sin(t * 0.8 + i); o.rotation.set(i + t * 0.12, i * 2, t * 0.1); o.scale.setScalar(0.105 * a * k) }}><primitive object={g.sexlingur} attach="geometry" /></Agnir>
    <Agnir n={SEXL * 6} litur="#ffc23a" ljos={0.06} f={(i, t, o) => {
      const k = Math.floor(i / 6), j = i % 6, s = T.current - tima(k) - 0.1; if (s < 0) return false; const p = SEXP[k], a = j * 1.047 + k, d = slembi(i, 400) * 1.2, nidur = mjuk(0.3 + d, 2.6 + d, s), ut = Math.max(0, s - 2.4 - d), x0 = p.x + Math.cos(a) * (0.42 + 0.7 * nidur) * 1.2
      o.position.set(x0 + ut * 1.5, lerp(p.y + Math.sin(a) * 0.4, -2.05 + (slembi(i, 401) - 0.5) * 0.8, nidur), lerp(p.z + 0.2, 0.25 + 0.3 * slembi(i, 402), nidur)); if (o.position.x > 6.5) return false; o.rotation.set(t * 0.5 + i, i * 2, t * 0.4); o.scale.setScalar(0.125 * Math.min(1, s * 4) * Math.min(1, (6.5 - o.position.x) * 2))
    }}><primitive object={g.einlida} attach="geometry" /></Agnir>
    <mesh geometry={hg} material={hm} position={[0, -2.05, 0]} raycast={() => null} />
    <Agnir n={26} litur="#b81a26" ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 403) + t * 0.11) % 1, a = slembi(i, 404) * 6.283, q = 0.45 * Math.sqrt(slembi(i, 405)); o.position.set(-6.6 + u * 13.2, -2.05 + Math.sin(a) * q, -0.15 + Math.cos(a) * q * 0.6); o.rotation.set(t * 0.5 + i, i, i * 2); o.scale.setScalar(0.27 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={b.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki position={[1.15, 1.75, 0.8]} hlid={50} texti={langt ? 'Sexlingar losna hægt sundur' : 'Sexlingar losna fljótt sundur'} flokkur="lina fremst" /><Merki position={[-3.9, 1.7, 0.2]} texti="Fituvefur undir húð" flokkur="daufur" /><Merki position={[-3.2, -1.15, 0.9]} texti="Háræð" flokkur="daufur" />
  </group>
}
/* ---------- Sykur inn í vöðvafrumu með GLUT4 ---------- */
const GLBL = Array.from({ length: 7 }, (_, i) => ({ x: -2.75 + i * 0.95, y: -1.3 - (i % 3) * 0.72, d: i * 0.32 })), INSV = [-2.1, 0.55, 2.6], sexhyrna = () => { const g = new THREE.CylinderGeometry(0.105, 0.105, 0.06, 6); g.rotateX(Math.PI / 2.4); return g }
function Sykurhlid({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-insulin'), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 1), glu = useMemo(sexhyrna, []), v = useMemo(() => new THREE.Vector3(), [])
  const vi = useVef({ a: '#a88ae0', b: '#54408c', tid: 2.4, hryf: 0.02 }), hj = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c0708a', transparent: true, opacity: 0.5, roughness: 0.35, clearcoat: 0.7, depthWrite: false }), []), blr = useRef<(THREE.Mesh | null)[]>([])
  const upp = (i: number) => (lyf ? mjuk(2 + GLBL[i].d, 4.2 + GLBL[i].d, T.current) : 1 - mjuk(GLBL[i].d, 1.8 + GLBL[i].d, T.current))
  const hlidin = useMemo(() => { const k = [0, 1, 2, 3, 4, 5].map((j) => { const c = new THREE.CapsuleGeometry(0.055, 0.42, 8, 12); c.translate(0.105 * Math.cos(j * 1.047), 0, 0.105 * Math.sin(j * 1.047)); return c }); return mergeGeometries(k) }, [])
  const flstad = (i: number, j: number, o: THREE.Object3D) => { const q = GLBL[i], u = upp(i), a = j * 2.094 + i, y = lerp(q.y, 0.52, u), r = lerp(0.3, 0.02, mjuk(0.8, 1, u)), br = mjuk(0.8, 1, u); o.position.set(q.x + Math.cos(a) * r + (j - 1) * 0.27 * br, y + Math.sin(a) * r, 0.05 + 0.18 * (1 - br) + (j % 2) * 0.25 * br); o.rotation.set(0, 0, (1 - br) * (a - Math.PI / 2)) }
  useFrame(() => blr.current.forEach((o, i) => { if (!o) return; const u = upp(i), br = mjuk(0.8, 1, u); o.position.set(GLBL[i].x, lerp(GLBL[i].y, 0.42, u), 0); o.scale.set(1 + br * 0.9, Math.max(0.001, 1 - br), 1); o.visible = br < 0.97 }))
  return <group position={sima ? [0.2, 1, 0] : [0.75, 0.3, 0]} rotation={[0.1, -0.1, 0]} scale={sima ? 0.55 : 0.84}>
    <OpinFruma x={0} y={-1.75} w={8} h={4.6} a="#8a4a58" b="#4c2432" himna="#d0808e" />
    <Kjarni p={[-2.2, -3.15, -0.9]} r={0.6} />
    {/* Samdráttarþræðir */}
    <Agnir n={9} litur="#a5384a" f={(i, _t, o) => { o.position.set(1.1, -2.35 - (i % 3) * 0.42, -1.1 - Math.floor(i / 3) * 0.25); o.rotation.set(0, 0, Math.PI / 2) }}><capsuleGeometry args={[0.13, 4.6, 8, 18]} /></Agnir>
    {INSV.map((x, i) => <group key={x} position={[x, 0.3, 0.1]} scale={0.3}><mesh geometry={g.mark} material={vi} raycast={() => null} /><mesh geometry={g.helft} material={vi} raycast={() => null} /><mesh geometry={g.kinasi} material={vi} position={[0, -1.8, 0]} raycast={() => null} /><Insulinid g={g} L={L} T={T} i={i} /></group>)}
    {GLBL.map((_, i) => <mesh key={i} ref={(o) => { blr.current[i] = o }} material={hj} raycast={() => null} renderOrder={3}><sphereGeometry args={[0.32, 28, 20]} /></mesh>)}
    <Agnir n={GLBL.length * 3} litur="#4fc8b0" f={(i, _t, o) => { flstad(Math.floor(i / 3), i % 3, o); o.scale.setScalar(0.8) }}><primitive object={hlidin} attach="geometry" /></Agnir>
    {/* Glúkósi úti, þéttur án lyfs */}
    <Agnir n={120} litur="#ffe6a0" ljos={0.12} f={(i, t, o) => { if (slembi(i, 410) < L.current * mjuk(4, 7, T.current) * 0.6) return false; o.position.set((slembi(i, 411) - 0.5) * 8.4 + 0.25 * Math.sin(t * 0.5 + i), 1.05 + slembi(i, 412) * 2.5 + 0.15 * Math.cos(t * 0.7 + i), 0.5 - slembi(i, 413) * 1.6); o.rotation.set(t * 0.4 + i, i, t * 0.3) }}><primitive object={glu} attach="geometry" /></Agnir>
    <Agnir n={63} litur="#ffe6a0" ljos={0.12} f={(i, t, o) => { const k = i % 7, u = (slembi(i, 414) + t * 0.16) % 1; if (upp(k) < 0.98) return false; const x = GLBL[k].x + ((i % 3) - 1) * 0.27; v.set(x + (slembi(i, 415) - 0.5) * 1.3, 2.1, 0.3); const a = mjuk(0, 0.4, u), b = mjuk(0.55, 1, u); o.position.set(lerp(lerp(v.x, x, a), x + (slembi(i, 416) - 0.5) * 1.4, b), u < 0.5 ? lerp(v.y, 0.5, mjuk(0, 0.5, u)) : lerp(0.5, -1.5 - slembi(i, 417) * 1.8, mjuk(0.5, 1, u)), 0.35); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }}><primitive object={glu} attach="geometry" /></Agnir>
    <Merki position={[-2.6, 3.75, 0.2]} texti={lyf ? 'Minni sykur í blóði' : 'Sykur safnast fyrir í blóði'} flokkur={lyf ? 'fremst' : ''} /><Merki position={lyf ? [GLBL[5].x, 0.6, 0.3] : [GLBL[5].x, GLBL[5].y, 0.3]} hlid={lyf ? 55 : 60} texti={lyf ? 'GLUT4 í himnunni' : 'GLUT4 í blöðru'} flokkur="lina fremst" /><Merki position={[INSV[0], 1.5, 0.5]} hlid={-60} texti="Insúlínviðtaki" flokkur="lina" />
  </group>
}
function Insulinid({ g, L, T, i }: { g: Record<string, THREE.BufferGeometry>; L: React.RefObject<number>; T: React.RefObject<number>; i: number }) {
  const r = useRef<THREE.Group>(null), e = useVef({ a: '#ffc23a', b: '#a8690c', tid: 2.4, hryf: 0.02 })
  useFrame(() => { const u = L.current * mjuk(0.2 + i * 0.25, 1.5 + i * 0.25, T.current); if (r.current) { r.current.visible = u > 0.02; r.current.position.set(0, (1 - u) * 5, (1 - u) * 2) } })
  return <group ref={r}><mesh geometry={g.ins_mark} material={e} raycast={() => null} /><mesh geometry={g.ins_helft} material={e} raycast={() => null} /></group>
}
/* ---------- Bráðaofnæmi: slagæðlingur, háræðar og bláæðlingur ---------- */
const OPNA = THREE.MathUtils.degToRad(222), OPNB = THREE.MathUtils.degToRad(462), HARNET: P3[][] = [[[-1.3, 0.25, -0.15], [-0.6, 0.75, -0.1], [0.1, 0.8, 0], [0.75, 0.3, -0.1]], [[-1.3, 0, 0], [-0.6, 0.05, 0.25], [0.1, -0.05, 0.25], [0.75, 0, 0]], [[-1.3, -0.25, -0.1], [-0.6, -0.7, 0], [0.1, -0.75, 0.05], [0.75, -0.3, -0.05]]]
const VR = 1.3, AR = 0.8, FR = 9, FD = 10, FX = 0.58
/** Stutt rör sem er opið að framan. */
function halfror(r0: number, r1: number, l: number) { const s = new THREE.Shape(); s.absarc(0, 0, r1, OPNA, OPNB, false); s.absarc(0, 0, r0, OPNB, OPNA, true); const q = new THREE.ExtrudeGeometry(s, { depth: l, bevelEnabled: false, curveSegments: 60, steps: 20 }); q.rotateY(Math.PI / 2); return q }
/** Þekjufrumur bláæðlings. Grunnformið er þétt en morph-formið er með glufum á milli frumnanna. */
function thekjuform() {
  const N = 10, p: number[] = [], m: number[] = [], ix: number[] = []
  for (let i = 0; i < FR; i++) for (let j = 0; j < FD; j++) {
    const b = p.length / 3, a0 = OPNA + ((i + 0.5) / FR) * (OPNB - OPNA), x0 = 0.9 + (j + 0.5 + (i % 2 ? 0.25 : -0.25)) * FX
    for (let u = 0; u <= N; u++) for (let w = 0; w <= N; w++) {
      const U = (u / N) * 2 - 1, W = (w / N) * 2 - 1, X = U * Math.sqrt(1 - 0.28 * W * W), Y = W * Math.sqrt(1 - 0.28 * U * U), q = 0.13 * (1 - Math.max(Math.abs(U), Math.abs(W)) ** 4)
      for (const [k, ut] of [[1.06, p], [0.7 + 0.12 * slembi(i * FD + j, 420), m]] as [number, number[]][]) { const a = a0 + X * k * ((OPNB - OPNA) / FR) * 0.5, r = VR - q; ut.push(x0 + Y * k * FX * 0.5, Math.sin(a) * r, -Math.cos(a) * r) }
      if (u < N && w < N) { const c = b + u * (N + 1) + w; ix.push(c, c + 1, c + N + 1, c + 1, c + N + 2, c + N + 1) }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const n = g.getAttribute('normal').clone(); g.morphAttributes.position = [new THREE.Float32BufferAttribute(m, 3)]; g.morphAttributes.normal = [n as THREE.BufferAttribute]; g.computeBoundingSphere(); return g
}
const MASTF: P3[] = [[-0.1, 2.35, 0.1], [3.3, 2.45, -0.2]]
function Ofnaemislost({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), L = useMjukt(lyf ? 1 : 0, 0.7), sl = useRef<THREE.Group>(null), bl = useRef<THREE.Group>(null), F = useRef(0), T = useRef(0)
  const form = useMemo(thekjuform, []), veggur = useMemo(() => { const q = halfror(AR, AR + 0.09, 5.2); q.translate(-6.5, 0, 0); return q }, []), hringur = useMemo(() => { const q = new THREE.TorusGeometry(AR + 0.24, 0.17, 18, 60, OPNB - OPNA); q.rotateZ(OPNA); q.rotateY(Math.PI / 2); return q }, []), har = useMemo(() => HARNET.map((k) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))), []), hg = useMemo(() => har.map((k) => new THREE.TubeGeometry(k, 50, 0.24, 24)), [har]), v = useMemo(() => new THREE.Vector3(), [])
  const thel = useVef({ a: '#d98a84', b: '#96484c', tid: 3, hryf: 0.012, gljai: 0.6, tvihlida: true }), vod = useVef({ a: '#b8433e', b: '#6e1c22', tid: 8, hryf: 0.02, gljai: 0.4 }), fr = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c97f8e', roughness: 0.45, clearcoat: 0.5, side: THREE.DoubleSide, envMapIntensity: 0.4 }), [])
  const gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d98a94', transparent: true, opacity: 0.34, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), []), mast = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8f7ad0', transparent: true, opacity: 0.38, roughness: 0.35, clearcoat: 0.6, depthWrite: false }), [])
  const thekja = useMemo(() => { const q = new THREE.Mesh(form, fr); q.raycast = () => null; q.frustumCulled = false; return q }, [form, fr])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05), k = L.current; T.current += d; F.current += d * lerp(0.035, 0.085, k); const p = 1 + 0.02 * k * Math.max(0, Math.sin(T.current * 6.5)), a = lerp(1.22, 0.74, k) * p, b = lerp(1.1, 0.92, k); sl.current?.scale.set(1, a, a); bl.current?.scale.set(1, b, b); if (thekja.morphTargetInfluences) thekja.morphTargetInfluences[0] = 1 - mjuk(0.15, 1, k) })
  return <group position={sima ? [0.1, 0.9, 0] : [0.75, -0.3, 0]} rotation={[0.16, -0.1, 0]} scale={sima ? 0.5 : 0.8}>
    <group ref={sl}><mesh geometry={veggur} material={thel} raycast={() => null} />{Array.from({ length: 12 }, (_, i) => <mesh key={i} geometry={hringur} material={vod} position={[-6.25 + i * 0.42, 0, 0]} raycast={() => null} />)}</group>
    <group ref={bl}><primitive object={thekja} /></group>
    {hg.map((x, i) => <mesh key={i} geometry={x} material={gler} raycast={() => null} renderOrder={3} />)}
    {/* Rauð blóðkorn: slagæðlingur, háræð og bláæðlingur */}
    <Agnir n={96} litur="#b81a26" ljos={0.2} f={(i, t, o) => {
      const u = (slembi(i, 421) + F.current * (0.85 + 0.3 * slembi(i, 422))) % 1, a = slembi(i, 423) * 6.283, q = Math.sqrt(slembi(i, 424)), k = i % 3, ra = q * (AR * lerp(1.22, 0.74, L.current) - 0.2), rb = q * 0.95, H = har[k]
      if (u < 0.4) { const w = u / 0.4; H.getPointAt(0, v); const s = mjuk(0.75, 1, w); o.position.set(lerp(-6.5, -1.3, w), lerp(Math.sin(a) * ra, v.y, s), lerp(Math.cos(a) * ra, v.z, s)) } else if (u < 0.56) H.getPointAt((u - 0.4) / 0.16, o.position); else { const w = (u - 0.56) / 0.44; H.getPointAt(1, v); const s = 1 - mjuk(0, 0.22, w); o.position.set(lerp(0.75, 6.7, w), lerp(Math.sin(a) * rb, v.y, s), lerp(Math.cos(a) * rb, v.z, s)) }
      o.rotation.set(t * 0.5 + i, i, i * 2); o.scale.setScalar(0.2 * Math.min(1, u * 16, (1 - u) * 16))
    }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Vökvi sem lekur um glufurnar */}
    <Agnir n={170} litur="#f0c65a" ljos={0.35} r={0.07} f={(i, t, o) => { if (slembi(i, 425) < L.current * 0.93) return false; const u = (slembi(i, 426) + t * 0.12) % 1, a = OPNA + slembi(i, 427) * (OPNB - OPNA), r = lerp(0.8, 2.1 + 0.7 * slembi(i, 428), u); o.position.set(1 + slembi(i, 429) * 5.6, Math.sin(a) * r, -Math.cos(a) * r); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* Mastfrumur og histamín */}
    {MASTF.map((p, i) => <group key={i} position={p}><mesh material={mast} raycast={() => null} renderOrder={4}><sphereGeometry args={[0.62, 36, 26]} /></mesh><mesh raycast={() => null}><sphereGeometry args={[0.24, 28, 20]} /><meshPhysicalMaterial color="#4a3a86" roughness={0.5} /></mesh></group>)}
    <Agnir n={76} litur="#ff5fae" ljos={0.3} r={0.075} f={(i, t, o) => { const p = MASTF[i % 2], a = slembi(i, 430) * 6.283 + t * 0.12, b = Math.acos(2 * slembi(i, 431) - 1), q = 0.32 + 0.22 * slembi(i, 432); o.position.set(p[0] + Math.cos(a) * Math.sin(b) * q, p[1] + Math.cos(b) * q, p[2] + Math.sin(a) * Math.sin(b) * q) }} />
    <Agnir n={90} litur="#ff5fae" ljos={0.7} r={0.055} f={(i, t, o) => { if (slembi(i, 433) < L.current * 0.88) return false; const p = MASTF[i % 2], u = (slembi(i, 434) + t * 0.14) % 1, x = p[0] + (slembi(i, 435) - 0.5) * 3.4 * u + (i % 2 ? 0 : 0.6 * u); o.position.set(x, lerp(p[1] - 0.5, 0.75 + 0.5 * slembi(i, 436), mjuk(0, 1, u)), p[2] + 0.5 * slembi(i, 437) + 0.3 * u); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    {/* Adrenalín á vöðva, þekju og mastfrumum */}
    <Agnir n={30} litur="#6fe39a" ljos={0.5} f={(i, t, o) => { if (L.current < 0.05) return false; const w = 0.03 * Math.sin(t * 1.4 + i); if (i < 12) { const a = i % 2 ? 1.72 : 4.0, r = (AR + 0.44) * lerp(1.22, 0.74, L.current); o.position.set(-6.25 + i * 0.42, Math.sin(a) * r + w, -Math.cos(a) * r + 0.05); o.rotation.set(0, 0, i) } else if (i < 22) { const a = OPNA + (((i - 12) * 0.37) % 1) * (OPNB - OPNA) * 0.6; o.position.set(1.2 + (i - 12) * 0.55, Math.sin(a) * 1.02 + w, -Math.cos(a) * 1.02); o.rotation.set(i, 0, i) } else { const p = MASTF[i % 2], a = 0.4 + (i - 22) * 0.75; o.position.set(p[0] + Math.cos(a) * 0.6, p[1] + Math.sin(a) * 0.6 + w, p[2] + 0.25); o.rotation.set(0, 0, a) } o.scale.setScalar(L.current) }}><capsuleGeometry args={[0.07, 0.15, 8, 14]} /></Agnir>
    <Merki position={[-4.6, 1.15, 0.4]} hlid={90} texti={lyf ? 'Vöðvinn herpist' : 'Slagæðlingur er of víður'} flokkur="lina fremst" /><Merki position={[-0.1, 2.75, 0.2]} hlid={90} texti={lyf ? 'Minna histamín losnar' : 'Mastfruma losar histamín'} flokkur="lina" />
    <Merki position={[4, -1.5, 0.9]} hlid={-90} texti={lyf ? 'Glufurnar lokast' : 'Vökvi lekur út um glufur'} flokkur="lina fremst" />
  </group>
}
/** Berklingur í bráðaofnæmi. Lyfið kemur með blóðinu að vöðvanum utan frá. */
function Berkjuherping({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 1.6)
  return <group><Klasi a={lyf ? 'heil' : 'astmi'} />
    <Agnir n={54} litur="#6fe39a" ljos={0.45} f={(i, t, o) => { if (L.current < 0.04) return false; const u = (slembi(i, 440) + t * 0.12) % 1, a = slembi(i, 441) * 6.283, r = lerp(2.3, 0.86, mjuk(0, 0.7, u)); o.position.set(Math.cos(a) * r, 1.35 + slembi(i, 442) * 2.7, Math.sin(a) * r); o.rotation.set(i, t * 0.6 + i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current) }}><capsuleGeometry args={[0.055, 0.12, 8, 14]} /></Agnir>
    {lyf && <Merki position={[-0.85, 3.5, 0.3]} hlid={-70} texti="Adrenalín úr blóðinu" flokkur="lina fremst" />}
  </group>
}
/* ---------- Pillan: tíðahringurinn gengur sjálfur en stendur kyrr með lyfi ---------- */
function Egglosstopp({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), [d, setD] = useState(0), T = useRef({ d: 0, s: 0 })
  useFrame((_, dt) => { const t = T.current; t.d = lyf ? 6.3 : (t.d + Math.min(dt, 0.05) * 1.9) % 28; t.s += dt; if (t.s > 0.12) { t.s = 0; setD(t.d) } })
  return <group position={sima ? [-0.12, 0.85, 0] : [0, 0, 0]} scale={sima ? 0.45 : 1}>
    <Hringrasin d={d} pilla={lyf} />
    <Agnir n={34} litur="#6fe0d0" ljos={0.6} f={(i, t, o) => { if (!lyf) return false; const u = (slembi(i, 450) + t * 0.1) % 1, w = i % 2 ? -1 : 1; o.position.set(lerp(-0.45 + w * 3.2, -0.45 + (slembi(i, 451) - 0.5) * 0.7, mjuk(0, 0.8, u)), lerp(3.9 - 1.3 * slembi(i, 452), 3.3 + (slembi(i, 453) - 0.5) * 0.4, mjuk(0, 0.8, u)), 0.75); o.rotation.set(i, t + i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><capsuleGeometry args={[0.055, 0.11, 8, 14]} /></Agnir>
    {!lyf && <Merki position={[4.7, 1.35, 0.4]} texti={`Dagur ${Math.max(1, Math.round(d))}`} flokkur="fremst" />}
    {lyf && <Merki position={[1.5, 3.35, 0.7]} hlid={60} texti="Hormónin úr töflunni" flokkur="lina fremst" />}
  </group>
}
/* ---------- Slím í leghálsi: net slímþráða og sáðfrumur ---------- */
const LHR = (y: number) => 1.34 + 0.13 * Math.sin(y * 4.4) + 0.05 * Math.sin(y * 10.5 + 1) - 0.16 * mjuk(2.6, 3.8, Math.abs(y)), LHU = (y: number) => 2.5 + 0.12 * Math.sin(y * 0.9 + 0.6)
function thraedir(p: (i: number) => P3[], n: number, r: number) { const G: THREE.BufferGeometry[] = Array.from({ length: n }, (_, i) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p(i).map((q) => new THREE.Vector3(...q))), 26, r * (0.7 + 0.7 * slembi(i, 460)), 6)), P: number[] = [], N: number[] = [], I: number[] = []; for (const g of G) { const b = P.length / 3; P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); I.push(...Array.from(g.index!.array, (x) => x + b)); g.dispose() } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g }
function Leghalsslim({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), v = useVef({ a: '#cf7a80', b: '#8a3a48', tid: 2.4, hryf: 0.03, gljai: 0.6, tvihlida: true }), sk = useVef({ a: '#b8545e', b: '#742a38', tid: 3.4, hryf: 0.04, gljai: 0.25, tvihlida: true })
  const g = useMemo(() => {
    const y = Array.from({ length: 121 }, (_, i) => -3.7 + (i / 120) * 7.4), ror = new THREE.LatheGeometry(y.map((q) => new THREE.Vector2(LHR(q), q)), 80, Math.PI * 0.5, Math.PI)
    const s = new THREE.Shape(); y.forEach((q, i) => (i ? s.lineTo(LHR(q), q) : s.moveTo(LHR(q), q))); [...y].reverse().forEach((q) => s.lineTo(LHU(q), q)); s.closePath()
    const skurdur = new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }); skurdur.translate(0, 0, -0.53)
    const beint = thraedir((i) => { const a = slembi(i, 461) * 6.283, q = 1.05 * Math.sqrt(slembi(i, 462)), x = Math.cos(a) * q, z = Math.sin(a) * q * 0.7 - 0.25; return [-3.6, -1.8, 0, 1.8, 3.6].map((h, k) => [x + 0.16 * (slembi(i * 5 + k, 463) - 0.5), h, z + 0.14 * (slembi(i * 5 + k, 464) - 0.5)] as P3) }, 26, 0.02)
    const net = thraedir((i) => { const h = 3.4 - slembi(i, 465) * 6, a = slembi(i, 466) * 6.283; return [0, 1, 2, 3].map((k) => { const b = a + k * (0.9 + 0.8 * slembi(i, 467)), q = 1.12 * (0.45 + 0.55 * slembi(i * 4 + k, 468)); return [Math.cos(b) * q, h + (slembi(i * 4 + k, 469) - 0.5) * 1.3, Math.sin(b) * q * 0.75 - 0.15] as P3 }) }, 150, 0.034)
    return { ror, skurdur, beint, net }
  }, [])
  const slim = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8fcfae', transparent: true, opacity: 0.62, roughness: 0.2, clearcoat: 1, envMapIntensity: 0.4 }), []), hlaup = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#6fae90', transparent: true, opacity: 0.06, roughness: 0.15, clearcoat: 0.6, depthWrite: false }), []), nn = g.net.index!.count
  useFrame(() => { g.net.setDrawRange(0, Math.floor((nn / 3) * L.current) * 3); hlaup.opacity = 0.05 + 0.2 * L.current })
  return <group position={sima ? [0.1, 1.6, 0] : [0.9, 0.35, 0]} rotation={[0.05, -0.22, 0.04]} scale={sima ? 0.62 : 0.92}>
    <mesh geometry={g.ror} material={v} raycast={() => null} />{[0, Math.PI].map((r) => <mesh key={r} geometry={g.skurdur} material={sk} rotation={[0, r, 0]} position={[0, 0, r ? -0.53 : 0]} raycast={() => null} />)}
    {/* Slímkirtlar í veggnum */}
    <Agnir n={16} litur="#e8b0a8" ljos={0.05} f={(i, _t, o) => { const s = i % 2 ? 1 : -1, y = -3 + Math.floor(i / 2) * 0.86 + 0.2 * slembi(i, 470); o.position.set(s * (LHR(y) + 0.42), y, 0.02); o.rotation.set(0, 0, s * 0.35); o.scale.set(0.36, 0.13, 0.09) }}><sphereGeometry args={[1, 26, 18]} /></Agnir>
    <Agnir n={110} litur="#8fdcb4" ljos={0.25} r={0.05} f={(i, t, o) => { if (slembi(i, 471) > 0.35 + 0.65 * L.current) return false; const k = i % 16, s = k % 2 ? 1 : -1, y = -3 + Math.floor(k / 2) * 0.86 + 0.2 * slembi(k, 470), u = (slembi(i, 472) + t * 0.08) % 1; o.position.set(s * lerp(LHR(y) + 0.45, 0.55, u), y + 0.25 * u * (slembi(i, 473) - 0.2), 0.14 + 0.1 * u); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <mesh geometry={g.beint} material={slim} raycast={() => null} /><mesh geometry={g.net} material={slim} raycast={() => null} />
    <mesh material={hlaup} scale={[1.2, 3.6, 0.95]} position={[0, 0, -0.1]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[1, 1, 2, 48]} /></mesh>
    <Sadfrumur n={34} f={(i, t, o) => {
      const h = 0.06 + 0.035 * slembi(i, 474), w = (slembi(i, 475) + t * h) % 1, fast = slembi(i, 476) < L.current * 1.05, m = 0.1 + 0.26 * slembi(i, 477), u = fast ? m * mjuk(0, 0.4, w) : w, kyrr = fast ? mjuk(0.15, 0.45, w) : 0
      o.position.set((slembi(i, 478) - 0.5) * 1.7 + 0.12 * Math.sin(t * 0.9 + i), -4.3 + u * 8.6, 0.25 + 0.55 * slembi(i, 479)); o.rotation.set(0, 0, Math.PI / 2 + 0.22 * Math.sin(t * (fast ? 2.6 : 1.4) + i * 2) + kyrr * (slembi(i, 480) - 0.5) * 2.4); o.scale.setScalar(0.17 * Math.min(1, w * 9, (1 - w) * 9))
    }} />
    <Merki position={[1.9, 2.4, 0.1]} hlid={60} texti="Leghálsinn, skorinn langsum" flokkur="lina daufur" /><Merki position={[0.55, 0.55, 0.8]} hlid={60} texti={lyf ? 'Þykkt og þétt slím' : 'Þunnt slím við egglos'} flokkur="lina fremst" />
    <Merki position={[-0.5, lyf ? -1.7 : -0.6, 0.9]} hlid={-70} texti={lyf ? 'Fáar komast í gegn' : 'Sáðfrumurnar synda upp'} flokkur="lina" />
  </group>
}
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
function Purinleid({ lyf }: { lyf: boolean }) {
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
function Kristallar({ lyf }: { lyf: boolean }) {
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

export const VEFIR: Record<Vefsena, { S: (p: { lyf: boolean }) => React.ReactNode; horn: { fra: P3; a: P3 } }> = {
  ldl: { S: Ldl, horn: { fra: [1.2, 1.6, 15.5], a: [0.4, -0.45, 0] } },
  kalsiumaed: { S: Kalsiumaed, horn: { fra: [1.6, 1.4, 13.5], a: [0.5, -0.2, 0] } },
  angio: { S: Angio, horn: { fra: [1.6, 1.4, 13.5], a: [0.5, -0.2, 0] } },
  syra: { S: Syra, horn: { fra: [1.4, 1.1, 14.5], a: [0.45, -0.3, 0] } },
  astmi: { S: Astmi, horn: { fra: [1.4, 1.6, 14], a: [0.1, 0.55, 0] } },
  bruni: { S: Bruni, horn: { fra: [1.2, 1.3, 15.5], a: [0.4, -0.35, 0] } },
  beta: { S: Beta, horn: { fra: [1.2, 1.3, 15.5], a: [0.4, -0.25, 0] } },
  nysykur: { S: Nysykur, horn: { fra: [1.2, 1.3, 15.5], a: [0.4, -0.35, 0] } },
  acelungu: { S: Acelungu, horn: { fra: [1.4, 1.2, 14], a: [0.45, -0.25, 0] } },
  spegill: { S: Spegill, horn: { fra: [1.4, 1, 14], a: [0.45, -0.25, 0] } },
  ofnaemi: { S: Ofnaemi, horn: { fra: [1.4, 1.4, 14.5], a: [0.4, 0.35, 0] } },
  lidur: { S: Lidur, horn: { fra: [1.4, 1.2, 12.5], a: [0.4, -0.1, 0] } },
  nyrnahetta: { S: Nyrnahetta, horn: { fra: [0.8, 0.8, 15.5], a: [0.3, -0.35, 0] } },
  nefskeljar: { S: Nefskeljar, horn: { fra: [2.6, 1.5, 12.8], a: [0.45, 0, 0] } },
  endurkast: { S: Endurkast, horn: { fra: [2.6, 1.5, 12.8], a: [0.45, 0, 0] } },
  veggur: { S: Veggur, horn: { fra: [1.4, 1.2, 13], a: [0.4, -0.15, 0] } },
  stofninn: { S: Stofninn, horn: { fra: [1.2, 0.8, 13], a: [0.45, -0.3, 0] } },
  tappiwar: { S: TappiWar, horn: { fra: [1.4, 1.8, 14.2], a: [0.4, -0.1, 0] } },
  tappiapi: { S: TappiApi, horn: { fra: [1.4, 1.8, 14.2], a: [0.4, -0.1, 0] } },
  talbeita: { S: Talbeita, horn: { fra: [1, 0.8, 12.6], a: [0.4, -0.15, 0] } },
  rofrumur: { S: Rofrumur, horn: { fra: [0.8, 0.8, 12.8], a: [0.4, 0.05, 0] } },
  nottin: { S: Nottin, horn: { fra: [0.9, 1.1, 12.4], a: [0.4, 0, 0] } },
  slagtappi: { S: Slagtappi, horn: { fra: [1.4, 1.8, 14.2], a: [0.4, -0.1, 0] } },
  flogudagar: { S: Flogudagar, horn: { fra: [1.2, 1.4, 14], a: [0.4, 0, 0] } },
  lykkjan: { S: Lykkjan, horn: { fra: [0.6, 0.6, 13.6], a: [0.4, 0, 0] } },
  lungnabjugur: { S: Lungnabjugur, horn: { fra: [0.9, 1.2, 12.8], a: [0.4, -0.2, 0] } },
  sykurlykkjan: { S: Sykurlykkjan, horn: { fra: [0.6, 0.6, 13.6], a: [0.4, 0, 0] } },
  hnodrinn: { S: Hnodrinn, horn: { fra: [0.9, 1.2, 12.8], a: [0.4, 0, 0] } },
  flogid: { S: Flogid, horn: { fra: [0.9, 0.9, 12.8], a: [0.4, 0.05, 0] } },
  vidbragd: { S: Vidbragd, horn: { fra: [0.8, 0.8, 12.8], a: [0.4, 0, 0] } },
  himnuaed: { S: Himnuaed, horn: { fra: [0.8, 0.8, 12.8], a: [0.4, 0.1, 0] } },
  verkjaleid: { S: Verkjaleid, horn: { fra: [0.8, 0.5, 12.8], a: [0.4, 0, 0] } },
  undirhud: { S: Undirhud, horn: { fra: [0.8, 0.8, 12.8], a: [0.4, 0, 0] } },
  sykurhlid: { S: Sykurhlid, horn: { fra: [0.8, 0.8, 12.8], a: [0.4, 0, 0] } },
  ofnaemislost: { S: Ofnaemislost, horn: { fra: [0.8, 0.8, 12.8], a: [0.4, 0, 0] } },
  berkjuherping: { S: Berkjuherping, horn: { fra: [1.4, 1.6, 14], a: [0.1, 0.55, 0] } },
  egglosstopp: { S: Egglosstopp, horn: { fra: [2.4, 1.6, 15.6], a: [1.45, -0.1, 0] } },
  leghalsslim: { S: Leghalsslim, horn: { fra: [0.8, 0.8, 12.8], a: [0.4, 0, 0] } },
  purinleid: { S: Purinleid, horn: { fra: [1.4, 1.5, 14], a: [0.5, -0.1, 0] } },
  kristallar: { S: Kristallar, horn: { fra: [0.9, 1.3, 13.4], a: [0.5, 0, 0] } },
  klofnun: { S: Klofnun, horn: { fra: [0.9, 1.6, 12.8], a: [0.4, -0.2, 0] } },
  eiturefni: { S: Eiturefni, horn: { fra: [0.9, 1.6, 12.8], a: [0.4, -0.2, 0] } },
  halinn: { S: Halinn, horn: { fra: [1, 0.9, 12.6], a: [0.4, 0.1, 0] } },
  umferd: { S: Umferd, horn: { fra: [0.6, 0.7, 11.4], a: [0.3, 0, 0] } },
  thaettir: { S: Thaettir, horn: { fra: [1, 1, 13.5], a: [0.4, 0.05, 0] } },
  slattur: { S: Slattur, horn: { fra: [1.2, 1, 14.5], a: [0.4, -0.2, 0] } },
  verkjamot: { S: Verkjamot, horn: { fra: [2.4, 1.6, 15], a: [0.45, -0.1, 0] } },
  napqi: { S: Napqi, horn: { fra: [1.2, 1.3, 15.5], a: [0.4, -0.35, 0] } },
}
