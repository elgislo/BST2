import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { CameraControls } from '@react-three/drei'
import * as THREE from 'three'
import { Ljomi, SKERPA } from '../hjarta/Ljomi'
import { Blad, useFellt, useSimavidmot } from './Blad'
import { Kastljos } from './kastljos'
import { Hradastilling, Klukkan, rauntimi } from './hradi'
import { Hledsla } from './Hledsla'

export type V3 = [number, number, number]
export interface Horn { fra: V3; a: V3 }

/** Rammi utan um kafla: titill, texti til vinstri, sýnir neðst. Enginn skrunvegur. */
export function Leiksvid<T extends string>({ titill, heim, hamir, ham, onHam, blad, lykill, stillingar, nidri, children }: {
  titill: string; heim: () => void; hamir: [T, string][]; ham: T; onHam: (h: T) => void; blad: ReactNode; lykill: string; stillingar?: ReactNode; nidri?: ReactNode; children: ReactNode
}) {
  const [inn, setInn] = useState(false), rot = useRef<HTMLDivElement>(null)
  useSimavidmot(rot, `${ham} ${lykill}`)
  useEffect(() => {
    const id = setTimeout(() => setInn(true), 60)
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') heim() }
    addEventListener('keydown', f)
    return () => { clearTimeout(id); removeEventListener('keydown', f) }
  }, [heim])
  return (
    <div className="leiksvid" ref={rot}>
      <div className={`svidsmynd ${inn ? 'inn' : ''}`}>{children}</div>
      <Hledsla /><Hradastilling />
      <header className="topp"><button type="button" onClick={heim}><span aria-hidden="true">←</span> Líkaminn</button><h1 className={titill.length > 9 ? 'langt' : ''}>{titill}</h1></header>
      <Blad lykill={lykill}>{blad}</Blad>
      <Kastljos lykill={`${ham} ${lykill}`} />
      {stillingar && <aside className="stillingar">{stillingar}</aside>}
      <footer className="botn">
        {nidri}
        {hamir.length > 1 && <div className="hamir" role="group" aria-label="Sýn">{hamir.map(([h, t]) => <button key={h} type="button" aria-pressed={h === ham} onClick={() => onHam(h)}>{t}</button>)}</div>}
      </footer>
    </div>
  )
}

function Vel({ horn, hlidrun, min, max }: { horn: Horn; hlidrun: number; min: number; max: number }) {
  const cc = useRef<CameraControls>(null), fyrst = useRef(true)
  useEffect(() => rauntimi(cc.current), [])
  const { size } = useThree()
  const mjo = size.width < 760, fellt = useFellt()
  useEffect(() => {
    const { fra, a } = horn, k = mjo ? 1.5 : 1
    const d = Math.hypot(fra[0] - a[0], fra[1] - a[1], fra[2] - a[2]) * k
    void cc.current?.setFocalOffset(mjo ? 0 : -hlidrun * d, mjo ? 0.1 * d : 0, 0, !fyrst.current)
    void cc.current?.setLookAt(a[0] + (fra[0] - a[0]) * k, a[1] + (fra[1] - a[1]) * k, a[2] + (fra[2] - a[2]) * k, ...a, !fyrst.current)
    fyrst.current = false
  }, [horn, mjo, hlidrun])
  // Þegar spjaldið er dregið niður á síma sest myndin á miðjan skjáinn.
  useEffect(() => { const c = cc.current; if (c && mjo) void c.setFocalOffset(0, (fellt ? 0.02 : 0.1) * c.distance, 0, true) }, [fellt, mjo])
  return <CameraControls ref={cc} makeDefault minDistance={min} maxDistance={max} smoothTime={0.5} draggingSmoothTime={0.12} />
}

export function Strigi({ horn, bakgrunnur = '#100a18', ljomi = 0.35, hlidrun = 0.09, min = 2, max = 40, lysing, children }: { horn: Horn; bakgrunnur?: string; ljomi?: number; hlidrun?: number; min?: number; max?: number; lysing: string; children: ReactNode }) {
  const [upphaf] = useState(horn)
  return (
    <Canvas dpr={SKERPA} camera={{ fov: 32, near: 0.05, far: 120, position: upphaf.fra }} gl={{ antialias: false, toneMapping: THREE.ACESFilmicToneMapping }} scene={{ environmentIntensity: 0.55 }} role="img" aria-label={lysing}>
      <Klukkan />
      <color attach="background" args={[bakgrunnur]} />
      <directionalLight position={[4, 8, 9]} intensity={1.35} color="#fff1e6" />
      <directionalLight position={[-8, 2, -5]} intensity={1.1} color="#8fa6ff" />
      <directionalLight position={[4, -6, -3]} intensity={0.6} color="#ff6a8c" />
      {children}
      <Vel horn={horn} hlidrun={hlidrun} min={min} max={max} />
      <Ljomi styrkur={ljomi} throskuldur={1} />
    </Canvas>
  )
}

/** Gler sem lýsist á brúnum. */
export function glerefni(litur: string, styrkur = 1) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { c: { value: new THREE.Color(litur) }, s: { value: styrkur } },
    vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform vec3 c;uniform float s;varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(c,(.05+f*.7)*s);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
  })
}

/** Slanga með breytilega miðlínu. Punktarnir eru uppfærðir í hverjum ramma. */
export class Slanga {
  geo = new THREE.BufferGeometry()
  p: Float32Array
  private stada: THREE.BufferAttribute; private vigur: THREE.BufferAttribute
  constructor(public n: number, public hr = 7) {
    this.p = new Float32Array(n * 3)
    this.stada = new THREE.BufferAttribute(new Float32Array((n + 2) * hr * 3), 3); this.vigur = new THREE.BufferAttribute(new Float32Array((n + 2) * hr * 3), 3)
    this.geo.setAttribute('position', this.stada); this.geo.setAttribute('normal', this.vigur)
    const i: number[] = []
    for (let a = 0; a < n + 1; a++) for (let b = 0; b < hr; b++) { const c = (b + 1) % hr; i.push(a * hr + b, a * hr + c, (a + 1) * hr + b, a * hr + c, (a + 1) * hr + c, (a + 1) * hr + b) }
    this.geo.setIndex(i)
  }
  uppfaera(r: number | ((u: number) => number)) {
    const { n, hr, p } = this, S = this.stada.array as Float32Array, V = this.vigur.array as Float32Array
    let nx = 0.31, ny = 0.92, nz = 0.24
    for (let a = 0; a < n + 2; a++) {
      const k = Math.min(n - 1, Math.max(0, a - 1)), k0 = Math.max(0, k - 1) * 3, k1 = Math.min(n - 1, k + 1) * 3
      let tx = p[k1] - p[k0], ty = p[k1 + 1] - p[k0 + 1], tz = p[k1 + 2] - p[k0 + 2]
      const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl
      const d = nx * tx + ny * ty + nz * tz; nx -= d * tx; ny -= d * ty; nz -= d * tz
      const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx
      const endi = a === 0 || a === n + 1, R = endi ? 0 : typeof r === 'number' ? r : r(k / (n - 1)), ut = endi ? (a === 0 ? -1 : 1) * (typeof r === 'number' ? r : r(k / (n - 1))) * 0.6 : 0
      for (let b = 0; b < hr; b++) {
        const w = (b / hr) * 6.28318, c = Math.cos(w), s = Math.sin(w), j = (a * hr + b) * 3
        const vx = nx * c + bx * s, vy = ny * c + by * s, vz = nz * c + bz * s
        S[j] = p[k * 3] + vx * R + tx * ut; S[j + 1] = p[k * 3 + 1] + vy * R + ty * ut; S[j + 2] = p[k * 3 + 2] + vz * R + tz * ut
        V[j] = endi ? Math.sign(ut) * tx : vx; V[j + 1] = endi ? Math.sign(ut) * ty : vy; V[j + 2] = endi ? Math.sign(ut) * tz : vz
      }
    }
    this.stada.needsUpdate = true; this.vigur.needsUpdate = true
  }
}
export const mjuk = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
/** Endurtekjanleg slembitala. */
export const slembi = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
export const useVigra = () => useMemo(() => ({ o: new THREE.Object3D(), v: new THREE.Vector3(), w: new THREE.Vector3(), l: new THREE.Color() }), [])
