import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { glow, type Bord } from './kalk-leid'
import { lokid } from './kalk-likan'
import { THJ_X } from './KalkThjonn'

/** Salurinn: veggur með gluggum, gólf, borð sem líða fram hjá og lokaborðið með gestunum. Þjónninn stendur kyrr og salurinn rennur fram hjá honum. */
export const FERD = 30, THJX = THJ_X
const tex = (b: number, h: number, teikna: (x: CanvasRenderingContext2D, b: number, h: number) => void, rep = true) => {
  const c = document.createElement('canvas'); c.width = b; c.height = h; teikna(c.getContext('2d')!, b, h)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = THREE.RepeatWrapping } return t
}
function veggur() {
  return tex(512, 512, (x, b, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2d1224'); g.addColorStop(0.7, '#431a2f'); g.addColorStop(1, '#2a1020'); x.fillStyle = g; x.fillRect(0, 0, b, h)
    x.strokeStyle = 'rgba(214,170,96,.1)'; x.lineWidth = 2; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(i * 64 + 32, 0); x.lineTo(i * 64 + 32, h); x.stroke() }
    // Gluggi með boga og næturhimni.
    const bx = 150, bw = 212, by = 70, bh = 280, r = bw / 2
    x.save(); x.beginPath(); x.moveTo(bx, by + bh); x.lineTo(bx, by + r); x.arc(bx + r, by + r, r, Math.PI, 0); x.lineTo(bx + bw, by + bh); x.closePath(); x.clip()
    const s = x.createLinearGradient(0, by, 0, by + bh); s.addColorStop(0, '#0f1840'); s.addColorStop(0.65, '#3a3a82'); s.addColorStop(1, '#c0704a'); x.fillStyle = s; x.fillRect(bx, by, bw, bh)
    for (let i = 0; i < 28; i++) { x.fillStyle = `rgba(255,240,200,${0.3 + 0.7 * slembi(i)})`; x.fillRect(bx + slembi(i, 1) * bw, by + slembi(i, 2) * 150, 2, 2) }
    x.fillStyle = '#1b1334'; for (let i = 0; i < 9; i++) { const w = 20 + slembi(i, 4) * 26, hh = 30 + slembi(i, 5) * 80; x.fillRect(bx + i * 25 - 8, by + bh - hh, w, hh) }
    x.fillStyle = 'rgba(255,214,120,.8)'; for (let i = 0; i < 40; i++) x.fillRect(bx + slembi(i, 7) * bw, by + bh - 60 * slembi(i, 8), 3, 3)
    x.restore(); x.strokeStyle = '#d9b46a'; x.lineWidth = 7; x.beginPath(); x.moveTo(bx, by + bh); x.lineTo(bx, by + r); x.arc(bx + r, by + r, r, Math.PI, 0); x.lineTo(bx + bw, by + bh); x.stroke()
    x.lineWidth = 4; x.beginPath(); x.moveTo(bx + r, by); x.lineTo(bx + r, by + bh); x.moveTo(bx, by + 150); x.lineTo(bx + bw, by + 150); x.stroke()
    // Tréspjald neðst.
    x.fillStyle = '#24101c'; x.fillRect(0, h - 120, b, 120); x.strokeStyle = 'rgba(214,170,96,.5)'; x.lineWidth = 3; x.strokeRect(10, h - 108, b - 20, 90); x.fillStyle = '#d9b46a'; x.fillRect(0, h - 124, b, 5)
  })
}
function golf() {
  return tex(512, 128, (x, b, h) => {
    for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#7d5236' : '#6e452e'; x.fillRect(i * 32, 0, 32, h); x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(i * 32, 0, 2, h) }
    for (let j = 0; j < 40; j++) { x.fillStyle = `rgba(255,230,190,${0.04 + 0.05 * slembi(j)})`; x.fillRect(slembi(j, 3) * b, slembi(j, 4) * h, 40 + 60 * slembi(j, 5), 1.5) }
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(0.4, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, b, h)
  })
}
const mat = (c: string, r = 0.7, e: object = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...e })

/** Eitt borð með dúk, kerti og diskum. */
function Bord1({ g, children }: { g: React.RefObject<THREE.Group | null>; children?: React.ReactNode }) {
  const m = useMemo(() => ({ duk: mat('#f1e7d8', 0.95), tre: mat('#6b4630', 0.6), kerti: mat('#fff6e0', 0.5), logi: new THREE.MeshBasicMaterial({ color: '#ffb347' }), disk: mat('#ffffff', 0.3), gull: mat('#d9b46a', 0.35, { metalness: 0.7 }) }), [])
  return <group ref={g}>
    <mesh position={[0, 0.34, 0]} material={m.duk} castShadow><cylinderGeometry args={[0.5, 0.56, 0.7, 28]} /></mesh>
    <mesh position={[0, 0.715, 0]} material={m.duk} castShadow><cylinderGeometry args={[0.6, 0.6, 0.04, 32]} /></mesh>
    <mesh position={[0.18, 0.78, 0.1]} material={m.disk}><cylinderGeometry args={[0.1, 0.08, 0.02, 20]} /></mesh>
    <mesh position={[-0.2, 0.78, 0.12]} material={m.disk}><cylinderGeometry args={[0.1, 0.08, 0.02, 20]} /></mesh>
    <mesh position={[0, 0.84, -0.12]} material={m.kerti}><cylinderGeometry args={[0.022, 0.022, 0.16, 10]} /></mesh>
    <mesh position={[0, 0.94, -0.12]} material={m.logi} scale={[0.6, 1.3, 0.6]}><sphereGeometry args={[0.022, 10, 8]} /></mesh>
    <sprite position={[0, 0.95, -0.12]} scale={[0.5, 0.5, 1]}><spriteMaterial map={glow()} color="#ffb04a" transparent depthWrite={false} opacity={0.5} blending={THREE.AdditiveBlending} /></sprite>{children}
  </group>
}
function Gestur({ x, z, lit, hopp, snua }: { x: number; z: number; lit: string; hopp: React.RefObject<number>; snua: number }) {
  const g = useRef<THREE.Group>(null), hand = useRef<THREE.Mesh>(null), m = useMemo(() => ({ f: mat(lit, 0.8), h: mat('#f0c2a0', 0.6) }), [lit])
  useFrame(({ clock }) => { const k = hopp.current, t = clock.elapsedTime; if (g.current) g.current.position.y = 0.0 + Math.abs(Math.sin(t * 7 + x * 3)) * 0.06 * k; if (hand.current) hand.current.rotation.z = 0.2 + k * (0.9 + 0.5 * Math.sin(t * 9 + x)) })
  return <group position={[x, 0, z]} rotation={[0, snua, 0]}><group ref={g}>
    <mesh position={[0, 0.5, 0]} material={m.f} castShadow><capsuleGeometry args={[0.15, 0.4, 6, 14]} /></mesh>
    <mesh position={[0, 0.98, 0]} material={m.h} castShadow><sphereGeometry args={[0.115, 20, 16]} /></mesh>
    <mesh ref={hand} position={[0.17, 0.62, 0.02]} material={m.f}><capsuleGeometry args={[0.04, 0.3, 4, 8]} /></mesh>
  </group></group>
}

export function Salur({ B }: { B: Bord }) {
  const wall = useMemo(() => { const x = veggur(); x.repeat.set(3.4 / 3.6, 1); return x }, []), floor = useMemo(() => { const x = golf(); x.repeat.set(3.4 / 4, 1); return x }, [])
  const refs = useMemo(() => Array.from({ length: 16 }, () => ({ current: null as THREE.Group | null })), [])
  const m = useMemo(() => ({ gard: mat('#8e1b34', 0.85, { side: THREE.DoubleSide }), gardDokk: mat('#5a0f22', 0.9), stong: mat('#d9b46a', 0.3, { metalness: 0.8 }), skuggi: new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.38, depthWrite: false }), kassi: mat('#e8d5a8', 0.7), blom: mat('#2f6b3a', 0.8) }), [])
  const gardur = useMemo(() => { const g = new THREE.PlaneGeometry(0.5, 3.9, 12, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 22) * 0.05); g.computeVertexNormals(); return g }, [])
  const lamp = useRef<THREE.Group>(null), lokT = useRef(0), hopp = useRef(0), konf = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), [])
  const lampar = useMemo(() => [-0.5, 0.75].map((x, i) => ({ x, i })), [])
  const N = 40, KONF = useMemo(() => Array.from({ length: N }, (_, i) => ({ x: -0.9 + slembi(i) * 1.8, y: 1.2 + slembi(i, 1) * 0.5, v: 0.5 + slembi(i, 2), s: slembi(i, 3) * 6, c: ['#ff5a6e', '#ffd24a', '#6fd3c9', '#9d7bff', '#ffffff'][i % 5] })), [])
  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.05), S = B.S, p = S.p, t = clock.elapsedTime
    lokT.current = lokid(S) ? lokT.current + dt : 0; hopp.current += ((S.fasi === 'sigur' || S.fasi === 'gisid' ? 1 : 0.15 * mjuk(0.85, 1, p)) - hopp.current) * Math.min(1, dt * 4)
    wall.offset.x = (p * FERD * 0.22) / 3.6; floor.offset.x = (p * FERD) / 4
    const fin = THJX + 1.2 + (1 - p) * FERD
    refs.forEach((r, i) => {
      const g = r.current; if (!g) return
      const x = i === 0 ? fin : fin - 2.7 * i + (i % 2) * 0.4; g.position.set(x, 0, i === 0 ? 0.1 : -0.9 - (i % 3) * 0.3); g.visible = x > -1.4 && x < 1.4
    })
    if (lamp.current) lamp.current.children.forEach((c, i) => { c.rotation.z = Math.sin(t * 0.8 + i) * 0.03 })
    const im = konf.current; if (im) {
      const s = S.fasi === 'sigur' ? lokT.current : -1
      KONF.forEach((k, i) => { const u = Math.max(0, s - 0.12 * (i % 6)); const y = k.y - u * u * 0.6 - u * k.v * 0.7; o.position.set(k.x + Math.sin(u * 3 + k.s) * 0.15, y, 0.4); o.rotation.set(u * 4 + k.s, u * 3, u * 2); o.scale.setScalar(s < 0 || y < -1.4 ? 0 : 0.06); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, new THREE.Color(k.c)) })
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true
    }
  })
  return <group>
    <mesh position={[0, -0.2, -2]}><planeGeometry args={[3.4, 4.2]} /><meshStandardMaterial map={wall} roughness={0.9} /></mesh>
    <mesh position={[0, -1.52, -1.4]}><planeGeometry args={[3.4, 1.2]} /><meshStandardMaterial map={floor} roughness={0.55} /></mesh>
    <mesh position={[0, -0.93, -1.99]}><boxGeometry args={[3.4, 0.05, 1]} /><meshStandardMaterial color="#2b1620" roughness={0.6} /></mesh>
    <group position={[0, -1.45, 0]}>{refs.map((r, i) => <Bord1 key={i} g={r}>{i === 0 && <><Gestur x={0.1} z={-0.78} lit="#4a6fd0" hopp={hopp} snua={0.4} /><Gestur x={0.75} z={0.5} lit="#d0486a" hopp={hopp} snua={-2.4} /><Gestur x={-0.7} z={0.55} lit="#3f9a6e" hopp={hopp} snua={2.4} /></>}</Bord1>)}</group>
    <group ref={lamp}>{lampar.map(({ x, i }) => <group key={i} position={[x, 0.95, -1]}><mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.006, 0.006, 0.4, 6]} /><meshBasicMaterial color="#d9b46a" /></mesh><mesh position={[0, -0.05, 0]} material={m.kassi}><coneGeometry args={[0.2, 0.2, 20, 1, true]} /></mesh><mesh position={[0, -0.12, 0]}><sphereGeometry args={[0.05, 12, 10]} /><meshBasicMaterial color="#ffd78a" /></mesh><sprite position={[0, -0.18, 0.1]} scale={[1.4, 1.4, 1]}><spriteMaterial map={glow()} color="#ffbd5a" transparent depthWrite={false} opacity={0.5} blending={THREE.AdditiveBlending} /></sprite></group>)}</group>
    <mesh position={[0, -1.43, -0.05]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.34, 1]} material={m.skuggi}><circleGeometry args={[0.62, 24]} /></mesh>
    {[-1, 1].map((s) => <group key={s}><mesh position={[s * 1.32, -0.3, 0.7]} geometry={gardur} material={m.gard} /><mesh position={[s * 1.2, -0.3, 0.72]} geometry={gardur} material={m.gard} /><mesh position={[s * 1.62, -0.3, 0.72]} material={m.gardDokk}><boxGeometry args={[0.3, 4, 0.3]} /></mesh></group>)}
    <mesh position={[0, 1.4, 0.74]} material={m.gardDokk}><boxGeometry args={[3.2, 0.26, 0.3]} /></mesh>
    <instancedMesh ref={konf} args={[undefined, undefined, N]} frustumCulled={false}><planeGeometry args={[1, 0.6]} /><meshBasicMaterial side={THREE.DoubleSide} /></instancedMesh>
  </group>
}
