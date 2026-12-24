import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useVef } from '../sjukdomar/Senur'
import { mjuk } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'

export type Tilbrigdi = 'edlilegt' | 'blami' | 'gula' | 'rodi' | 'folvi'
/** Blær húðar og naglbeðs: litur, styrkur í húð og styrkur í naglbeði. */
const BLAER: Record<Tilbrigdi, [string, number, number]> = { edlilegt: ['#ffffff', 0, 0], blami: ['#4a5c98', 0.42, 0.8], gula: ['#cf9a10', 0.5, 0.3], rodi: ['#cc2a20', 0.5, 0.35], folvi: ['#cfc4b4', 0.75, 0.85] }
const MEL = ['#d9a183', '#bd8058', '#86502f', '#3e2217'].map((c) => new THREE.Color(c)), TMP = new THREE.Color(), T2 = new THREE.Color()
const sortu = (m: number, o: THREE.Color) => { const k = Math.min(2.999, m * 3), i = Math.floor(k); return o.copy(MEL[i]).lerp(MEL[i + 1], k - i) }
/* ---------- Lögun ---------- */
const X = 0.82, Z = 0.7, TOPP = 1.62, ROT = -0.16, BRUN = 1.42, YTRI = 1.86, HV = 0.98
const th = (y: number) => (y < 0.62 ? 1 : Math.sqrt(Math.max(0, 1 - Math.pow((y - 0.62) / (TOPP - 0.62), 2.3))))
/** Hálfbreidd naglar í hæð y, í radíönum. */
const breidd = (y: number) => HV * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, (ROT + 0.42 - y) / 0.42), 2.6)), 0.5)
const NX = 0.75, NZ = 0.69
const nagl = (y: number, a: number, o: THREE.Vector3) => { const n = 1 - 0.05 * mjuk(1.2, YTRI, y); return o.set(Math.sin(a) * NX * n, y, Math.cos(a) * NZ + 0.03 - 0.09 * Math.pow(Math.max(0, y - 0.4) / 1.4, 2) - 0.62 * Math.pow(Math.max(0, 0.02 - y), 1.25)) }
function fingurnet() {
  const NY = 340, NA = 260, g = new THREE.BufferGeometry(), p = new Float32Array(NY * NA * 3), x: number[] = []
  for (let i = 0; i < NY; i++) {
    const y0 = -3.6 + (TOPP + 3.6) * (1 - Math.pow(1 - i / (NY - 1), 1.35))
    for (let j = 0; j < NA; j++) {
      const a = (j / (NA - 1)) * Math.PI * 2 - Math.PI, t = th(y0), lid = Math.exp(-Math.pow((y0 + 1.75) / 0.42, 2)), bak = Math.max(0, Math.cos(a)), lofi = Math.max(0, -Math.cos(a))
      let rx = X * (1 + 0.05 * lid) * t, rz = Z * (1 + 0.04 * lid + 0.1 * lofi * Math.exp(-Math.pow((y0 - 0.35) / 0.8, 2))) * t
      let d = 0
      // Hrukkur yfir liðnum, skora lófamegin og fíngerð húðlína.
      for (const [h, b, s] of [[-1.42, 0.05, 0.022], [-1.58, 0.05, 0.034], [-1.76, 0.06, 0.04], [-1.94, 0.05, 0.03], [-2.12, 0.05, 0.02]]) d -= s * bak * Math.exp(-Math.pow((y0 - h - 0.04 * Math.sin(a * 3 + h * 9)) / b, 2)) * mjuk(0.25, 0.8, bak)
      d -= 0.05 * lofi * Math.exp(-Math.pow((y0 + 1.55) / 0.05, 2)); d += 0.0014 * Math.sin(y0 * 46 + 3 * Math.sin(a * 4)) * bak * mjuk(-0.2, -0.6, y0)
      // Fingrafar á gómnum.
      if (lofi > 0) { const q = Math.hypot(a > 0 ? Math.PI - a : -Math.PI - a, (y0 - 0.55) * 1.2); d += 0.006 * Math.sin(q * 62 + 2 * Math.sin(a * 3)) * mjuk(0.15, 0.6, lofi) * mjuk(-1.2, -0.7, y0) }
      // Naglfar: húðin sekkur undir nöglinni og rís í brúnum til hliðar og aftan við hana.
      const b = breidd(y0), ut = Math.max(Math.abs(a) - b, 0) * 0.75, aft = Math.max(0, ROT - y0), fj = b > 0.02 ? ut : Math.hypot(Math.max(0, Math.abs(a) - 0.5) * 0.75, aft)
      const inni = b > 0.02 ? mjuk(-0.02, 0.09, (b - Math.abs(a)) * 0.75) * mjuk(ROT - 0.02, ROT + 0.05, y0) : 0
      if (Math.abs(a) < 1.9) d += (-0.1 * inni + 0.11 * (1 - inni) * Math.exp(-Math.pow((fj - 0.05) / 0.1, 2)) * mjuk(1.35, 0.9, y0)) * (y0 > ROT - 0.5 ? 1 : 0)
      const L = 1 + d / 0.75, k = i * NA + j; p[k * 3] = Math.sin(a) * rx * L; p[k * 3 + 1] = y0; p[k * 3 + 2] = Math.cos(a) * rz * L
      if (i < NY - 1 && j < NA - 1) x.push(k, k + 1, k + NA, k + 1, k + NA + 1, k + NA)
    }
  }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(x); g.computeVertexNormals()
  const n = g.attributes.normal; for (let i = 0; i < NY; i++) { const a = i * NA, b = a + NA - 1, nx = n.getX(a) + n.getX(b), ny = n.getY(a) + n.getY(b), nz = n.getZ(a) + n.getZ(b), l = Math.hypot(nx, ny, nz) || 1; n.setXYZ(a, nx / l, ny / l, nz / l); n.setXYZ(b, nx / l, ny / l, nz / l) }
  return g
}
const NV = 150, NU = 70
function naglnet() {
  const g = new THREE.BufferGeometry(), M = NU * 2, p = new Float32Array(NV * M * 3), l = new Float32Array(NV * M * 3), x: number[] = [], v = new THREE.Vector3()
  for (let i = 0; i < NV; i++) for (let j = 0; j < M; j++) {
    const ofan = j < NU, u = ofan ? (j / (NU - 1)) * 2 - 1 : 1 - ((j - NU) / (NU - 1)) * 2, y1 = -0.62 + (YTRI + 0.62) * (i / (NV - 1)), h = y1 > BRUN - 0.35 ? 0.27 * Math.pow(Math.abs(u), 2.8) * mjuk(BRUN - 0.35, YTRI, y1) : 0
    const y = y1 - h, b = y < ROT + 0.42 ? Math.max(0.55, breidd(Math.max(y, ROT + 0.1))) : HV
    nagl(y, u * b * 0.985, v); const r = ofan ? 0.028 * (1 - Math.pow(Math.abs(u), 8)) : 0, L = Math.hypot(v.x, v.z); v.x *= 1 + r / L; v.z *= 1 + r / L; if (ofan) v.z += 0.0025 * Math.sin(u * 60)
    p.set([v.x, v.y, v.z], (i * M + j) * 3); const k = i * M + j, q = i * M + ((j + 1) % M); if (i < NV - 1) x.push(k, q, k + M, q, q + M, k + M)
  }
  const e = (NV - 1) * M; for (let j = 0; j < NU - 1; j++) x.push(e + j, e + j + 1, e + M - 1 - j, e + j + 1, e + M - 2 - j, e + M - 1 - j)
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(l, 3)); g.setIndex(x); g.computeVertexNormals(); return g
}
const BED = new THREE.Color('#cf8078'), MANI = new THREE.Color('#dcc0b6'), HVIT = new THREE.Color('#d6cbb8')
export function Fingur({ melanin, t, inn, nofn }: { melanin: number; t: Tilbrigdi; inn: boolean; nofn: boolean }) {
  const hud = useMemo(fingurnet, []), nog = useMemo(naglnet, []), eh = useMemo(() => { const m = vefjaefni({ a: '#f8d3bb', b: '#d89a80', tid: 3.2, hryf: 0.006, gljai: 0.22, gegn: 0.99, brun: 0.1 }); m.roughness = 0.6; return m }, []), eb = useVef({ a: '#f0e4cc', b: '#c8b088', tid: 5, hryf: 0.01 }), em = useVef({ a: '#ff8a9a', b: '#c0405a', tid: 9, hryf: 0.01 })
  const bein = useMemo(() => new THREE.LatheGeometry([[0, -1.5], [0.2, -1.5], [0.36, -1.42], [0.38, -1.25], [0.27, -0.95], [0.19, -0.4], [0.17, 0.2], [0.2, 0.55], [0.26, 0.75], [0.25, 0.92], [0.14, 1.02], [0, 1.05]].map((q) => new THREE.Vector2(...(q as [number, number]))), 48), []), bein2 = useMemo(() => new THREE.LatheGeometry([[0, -3.7], [0.27, -3.7], [0.26, -2.8], [0.31, -2.2], [0.38, -1.9], [0.36, -1.7], [0.2, -1.6], [0, -1.58]].map((q) => new THREE.Vector2(...(q as [number, number]))), 48), [])
  const mot = useMemo(() => { const g = new THREE.SphereGeometry(1, 48, 32), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { const u = p.getX(i), y = -0.42 + p.getY(i) * 0.36; nagl(y, u * 0.72, v); p.setXYZ(i, v.x * 0.93, y, v.z * 0.93 - 0.04 + p.getZ(i) * 0.05) } g.computeVertexNormals(); return g }, [])
  const s = useRef({ m: melanin, h: 0, b: 0, c: new THREE.Color('#fff') }), g = useRef<THREE.Group>(null), rot = useRef<THREE.Group>(null)
  useFrame(({ clock }, dt) => {
    const S = s.current, k = Math.min(1, dt * 3.5), [c, h, b] = BLAER[t]
    S.m += (melanin - S.m) * k; S.h += (h - S.h) * k; S.b += (b - S.b) * k; if (t !== 'edlilegt') S.c.lerp(T2.set(c), k)
    // Blærinn sést verr eftir því sem melanín er meira. Naglbeðið er næstum óháð því.
    const hs = S.h * (1 - 0.72 * S.m); sortu(S.m, TMP); eh.color.copy(TMP).lerp(S.c, hs); (eh.userData.u.vB.value as THREE.Color).copy(TMP).multiplyScalar(0.74).lerp(S.c, hs * 0.8)
    eh.opacity += ((inn ? 0.2 : 1) - eh.opacity) * k; eh.depthWrite = eh.opacity > 0.7
    const l = nog.attributes.color, p = nog.attributes.position
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), brun = mjuk(BRUN - 0.05, BRUN + 0.02, y + 0.1 * Math.pow(Math.abs(x) / 0.62, 2.6)), mani = mjuk(0.09, 0, Math.hypot(x * 0.62, y - ROT + 0.02) - 0.29) * 0.75; TMP.copy(BED).lerp(S.c, S.b).lerp(MANI, mani).lerp(HVIT, brun); l.setXYZ(i, TMP.r, TMP.g, TMP.b) }
    l.needsUpdate = true; if (g.current) g.current.rotation.y = -0.42 + 0.1 * Math.sin(clock.elapsedTime * 0.4); if (rot.current) rot.current.visible = eh.opacity < 0.9
  })
  return <group ref={g} rotation={[-0.12, -0.42, 0]}>
    <mesh geometry={hud} material={eh} renderOrder={2} /><mesh geometry={nog} renderOrder={1}><meshPhysicalMaterial vertexColors roughness={0.32} clearcoat={0.8} clearcoatRoughness={0.18} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>
    <group ref={rot}><mesh geometry={bein} material={eb} scale={[1.25, 1, 0.9]} position={[0, 0, -0.05]} /><mesh geometry={bein2} material={eb} scale={[1.25, 1, 0.95]} position={[0, 0, -0.05]} /><mesh geometry={mot} material={em} /></group>
    {nofn && !inn && <><Merki position={[0.25, YTRI - 0.12, 0.62]} hlid={64} texti="Fremri brún" flokkur="lina" /><Merki position={[0.3, 0.85, 0.72]} hlid={92} texti="Naglplata" flokkur="lina" /><Merki position={[0.1, ROT + 0.12, 0.76]} hlid={110} texti="Naglmáni" flokkur="lina" /><Merki position={[-0.2, ROT - 0.04, 0.8]} hlid={-110} texti="Naglband" flokkur="lina" /></>}
    {nofn && inn && <><Merki position={[0.3, -0.42, 0.62]} hlid={100} texti="Vaxtarsvæði (matrix)" flokkur="lina fremst" /><Merki position={[-0.2, -0.3, 0.7]} hlid={-110} texti="Naglrót" flokkur="lina" /><Merki position={[0, -2.6, 0.2]} hlid={90} texti="Fingurbein" flokkur="lina" /></>}
  </group>
}
