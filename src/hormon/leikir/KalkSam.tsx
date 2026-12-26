import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { glow, type Bord } from './kalk-leid'

/** Staðsetur hóp á réttum stað á skjánum: salinn eða einn af reitunum þremur. Staðan er lesin úr Bord í hverjum ramma svo allt fylgi stærð gluggans. */
export function Festa({ B, hvar, children }: { B: Bord; hvar: 'sal' | 0 | 1 | 2; children: ReactNode }) {
  const g = useRef<THREE.Group>(null)
  useFrame(() => {
    const U = B.U, r = hvar === 'sal' ? U.stage : U.reitir[hvar], s = (hvar === 'sal' ? U.salKv : U.kv) * U.k
    g.current?.position.set((r.cx - U.w / 2) * U.k, (U.h / 2 - r.cy) * U.k, 0); g.current?.scale.setScalar(s); if (g.current) g.current.rotation.z = hvar === 'sal' ? 0 : U.snua
  }, -1)
  return <group ref={g}>{children}</group>
}

const rrett = (b: number, h: number, r: number) => { const s = new THREE.Shape(), x = -b / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + b - r, y); s.quadraticCurveTo(x + b, y, x + b, y + r); s.lineTo(x + b, y + h - r); s.quadraticCurveTo(x + b, y + h, x + b - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s }
function bakgrunnur(a: string, b: string) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 205; const x = c.getContext('2d')!
  const g = x.createRadialGradient(64, 90, 6, 64, 100, 150); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, 128, 205)
  x.strokeStyle = 'rgba(255,255,255,.035)'; x.lineWidth = 1; for (let i = 0; i < 128; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 205); x.stroke() } for (let j = 0; j < 205; j += 16) { x.beginPath(); x.moveTo(0, j); x.lineTo(128, j); x.stroke() }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t
}
/** Spjaldið sem hver reitur hvílir á: dökkt gler með lituðum jaðri. virkt lýsir jaðrinum. */
export function Kort({ litur, a = '#1d3550', b = '#0a1220', virkt = 0 }: { litur: string; a?: string; b?: string; virkt?: number }) {
  const rim = useRef<THREE.MeshBasicMaterial>(null)
  const geo = useMemo(() => ({ ut: new THREE.ExtrudeGeometry(rrett(1.1, 1.7, 0.1), { depth: 0.02, bevelEnabled: false }), inn: new THREE.ExtrudeGeometry(rrett(1.06, 1.66, 0.085), { depth: 0.07, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }) }), [])
  const tx = useMemo(() => bakgrunnur(a, b), [a, b])
  useFrame(({ clock }) => { if (rim.current) rim.current.opacity = 0.5 + 0.35 * virkt + 0.08 * Math.sin(clock.elapsedTime * 2) })
  return <group position={[0, 0, -0.12]}>
    <mesh geometry={geo.ut} position={[0, 0, -0.02]}><meshBasicMaterial ref={rim} color={litur} transparent opacity={0.6} /></mesh>
    <mesh geometry={geo.inn}><meshStandardMaterial map={tx} roughness={0.45} metalness={0.15} /></mesh>
  </group>
}

/** Fingur leikmannsins í reit: lýsandi hnöttur og hringbylgjur. */
export function Fingur({ B, i, litur = '#9fe8ff' }: { B: Bord; i: number; litur?: string }) {
  const g = useRef<THREE.Group>(null), hr = useRef<THREE.Mesh>(null), sp = useRef<THREE.Sprite>(null)
  useFrame(({ clock }, dt) => {
    const f = B.fingur[i], q = g.current; if (!q) return
    q.visible = f.a > 0.02; q.position.set(f.x, f.y, 0.34)
    const t = clock.elapsedTime, k = (t * 1.6) % 1
    if (hr.current) { hr.current.scale.setScalar(0.04 + 0.1 * k); (hr.current.material as THREE.MeshBasicMaterial).opacity = f.a * (1 - k) * 0.8 }
    if (sp.current) sp.current.scale.setScalar(0.16 + 0.05 * Math.sin(t * 9) + 0.08 * f.hradi)
    void dt
  }, 1)
  return <group ref={g} visible={false}>
    <sprite ref={sp}><spriteMaterial map={glow()} color={litur} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.95} /></sprite>
    <mesh ref={hr}><ringGeometry args={[0.9, 1, 28]} /><meshBasicMaterial color={litur} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
    <mesh><sphereGeometry args={[0.018, 12, 10]} /><meshBasicMaterial color="#ffffff" /></mesh>
  </group>
}

/** Hópur af kúlum í einu teiknikalli. Hver kúla fær stöðu, stærð og lit í hverjum ramma frá reitnum. Litir yfir 1 ljóma í ljómanum. */
export class Perlur {
  im: THREE.InstancedMesh | null = null; o = new THREE.Object3D(); c = new THREE.Color(); n: number; ljom = 1
  constructor(n: number) { this.n = n }
  setja(i: number, x: number, y: number, z: number, s: number, lit?: string | number) {
    const im = this.im; if (!im) return
    this.o.position.set(x, y, z); this.o.scale.setScalar(Math.max(0.0001, s)); this.o.rotation.set(0, 0, 0); this.o.updateMatrix(); im.setMatrixAt(i, this.o.matrix)
    if (lit !== undefined) { this.c.set(lit).multiplyScalar(this.ljom); im.setColorAt(i, this.c) }
  }
  fela(i: number) { const im = this.im; if (!im) return; this.o.position.set(0, 0, -5); this.o.scale.setScalar(0.0001); this.o.updateMatrix(); im.setMatrixAt(i, this.o.matrix); if (!im.instanceColor) im.setColorAt(i, this.c.set('#fff')) }
  lok() { const im = this.im; if (!im) return; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true }
}
export function PerluHopur({ P, litur, emissive = 1.8, geo = 'kula', radius = 1 }: { P: Perlur; litur: string; emissive?: number; geo?: 'kula' | 'diskur'; radius?: number }) {
  P.ljom = emissive
  return <instancedMesh ref={(m) => { P.im = m; if (m && !m.userData.k) { m.userData.k = 1; for (let i = 0; i < P.n; i++) P.fela(i); P.lok() } }} args={[undefined, undefined, P.n]} frustumCulled={false}>
    {geo === 'kula' ? <sphereGeometry args={[radius, 14, 10]} /> : <cylinderGeometry args={[radius, radius, 0.4, 14]} />}
    {emissive >= 1 ? <meshBasicMaterial color="#ffffff" toneMapped={false} /> : <meshStandardMaterial color="#ffffff" roughness={0.45} />}
  </instancedMesh>
}
/** Slanga eftir ferli. */
export function Ror({ punktar, r, litur, opacity = 0.5, emissive = 0.25, seg = 80 }: { punktar: [number, number, number][]; r: number; litur: string; opacity?: number; emissive?: number; seg?: number }) {
  const c = useMemo(() => new THREE.CatmullRomCurve3(punktar.map((p) => new THREE.Vector3(...p))), [punktar])
  const g = useMemo(() => new THREE.TubeGeometry(c, seg, r, 14, false), [c, r, seg])
  return <mesh geometry={g}><meshStandardMaterial color={litur} emissive={litur} emissiveIntensity={emissive} transparent opacity={opacity} roughness={0.2} depthWrite={false} side={THREE.DoubleSide} /></mesh>
}
export const ferill = (p: [number, number, number][]) => new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)))
/** Ljómi sem vísar á hvað á að snerta. */
export function Hnappur({ x, y, s = 0.2, litur = '#ffffff', hve = 1 }: { x: number; y: number; s?: number; litur?: string; hve?: number }) {
  const sp = useRef<THREE.Sprite>(null)
  useFrame(({ clock }) => { if (sp.current) { sp.current.scale.setScalar(s * (1 + 0.18 * Math.sin(clock.elapsedTime * 3.2))); (sp.current.material as THREE.SpriteMaterial).opacity = 0.35 * hve } })
  return <sprite ref={sp} position={[x, y, 0.2]}><spriteMaterial map={glow()} color={litur} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
}
