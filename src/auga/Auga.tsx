import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ror } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import { glerefni, slembi } from '../svid/Leiksvid'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { AUGA, brarP, festing, hlaupP, hornhimnaP, hvitaP, linsaP, litaP, MM, skel, Snid } from './form'

export const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
export const GERD = {
  hvita: { a: '#cfc3b6', b: '#a8907e', tid: 3, hryf: 0.006, gljai: 0.7, tvihlida: true }, aeda: { a: '#8a3a2c', b: '#4a1a16', tid: 9, hryf: 0.02, tvihlida: true }, sjona: { a: '#e88a5a', b: '#c4603c', tid: 3, hryf: 0.008, gljai: 0.6, tvihlida: true },
  brar: { a: '#a8564a', b: '#5e2c2a', tid: 8, hryf: 0.02, gljai: 0.6, tvihlida: true }, lita: { a: '#5f93b8', b: '#2c5274', tid: 9, hryf: 0.03, gljai: 0.4, tvihlida: true }, taug: { a: '#f0dcae', b: '#c8a468', tid: 5, hryf: 0.012, gljai: 0.4, tvihlida: true },
} satisfies Record<string, Vefjagerd>
export type Hluti = 'hvita' | 'hornhimna' | 'aeda' | 'sjona' | 'brar' | 'lita' | 'linsa' | 'hlaup' | 'thraedir' | 'taug'
const N_TH = 46, SEG = 9, HR5 = 5
/** Beltisþræðirnir. Þeir slakna þegar brárbaugurinn þrengist og bogna þá örlítið. */
class Thraedir {
  geo = new THREE.BufferGeometry(); private P: THREE.BufferAttribute; private v = new THREE.Vector3()
  constructor(public heill = false) {
    const n = N_TH * 2 * (heill ? 2 : 1), I: number[] = []
    this.P = new THREE.BufferAttribute(new Float32Array(n * SEG * HR5 * 3), 3); this.geo.setAttribute('position', this.P)
    for (let t = 0; t < n; t++) for (let a = 0; a < SEG - 1; a++) for (let b = 0; b < HR5; b++) { const o = (t * SEG + a) * HR5, c = (b + 1) % HR5; I.push(o + b, o + c, o + HR5 + b, o + c, o + HR5 + c, o + HR5 + b) }
    this.geo.setIndex(I)
  }
  set(s: number) {
    const { b, f, a } = festing(s), M = N_TH * (this.heill ? 2 : 1), S = this.P.array as Float32Array, sp = this.heill ? 2 * Math.PI : Math.PI
    for (let t = 0; t < M * 2; t++) {
      const i = t >> 1, e = t & 1 ? f : a, h = ((i + 0.5) / M) * sp + (slembi(i, 2) - 0.5) * 0.03, c = Math.cos(h), q = -Math.sin(h)
      for (let k = 0; k < SEG; k++) { const u = k / (SEG - 1), sig = 0.34 * s * Math.sin(Math.PI * u) * (0.5 + slembi(t, 5)), x = b[0] + (e[0] - b[0]) * u + sig * (t & 1 ? -1 : 1) * 0.8, r = b[1] + (e[1] - b[1]) * u
        for (let g = 0; g < HR5; g++) { const w = (g / HR5) * 6.283, d = 0.045, o = ((t * SEG + k) * HR5 + g) * 3, dr = d * Math.cos(w), dh = d * Math.sin(w); S[o] = (x + dr * 0.7) * MM; S[o + 1] = ((r + dr) * c - dh * q) * MM; S[o + 2] = ((r + dr) * q + dh * c) * MM } }
    }
    this.P.needsUpdate = true; this.geo.computeVertexNormals(); this.geo.boundingSphere = new THREE.Sphere(this.v, 5)
  }
}
/** Litmynd fyrir lithimnuna: geislóttir þræðir frá sjáaldri og út. */
let litmynd: THREE.CanvasTexture | null = null
export function lithimnumynd() {
  if (litmynd) return litmynd
  const c = document.createElement('canvas'), W = 2048, H = 256; c.width = W; c.height = H; const g = c.getContext('2d')!
  g.fillStyle = '#3f6f92'; g.fillRect(0, 0, W, H)
  for (let i = 0; i < 2600; i++) { const x = slembi(i, 1) * W, y0 = slembi(i, 2) * H * 0.5, l = H * (0.3 + 0.7 * slembi(i, 3)), b = slembi(i, 4); g.strokeStyle = b > 0.62 ? `rgba(190,222,236,${0.1 + 0.3 * slembi(i, 6)})` : b > 0.3 ? `rgba(96,150,186,${0.2 + 0.3 * slembi(i, 6)})` : `rgba(18,44,70,${0.2 + 0.35 * slembi(i, 6)})`; g.lineWidth = 0.8 + 2.4 * slembi(i, 5); g.beginPath(); g.moveTo(x, y0); g.bezierCurveTo(x + 8 * (slembi(i, 7) - 0.5), y0 + l * 0.3, x + 14 * (slembi(i, 8) - 0.5), y0 + l * 0.7, x + 10 * (slembi(i, 9) - 0.5), y0 + l); g.stroke() }
  const d = g.createLinearGradient(0, 0, 0, H); d.addColorStop(0, 'rgba(58,32,18,.95)'); d.addColorStop(0.07, 'rgba(120,84,44,.7)'); d.addColorStop(0.28, 'rgba(150,120,70,.28)'); d.addColorStop(0.42, 'rgba(150,120,70,0)'); d.addColorStop(0.86, 'rgba(10,26,44,0)'); d.addColorStop(1, 'rgba(8,20,36,.85)'); g.fillStyle = d; g.fillRect(0, 0, W, H)
  litmynd = new THREE.CanvasTexture(c); litmynd.colorSpace = THREE.SRGBColorSpace; litmynd.wrapS = THREE.RepeatWrapping; litmynd.anisotropy = 8
  return litmynd
}
export const glas = (litur: string, gegn: number) => new THREE.MeshPhysicalMaterial({ color: litur, transparent: true, opacity: gegn, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.05, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 0.6 })
/** Staður á innra borði sjónhimnunnar, a er horn frá sjónásnum og h snýst um hann. */
export const aSjonu = (a: number, h: number, R = AUGA.SJ - 0.06): P3 => [R * Math.cos(a) * MM, R * Math.sin(a) * Math.cos(h) * MM, -R * Math.sin(a) * Math.sin(h) * MM]
/** Æðar sem greinast út frá sjóntaugardoppunni. h0 er stefna doppunnar frá gulblettinum. */
function aedar(h0: number) {
  const u: { g: THREE.BufferGeometry; bla: boolean }[] = [], D = new THREE.Vector3(...aSjonu(0.46, h0)).normalize(), F = new THREE.Vector3(1, 0, 0)
  const ut = F.clone().addScaledVector(D, -F.dot(D)).normalize(), tv = new THREE.Vector3().crossVectors(D, ut)
  const lina = (st: number, l: number, bg: number, r: number, bla: boolean, stig: number, fra = D, stefna?: THREE.Vector3) => {
    const p: P3[] = [], q = fra.clone(), d = stefna ?? ut.clone().multiplyScalar(Math.cos(st)).addScaledVector(tv, Math.sin(st)), n = 12
    for (let i = 0; i <= n; i++) { const v = q.clone().multiplyScalar((AUGA.SJ - 0.12) * MM); if (v.z < -0.02 && v.x > -1.35) p.push(v.toArray() as P3); d.applyAxisAngle(q, (bg * l) / n + (slembi(i + st * 9, stig) - 0.5) * 0.22); d.addScaledVector(q, -d.dot(q)).normalize(); q.addScaledVector(d, l / n).normalize(); if (stig < 2 && (i === 4 || i === 8)) lina(0, l * 0.5, -bg * 0.6, r * 0.6, bla, stig + 1, q, d.clone().applyAxisAngle(q, i === 4 ? 0.7 : -0.7)) }
    if (p.length > 3) u.push({ g: ror(p, r, 26, 6), bla })
  }
  for (const [st, bg] of [[0.95, -0.75], [-0.95, 0.75], [2.3, 0.35], [-2.3, -0.35]] as const) { lina(st, 1.75, bg, 0.021, false, 0); lina(st + 0.17, 1.7, bg, 0.027, true, 0) }
  return u
}
export interface Stada { linsa: () => number; ljosop: () => number }
/** Augað í þverskurði. taugAtt segir hvort sjóntaugin fer út í skurðfletinum eða á bak við hann. */
export function Snidauga({ stada, birta, taugAtt = 'bak', lengd, aedasyn = true }: { stada: Stada; birta?: (h: Hluti) => number; taugAtt?: 'bak' | 'nidri'; lengd?: () => number; aedasyn?: boolean }) {
  const G = useMemo(() => {
    const g = { hvita: new Snid(94, 96).set(hvitaP()), aeda: new Snid(82, 80).set(skel(AUGA.HV, AUGA.AE, 0, AUGA.ORA, 40)), sjona: new Snid(82, 80).set(skel(AUGA.AE, AUGA.SJ, 0, AUGA.ORA - 0.03, 40, 0.9)), hornhimna: new Snid(54, 64).set(hornhimnaP()), brar: new Snid(14, 252), lita: new Snid(38, 90), linsa: new Snid(64, 64), hlaup: new Snid(hlaupP().length, 64), thr: new Thraedir() }
    return g
  }, [])
  const E = useMemo(() => {
    const m = { hvita: vefjaefni(GERD.hvita), aeda: vefjaefni(GERD.aeda), sjona: vefjaefni(GERD.sjona), brar: vefjaefni(GERD.brar), taug: vefjaefni(GERD.taug), lita: new THREE.MeshPhysicalMaterial({ map: lithimnumynd(), roughness: 0.5, clearcoat: 0.5, side: THREE.DoubleSide }), hornhimna: glas('#cfeaff', 0.13), linsa: glas('#ffe9b4', 0.24), hlaup: glas('#bfe0ea', 0.07), thraedir: new THREE.MeshPhysicalMaterial({ color: '#fff0dc', emissive: '#ffd9a8', emissiveIntensity: 0.12, roughness: 0.4 }) }
    ;(m.sjona.userData.u.vS.value as THREE.Vector3).set(...aSjonu(0, 0)); (m.sjona.userData.u.vSr.value as THREE.Vector3).setScalar(0.24); (m.sjona.userData.u.vSl.value as THREE.Color).set('#b8862c'); m.sjona.userData.u.vSk.value = 0.85
    for (const k in m) { const x = m[k as Hluti]; x.userData.gegn = x.opacity; x.userData.lit = x.color.clone(); x.userData.gler = x.transparent; x.userData.b = 1 }
    return m
  }, [])
  const brunir = useMemo(() => [glerefni('#ffe7a8', 0.75), glerefni('#d8f0ff', 0.8)], [])
  const taug = useMemo(() => { const h = taugAtt === 'bak' ? Math.PI / 2 : Math.PI, p = (a: number, R: number): P3 => { const [x, y, z] = aSjonu(a, h, R); return [x, y, z] }, d = p(0.46, 1); const e = p(0.46, AUGA.R + 0.2); return { stokkur: ror([p(0.46, AUGA.SJ + 0.3), e, [e[0] + 0.55, e[1] + d[1] * 2.6, e[2] + d[2] * 2.6], [e[0] + 1.7, e[1] + d[1] * 5, e[2] + d[2] * 5]], 0.33, 40, 24), doppa: p(0.46, AUGA.SJ - 0.02), h } }, [taugAtt])
  const ae = useMemo(() => aedar(taug.h), [taug]), fyrri = useRef([-1, -1]), rauf = useRef<THREE.Group>(null), aevef = useMemo(() => [vefjaefni({ a: '#c8302e', b: '#8a1a1e', tid: 6, hryf: 0.004 }), vefjaefni({ a: '#7c2844', b: '#4a1630', tid: 6, hryf: 0.004 })], [])
  const aftur = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    const s = stada.linsa(), p = stada.ljosop(), k = Math.min(1, dt * 6)
    if (Math.abs(s - fyrri.current[0]) > 0.002 || Math.abs(p - fyrri.current[1]) > 0.004) { fyrri.current = [s, p]; G.linsa.set(linsaP(s)); G.lita.set(litaP(p, s)); G.brar.set(brarP(s), (f, i) => (i > 8 ? -0.42 * Math.max(0, Math.sin(f * 72)) * (i === 9 || i === 13 ? 0.4 : 1) : 0)); G.thr.set(s); G.hlaup.set(hlaupP(s)); G.lita.geo.attributes.uv.needsUpdate = true }
    for (const h in E) { const m = E[h as Hluti], b = birta?.(h as Hluti) ?? 1; m.userData.b += (b - m.userData.b) * k; const v = m.userData.b as number; m.color.copy(m.userData.lit).multiplyScalar(Math.max(0.12, Math.min(1.5, v))); if (m.userData.gler) m.opacity = m.userData.gegn * Math.min(1.6, v) }
    if (aftur.current) aftur.current.scale.x = 1 + ((lengd?.() ?? 0) * MM) / 3
  })
  // Prófíll lithimnunnar er lokaður hringur, svo v-hnitið er lagað þannig að báðar hliðar lesi myndina frá sjáaldri og út.
  useMemo(() => { const g = G.lita, u = g.geo.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) { const k = i % 38, v = k < 19 ? k / 18 : 1 - (k - 19) / 18; u.setY(i, 1 - v) } }, [])
  return <group>
    <group ref={aftur}>
      <mesh geometry={G.hvita.geo} material={E.hvita} /><mesh geometry={G.aeda.geo} material={E.aeda} /><mesh geometry={G.sjona.geo} material={E.sjona} />
      <mesh geometry={taug.stokkur} material={E.taug} /><mesh ref={(m) => { m?.lookAt(0, 0, 0) }} position={taug.doppa} scale={[0.23, 0.26, 0.05]}><sphereGeometry args={[1, 28, 18]} /><primitive object={E.taug} attach="material" /></mesh>
      {aedasyn && ae.map((x, i) => <mesh key={i} geometry={x.g} material={aevef[x.bla ? 1 : 0]} />)}
      <mesh geometry={G.hlaup.geo} material={E.hlaup} renderOrder={4} />
    </group>
    <group ref={rauf}>
      <mesh geometry={G.brar.geo} material={E.brar} /><mesh geometry={G.thr.geo} material={E.thraedir} /><mesh geometry={G.lita.geo} material={E.lita} />
      <mesh geometry={G.linsa.geo} material={E.linsa} renderOrder={5} /><mesh geometry={G.linsa.geo} material={brunir[0]} renderOrder={6} />
      <mesh geometry={G.hornhimna.geo} material={E.hornhimna} renderOrder={7} /><mesh geometry={G.hornhimna.geo} material={brunir[1]} renderOrder={8} />
    </group>
  </group>
}
