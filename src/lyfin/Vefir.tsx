import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Aedabutur } from '../hormon/Ahrif'
import { useMjukt, useNet, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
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
function Slagaed({ lyf, agnir, n, vidd }: { lyf: boolean; agnir: string; n: [string, string]; vidd: [string, string] }) {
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
      if (slembi(i, 6) < L.current * 0.86) { o.position.set(x + 0.1 * Math.sin(t + i), s * (R + 0.75 + slembi(i, 2) * 0.9) + 0.1 * Math.cos(t * 1.3 + i), 0.5); return }
      o.position.set(x, lerp(s * (R + 1.7), y1, mjuk(0, 0.75, u)), 0.35); o.scale.setScalar(Math.min(1, u * 8) * (1 - mjuk(0.8, 1, u)))
    }} />
    {lyf && <Agnir n={40} litur="#ffb14a" ljos={0.8} r={0.08} f={(i, t, o) => { const s = i % 2 ? 1 : -1, k = L.current; o.position.set((slembi(i, 1) - 0.5) * 13, s * lerp(0.3, r.current + 0.5, k) + 0.04 * Math.sin(t * 2 + i), 0.55); o.scale.setScalar(Math.min(1, k * 1.5)) }} />}
    <Merki position={[-3.1, 2.95, 0.4]} texti={n[lyf ? 1 : 0]} flokkur="daufur" /><Merki position={[2.6, lyf ? 1.75 : 1.1, 0.3]} hlid={70} texti="Sléttur vöðvi" flokkur="lina" /><Merki position={[0.6, 0, 1]} texti={vidd[lyf ? 1 : 0]} flokkur={lyf ? 'fremst' : ''} />
  </group>
}
const Kalsiumaed = ({ lyf }: { lyf: boolean }) => <Slagaed lyf={lyf} agnir="#7fd4ff" n={['Kalsíum fer inn í vöðvann', 'Minna kalsíum kemst inn']} vidd={['Æðin er þröng', 'Æðin víkkar']} />

export const VEFIR: Record<Vefsena, { S: (p: { lyf: boolean }) => React.ReactNode; horn: { fra: P3; a: P3 } }> = {
  ldl: { S: Ldl, horn: { fra: [1.2, 1.6, 15.5], a: [0.4, -0.45, 0] } },
  kalsiumaed: { S: Kalsiumaed, horn: { fra: [1.6, 1.4, 13.5], a: [0.5, -0.2, 0] } },
}
