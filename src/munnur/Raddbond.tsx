import { useMemo, useRef, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Hluti } from '../lifur/efni'
import { useNet } from '../sjukdomar/Senur'
import { vefjaefni } from '../svid/vefur'
import { SLIM } from './Likon'

/** Staða raddbandanna. Allar lengdir eru í mm. */
export interface Bond {
  /** bil á milli raddbandanna aftast */ op: number; /** 1 þegar opið er tígullaga eins og við djúpa innöndun */ tigull: number
  /** útslag titringsins */ slag: number; /** sveiflur á sekúndu á skjánum */ hradi: number; /** teygja, 0 slök og 1 strekkt */ teygja: number
  /** skútafellingarnar, 1 þegar þær lokast líka */ felling: number; /** hægra bandið situr fast */ lomun: number; hnutar: number; aexli: number
}
export const nyBond = (x: Partial<Bond> = {}): Bond => ({ op: 7, tigull: 0, slag: 0, hradi: 1, teygja: 0.2, felling: 0, lomun: 0, hnutar: 0, aexli: 0, ...x })
export const STODUR = { ondun: { op: 7, tigull: 0, slag: 0, felling: 0 }, djup: { op: 11, tigull: 1, slag: 0, felling: 0 }, rodd: { op: 0.1, tigull: 0, slag: 1.1, felling: 0 }, hvisl: { op: 2.6, tigull: 0, slag: 0, felling: 0 }, areynsla: { op: 0, tigull: 0, slag: 0, felling: 1 } } satisfies Record<string, Partial<Bond>>
const NS = 56, SV: [number, number, number][] = [[9.7, 0.2, 0], [7, 0.9, 0], [2.6, 0.9, 0.7], [0.75, 0.25, 1], [0, -1.1, 1], [0.35, -2.5, 1], [2, -4.4, 0.5], [6.4, -7, 0], [8.6, -9.8, 0]], K = 4, NV = (SV.length - 1) * K + 1, PROC = 0.62
/** Sniðið er mýkt með Catmull-Rom: [frá brún, hæð, hve mikið það titrar]. */
const SNID = Array.from({ length: NV }, (_, i) => { const a = Math.min(SV.length - 2, Math.floor(i / K)), t = i / K - a, p = [-1, 0, 1, 2].map((o) => SV[Math.max(0, Math.min(SV.length - 1, a + o))]); return [0, 1, 2].map((k) => 0.5 * (2 * p[1][k] + (p[2][k] - p[0][k]) * t + (2 * p[0][k] - 5 * p[1][k] + 4 * p[2][k] - p[3][k]) * t * t + (3 * p[1][k] - p[0][k] - 3 * p[2][k] + p[3][k]) * t ** 3)) })
const mj = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
/** Hálft bilið á milli bandanna á stað s, frá brjóski fremst (0) og aftur (1). */
export const bil = (b: Bond, s: number) => { const h = b.op / 2; return s < PROC ? 0.12 + (h - 0.12) * (s / PROC) ** (1 + 0.15 * b.tigull) * (h > 0.12 ? 1 : 0.4) : h * (1 - (0.12 + 0.42 * b.tigull) * ((s - PROC) / (1 - PROC))) }
function net() {
  const g = new THREE.BufferGeometry(), idx: number[] = [], lit = new Float32Array(NS * NV * 3), a = new THREE.Color('#ffffff'), b = new THREE.Color('#e08480'), c = new THREE.Color()
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NS * NV * 3), 3))
  for (let i = 0; i < NS; i++) for (let j = 0; j < NV; j++) { const s = i / (NS - 1), v = j / K, w = mj(1.1, 2.4, v) * (1 - mj(5.3, 6.6, v)) * (1 - 0.55 * mj(0.6, 0.74, s)); c.copy(b).lerp(a, w).toArray(lit, (i * NV + j) * 3); if (i < NS - 1 && j < NV - 1) { const p = i * NV + j; idx.push(p, p + 1, p + NV, p + 1, p + NV + 1, p + NV) } }
  g.setAttribute('color', new THREE.BufferAttribute(lit, 3)); g.setIndex(idx); return g
}
/** Skútafellingin: hylla sem vex út úr veggnum fyrir ofan raddbandið. [hlutfall af leið út í vegg, hæð í mm] */
const FV: [number, number][] = [[1, 9], [0.8, 7.4], [0.42, 6.3], [0.1, 5.2], [0, 4], [0.1, 3], [0.42, 2.5], [1, 2.5]], NF = (FV.length - 1) * K + 1
const FSNID = Array.from({ length: NF }, (_, i) => { const a = Math.min(FV.length - 2, Math.floor(i / K)), t = i / K - a, p = [-1, 0, 1, 2].map((o) => FV[Math.max(0, Math.min(FV.length - 1, a + o))]); return [0, 1].map((k) => 0.5 * (2 * p[1][k] + (p[2][k] - p[0][k]) * t + (2 * p[0][k] - 5 * p[1][k] + 4 * p[2][k] - p[3][k]) * t * t + (3 * p[1][k] - p[0][k] - 3 * p[2][k] + p[3][k]) * t ** 3)) })
function fnet() { const g = new THREE.BufferGeometry(), idx: number[] = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NS * NF * 3), 3)); for (let i = 0; i < NS - 1; i++) for (let j = 0; j < NF - 1; j++) { const p = i * NF + j; idx.push(p, p + 1, p + NF, p + 1, p + NF + 1, p + NF) } g.setIndex(idx); return g }
/** Barkakýlið séð ofan frá með raddböndum sem hreyfast. */
export function Raddbond({ s, children }: { s: MutableRefObject<Bond>; children?: ReactNode }) {
  const g = useNet('raddop'), nt = useMemo(() => [net(), net()], []), ft = useMemo(() => [fnet(), fnet()], []), fm = useMemo(() => vefjaefni({ ...SLIM, a: '#e98f88', b: '#c25a5c', tid: 1.4, tvihlida: true }), []), sidast = useRef(-1), m = useMemo(() => { const x = vefjaefni({ a: '#f6e8dc', b: '#e2bfa8', tid: 1.6, hryf: 0.004, gljai: 1, tvihlida: true }); x.vertexColors = true; return x }, []), fasi = useRef(0), konnur = useRef<(THREE.Group | null)[]>([]), hnut = useRef<(THREE.Mesh | null)[]>([]), ae = useRef<THREE.Group>(null)
  const bm = useMemo(() => { const x = vefjaefni({ a: '#e08a88', b: '#b05a60', tid: 1.4, hryf: 0.008, gljai: 0.6 }); x.vertexColors = true; return x }, [])
  /** Barkinn dökknar niður á við eins og þegar ljósið nær ekki lengra. */
  const barki = useMemo(() => { const n = g.barki.clone(), p = n.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) c.fill(Math.exp(Math.min(0, p.getZ(i) + 0.9) * 0.85), i * 3, i * 3 + 3); n.setAttribute('color', new THREE.BufferAttribute(c, 3)); return n }, [g])
  const bunga = useMemo(() => new THREE.SphereGeometry(1, 40, 30), [])
  useFrame((_, dt) => {
    const b = s.current; fasi.current += Math.min(dt, 0.05) * b.hradi * 6.283
    nt.forEach((n, h) => {
      const fast = h === 0 && b.lomun > 0, B = fast ? { ...b, op: b.op + (3.4 - b.op) * b.lomun, tigull: b.tigull * (1 - b.lomun) } : b, sl = b.slag * (fast ? 1 - 0.75 * b.lomun : 1) * (h === 0 ? 1 - 0.8 * b.aexli : 1), p = n.attributes.position as THREE.BufferAttribute, f = h ? 1 : -1, l = 1 + 0.1 * (b.teygja - 0.2), th = 1.12 - 0.4 * b.teygja
      for (let i = 0; i < NS; i++) {
        const q = i / (NS - 1), e = Math.min(6.4, bil(B, q)), A = sl * Math.sin(Math.PI * Math.min(1, q / PROC)) ** 0.8 * (q < PROC ? 1 : 0), y = 9.6 * l - 20.6 * q * (0.5 + 0.5 * l), hn = b.hnutar * Math.exp(-(((q - 0.31) / 0.035) ** 2)) * 1.5 + (h === 0 ? b.aexli * 1.1 * Math.exp(-(((q - 0.33) / 0.13) ** 2)) : 0), endi = mj(0, 0.05, q)
        for (let j = 0; j < NV; j++) {
          const [dx, z, w] = SNID[j], fs = fasi.current + (j / K - 4) * -0.75, op = A * w * (Math.sin(fs) * 1.1 - 0.12), x = Math.max(0.03, e + op - hn * w * w) + dx * (w > 0 ? 0.55 + 0.45 * th : 1) * (dx > 4 ? (9.7 - e) / 9.7 : 1)
          p.setXYZ(i * NV + j, (f * Math.min(9.9, x) * (0.35 + 0.65 * endi) + 0) / 10, y / 10, (z * th + A * 0.5 * Math.sin(fs - 0.7 * dx - 0.6) * mj(5, 0.6, dx) * (z > -1.5 ? 1 : 0.2)) / 10)
        }
      }
      p.needsUpdate = true; n.computeVertexNormals()
      const k = konnur.current[h], a = Math.min(5.4, bil(B, 0.86)); k?.position.set((f * (a * 0.9 + 2.3)) / 10, -1.26, 0.4); if (k) k.rotation.z = -f * (0.25 + 0.06 * a)
      if (Math.abs(sidast.current - b.felling) > 0.002 || !n.userData.til) {
        n.userData.til = true; const F = ft[h], P = F.attributes.position as THREE.BufferAttribute
        for (let i = 0; i < NS; i++) {
          const q = i / (NS - 1), y = 10.6 - 22.6 * q, veggur = 9.4 * Math.sqrt(Math.max(0.02, 1 - ((y + 1.6) / 13.6) ** 2)) + 1.6, opin = Math.min(veggur - 0.8, 1.4 + 4.9 * mj(0, 0.55, q) + 2.4 * mj(0.8, 1, q)), brun = opin + (0.05 - opin) * b.felling
          for (let j = 0; j < NF; j++) P.setXYZ(i * NF + j, (f * (brun + FSNID[j][0] * (veggur - brun))) / 10, y / 10, FSNID[j][1] / 10)
        }
        P.needsUpdate = true; F.computeVertexNormals(); if (h === 1) sidast.current = b.felling
      }
      const hm = hnut.current[h]; if (hm) hm.scale.setScalar(0.0001 + 0.085 * b.hnutar), hm.position.set((f * (Math.max(0.03, bil(B, 0.31)) + 0.1 + Math.max(0, sl * 0.8 * Math.sin(fasi.current)))) / 10, 0.96 * l - 2.06 * 0.31, -0.02)
      if (h === 0 && ae.current) { ae.current.visible = b.aexli > 0.02; ae.current.scale.setScalar(b.aexli); ae.current.position.set((-bil(B, 0.33) - 1.7) / 10, 0.29, 0.08) }
    })
  })
  return <group>
    <Hluti geo={g.op} gerd={{ ...SLIM, tid: 1.1, hryf: 0.012 }} /><mesh geometry={barki} material={bm} raycast={() => null} /><Hluti geo={g.lok} gerd={{ a: '#ec9f92', b: '#c06a64', tid: 1.4, hryf: 0.006, gljai: 0.8 }} />
    {nt.map((n, i) => <mesh key={i} geometry={n} material={m} frustumCulled={false} raycast={() => null} />)}
    {[0, 1].map((h) => <group key={h}>
      <group ref={(e) => { konnur.current[h] = e }}><Hluti geo={useBunga(bunga, [0.21, 0.34, 0.34])} gerd={{ ...SLIM, a: '#e98f88', b: '#c25a5c', tid: 1.6 }} /><group position={[h ? 0.36 : -0.36, 0.26, 0.12]} rotation={[0, 0, h ? 0.5 : -0.5]}><Hluti geo={useBunga(bunga, [0.17, 0.27, 0.28])} gerd={{ ...SLIM, a: '#e98f88', b: '#c25a5c', tid: 1.6 }} /></group></group>
      <mesh geometry={ft[h]} material={fm} frustumCulled={false} raycast={() => null} />
      <mesh ref={(e) => { hnut.current[h] = e }} geometry={bunga} raycast={() => null}><meshPhysicalMaterial color="#f8dccb" roughness={0.35} clearcoat={0.9} envMapIntensity={0.4} /></mesh>
    </group>)}
    <group ref={ae}><Hluti geo={useAexli()} gerd={{ a: '#c8504a', b: '#ecc8b4', tid: 5, hryf: 0.03, blodrur: 0.8, btid: 16, gljai: 0.4 }} /></group>
    {children}
  </group>
}
const useBunga = (g: THREE.BufferGeometry, r: [number, number, number]) => useMemo(() => g.clone().scale(...r), [])
const useAexli = () => useMemo(() => { const x = new THREE.IcosahedronGeometry(1, 20), P = x.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const k = 1 + 0.12 * Math.sin(v.x * 9) * Math.sin(v.y * 8 + 1) + 0.08 * Math.sin(v.z * 13 + v.y * 6); P.setXYZ(i, v.x * k * 0.21, v.y * k * 0.38, v.z * k * 0.2) } x.computeVertexNormals(); return x }, [])
